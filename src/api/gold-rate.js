// Gold rate API: Anandabazar Patrika (ABP), Kolkata, 916/22K hallmark
// jewellery rate per 10 grams. Never substitute 24K/995 or spot prices.
// If every live fetch strategy fails, serve the last verified ABP value
// clearly labelled "last_verified" — never present fallback as live.
const SOURCE_URL = "https://www.anandabazar.com/business/today-gold-price-in-kolkata";
const READER_URLS = [
  "https://r.jina.ai/https://www.anandabazar.com/business/today-gold-price-in-kolkata",
  "https://r.jina.ai/http://www.anandabazar.com/business/today-gold-price-in-kolkata",
];
// Last verified from the ABP page itself; update only with a verified value.
const FALLBACK = { rate: 119500, date: "2026-12-29" };
const MONTHS = { "জানুয়ারি": "01", "ফেব্রুয়ারি": "02", "মার্চ": "03", "এপ্রিল": "04", "মে": "05", "জুন": "06", "জুলাই": "07", "আগস্ট": "08", "সেপ্টেম্বর": "09", "অক্টোবর": "10", "নভেম্বর": "11", "ডিসেম্বর": "12" };
const MONTH_PATTERN = Object.keys(MONTHS).join("|");

function latinDigits(value) {
  return String(value).replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
}
function istDate(value) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" })
      .formatToParts(value).map((x) => [x.type, x.value])
  );
  return p.year + "-" + p.month + "-" + p.day;
}
function dateParts(day, month, year) {
  return year + "-" + MONTHS[month] + "-" + String(day).padStart(2, "0");
}
function plausible(rate) {
  return Number.isFinite(rate) && rate >= 10000 && rate <= 1000000;
}

// Works on rendered page text / markdown / stripped HTML alike.
export function extractRate(rawText) {
  const text = latinDigits(
    String(rawText)
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;|&#160;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/\s+/g, " ")
  );

  // Lead sentence: "<day> <month>, <year> কলকাতায় প্রতি গ্রাম হলমার্ক সোনার
  // গয়না দাম <per-gram> টাকা" — per-gram 916/22K rate, multiply by 10.
  const lead = text.match(
    new RegExp("(\\d{1,2})\\s+(" + MONTH_PATTERN + ")\\s*,?\\s*(\\d{4})\\s+কলকাতা[য়য] প্রতি গ্রাম হলমার্ক সোনার গ[য়য]না দাম\\s*([\\d,]+)\\s*টাকা")
  );
  if (lead) {
    const rate = Number(lead[4].replace(/,/g, "")) * 10;
    if (plausible(rate)) return { rate, date: dateParts(lead[1], lead[2], lead[3]) };
  }

  // Fallback within the page: publication date + the 916/22K 10-gram section.
  const dated = text.match(
    new RegExp("(\\d{1,2})\\s+(" + MONTH_PATTERN + ")\\s*,?\\s*(\\d{4})\\s+কলকাতা[য়য] প্রতি গ্রাম")
  );
  if (!dated) throw new Error("ABP publication date not found");
  const marker = text.search(/916\s*\/\s*22\s*ক্য[াঃ:]*\s*10\s*গ্রাম/);
  if (marker < 0) throw new Error("ABP 916/22K section not found");
  const segment = text.slice(marker, marker + 700).split(/9950\s*\/\s*24/)[0];
  const amounts = [...segment.matchAll(/₹\s*([\d,]+)/g)]
    .map((m) => Number(m[1].replace(/,/g, "")))
    .filter(plausible);
  const rate = amounts.sort((a, b) => b - a)[0];
  if (!rate) throw new Error("ABP 10-gram rate not found");
  return { rate, date: dateParts(dated[1], dated[2], dated[3]) };
}

async function getText(url, headers = {}) {
  const r = await fetch(url, {
    method: "GET",
    cache: "no-store",
    headers,
    signal: AbortSignal.timeout(12000),
  });
  if (!r.ok) throw new Error("Upstream returned " + r.status);
  return await r.text();
}

const BROWSER_HEADERS = {
  accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "accept-language": "bn-IN,bn;q=0.9,en-IN;q=0.8,en;q=0.7",
  "user-agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
};

async function fetchLiveRate() {
  const attempts = [];
  const strategies = [
    ["direct", () => getText(SOURCE_URL, BROWSER_HEADERS)],
    ...READER_URLS.map((url, i) => [
      "reader-proxy-" + (i + 1),
      () => getText(url, { accept: "text/plain", "x-return-format": "markdown" }),
    ]),
  ];
  for (const [method, run] of strategies) {
    try {
      const parsed = extractRate(await run());
      if (parsed.date > istDate(new Date())) throw new Error("ABP publication date is in the future");
      return { ...parsed, method, attempts };
    } catch (error) {
      attempts.push({ method, error: String(error && error.message ? error.message : error).slice(0, 120) });
    }
  }
  const failure = new Error("All ABP fetch strategies failed");
  failure.attempts = attempts;
  throw failure;
}

export default async function handler(req, res) {
  res.setHeader("content-type", "application/json; charset=utf-8");
  if (req.method !== "GET") {
    res.setHeader("allow", "GET");
    res.setHeader("cache-control", "no-store");
    return res.status(405).json({ status: "error", message: "Method not allowed" });
  }
  try {
    const parsed = await fetchLiveRate();
    // Short CDN cache so page opens don't hammer ABP into blocking us;
    // the rate still refreshes automatically within minutes.
    res.setHeader("cache-control", "public, s-maxage=600, stale-while-revalidate=3600");
    return res.status(200).json({
      status: "latest_published",
      source: "Anandabazar Patrika",
      sourceUrl: SOURCE_URL,
      purity: "916 / 22K",
      gold916Per10g: parsed.rate,
      currency: "INR",
      unit: "per 10 grams",
      publicationDate: parsed.date,
      basis: "Kolkata hallmark jewellery rate",
      fetchMethod: parsed.method,
      checkedAt: new Date().toISOString(),
    });
  } catch (error) {
    res.setHeader("cache-control", "public, s-maxage=120, stale-while-revalidate=600");
    return res.status(200).json({
      status: "last_verified",
      source: "Anandabazar Patrika",
      sourceUrl: SOURCE_URL,
      purity: "916 / 22K",
      gold916Per10g: FALLBACK.rate,
      currency: "INR",
      unit: "per 10 grams",
      publicationDate: FALLBACK.date,
      basis: "Last verified ABP publication; live source unavailable",
      checkedAt: new Date().toISOString(),
      fallback: true,
      attempts: error.attempts || [],
    });
  }
}
