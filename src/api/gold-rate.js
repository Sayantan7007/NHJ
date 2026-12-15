const SOURCE_URL="https://bhavflow.com/open-data/bhavflow-daily-rates.json";
const SOURCE_PAGE="https://bhavflow.com/data/";
function rowsFrom(payload){
 if(Array.isArray(payload))return payload;
 for(const key of ["rows","data","rates","daily_rates","results","dailyRates"]){if(Array.isArray(payload?.[key]))return payload[key];if(Array.isArray(payload?.[key]?.rows))return payload[key].rows;}
 if(payload&&typeof payload==="object"&&payload.date)return[payload];
 if(payload&&typeof payload==="object"){const values=Object.values(payload);const rows=values.filter(value=>value&&typeof value==="object"&&value.date&&(value.gold22_inr_per_10g!==undefined));if(rows.length)return rows;}
 return[];
}
function istDate(value){
 const parts=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(value);
 const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));
 return p.year+"-"+p.month+"-"+p.day;
}
export default async function handler(req,res){
 res.setHeader("content-type","application/json; charset=utf-8");
 res.setHeader("cache-control","no-store, max-age=0, must-revalidate");
 if(req.method!=="GET"){res.setHeader("allow","GET");return res.status(405).json({status:"error",message:"Method not allowed"});}
 try{
  const upstream=await fetch(SOURCE_URL,{method:"GET",cache:"no-store",headers:{accept:"application/json","user-agent":"NHJ-Gold-Rate-Widget/1.0"},signal:AbortSignal.timeout(8000)});
  if(!upstream.ok)throw new Error("Rate provider returned "+upstream.status);
  const payload=await upstream.json();
  const today=istDate(new Date());
  const valid=rowsFrom(payload).map(row=>({date:String(row.date||""),rate:Number(row.gold22_inr_per_10g),basis:String(row.basis||"")})).filter(row=>/^\d{4}-\d{2}-\d{2}$/.test(row.date)&&row.date<=today&&Number.isFinite(row.rate)&&row.rate>0&&row.basis==="recorded");
  valid.sort((a,b)=>b.date.localeCompare(a.date));
  const latest=valid[0];
  if(!latest)throw new Error("No recorded 22K rate is available.");
  return res.status(200).json({status:"latest_published",source:"Bhavflow",sourceUrl:SOURCE_PAGE,license:"CC BY 4.0",publishedFor:"India indicative benchmark",purity:"916 / 22K",gold916Per10g:latest.rate,currency:"INR",unit:"per 10 grams",publicationDate:latest.date,basis:latest.basis,checkedAt:new Date().toISOString()});
 }catch(error){
  return res.status(503).json({status:"unavailable",source:"Bhavflow",message:"The latest recorded rate could not be verified. Please enquire at the store."});
 }
}
