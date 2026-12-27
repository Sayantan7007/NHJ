const SOURCE_URL="https://www.anandabazar.com/business/today-gold-price-in-kolkata";
const SOURCE_PAGE=SOURCE_URL;
const FALLBACK={rate:120250,date:"2026-12-27"};
const MONTHS={"জানুয়ারি":"01","ফেব্রুয়ারি":"02","মার্চ":"03","এপ্রিল":"04","মে":"05","জুন":"06","জুলাই":"07","আগস্ট":"08","সেপ্টেম্বর":"09","অক্টোবর":"10","নভেম্বর":"11","ডিসেম্বর":"12"};
function latinDigits(value){return String(value).replace(/[০-৯]/g,d=>String("০১২৩৪৫৬৭৮৯".indexOf(d)));}
function istDate(value){
 const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(value);
 const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));
 return p.year+"-"+p.month+"-"+p.day;
}
function extractRate(html){
 const text=latinDigits(html.replace(/<script[\s\S]*?<\/script>/gi," ").replace(/<style[\s\S]*?<\/style>/gi," ").replace(/<[^>]+>/g," ").replace(/&nbsp;|&#160;/gi," ").replace(/&amp;/gi,"&").replace(/\s+/g," "));
 const dateMatch=text.match(/(\d{1,2})\s+(জানুয়ারি|ফেব্রুয়ারি|মার্চ|এপ্রিল|মে|জুন|জুলাই|আগস্ট|সেপ্টেম্বর|অক্টোবর|নভেম্বর|ডিসেম্বর)\s*,?\s*(\d{4})\s+কলকাতায় প্রতি গ্রাম/);
 if(!dateMatch)throw new Error("ABP publication date not found");
 const day=dateMatch[1].padStart(2,"0"),year=dateMatch[3],month=MONTHS[dateMatch[2]];
 const date=year+"-"+month+"-"+day;
 const marker=text.search(/916\s*\/\s*22\s*ক্য[াঃ:]*\s*10\s*গ্রাম/);
 if(marker<0)throw new Error("ABP 916/22K section not found");
 const segment=text.slice(marker,marker+700).split(/9950\s*\/\s*24/)[0];
 const amounts=[...segment.matchAll(/₹\s*([\d,]+)/g)].map(m=>Number(m[1].replace(/,/g,""))).filter(n=>Number.isFinite(n)&&n>0);
 const rate=amounts.filter(n=>n>=10000&&n<=1000000).sort((a,b)=>b-a)[0];
 if(!rate)throw new Error("ABP 10-gram 916 rate not found");
 return {rate,date};
}
export default async function handler(req,res){
 res.setHeader("content-type","application/json; charset=utf-8");
 res.setHeader("cache-control","no-store, no-cache, must-revalidate, max-age=0");
 if(req.method!=="GET"){res.setHeader("allow","GET");return res.status(405).json({status:"error",message:"Method not allowed"});}
 try{
  const liveUrl=SOURCE_URL+"?nocache="+Date.now();
  const upstream=await fetch(liveUrl,{method:"GET",cache:"no-store",headers:{accept:"text/html,application/xhtml+xml","cache-control":"no-cache","pragma":"no-cache","user-agent":"Mozilla/5.0 (compatible; NHJ-Gold-Rate/1.0)"},signal:AbortSignal.timeout(12000)});
  if(!upstream.ok)throw new Error("ABP returned "+upstream.status);
  const parsed=extractRate(await upstream.text());
  if(parsed.date>istDate(new Date()))throw new Error("ABP publication date is in the future");
  return res.status(200).json({status:"latest_published",source:"Anandabazar Patrika",sourceUrl:SOURCE_PAGE,purity:"916 / 22K",gold916Per10g:parsed.rate,currency:"INR",unit:"per 10 grams",publicationDate:parsed.date,basis:"Kolkata hallmark jewellery rate",checkedAt:new Date().toISOString()});
 }catch(error){
  return res.status(200).json({status:"last_verified",source:"Anandabazar Patrika",sourceUrl:SOURCE_PAGE,purity:"916 / 22K",gold916Per10g:FALLBACK.rate,currency:"INR",unit:"per 10 grams",publicationDate:FALLBACK.date,basis:"Last verified ABP publication; source temporarily unavailable",checkedAt:new Date().toISOString(),fallback:true});
 }
}
