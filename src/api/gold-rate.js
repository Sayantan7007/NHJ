import { get } from '@vercel/global-config';

const fallback = {
  status: 'last_published',
  source: 'Anandabazar Patrika',
  sourceUrl: 'https://www.anandabazar.com/business/today-gold-price-in-kolkata',
  publicationDate: '2026-12-10',
  lastCheckedAt: '2026-12-11T08:51:09.000Z',
  publishedFor: 'Kolkata reference',
  purity: '916 / 22K hallmark jewellery',
  gold916Per10g: 123050,
  currency: 'INR',
  unit: 'per 10 grams',
  isFallback: true,
  note: 'Manually verified fallback from the latest accessible Anandabazar Patrika publication; not a live market feed.'
};

function isIsoCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + 'T00:00:00.000Z');
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function isValidRateRecord(record) {
  const price = Number(record?.gold916Per10g);
  const publicationDate = String(record?.publicationDate || '');
  const publicationTimestamp = Date.parse(publicationDate + 'T00:00:00.000Z');
  const lastCheckedAt = Date.parse(record?.lastCheckedAt || '');
  let sourceUrl;
  try {
    sourceUrl = new URL(String(record?.sourceUrl || ''));
  } catch {
    return false;
  }

  return record?.source === 'Anandabazar Patrika'
    && Number.isFinite(price)
    && price > 0
    && isIsoCalendarDate(publicationDate)
    && !Number.isNaN(lastCheckedAt)
    && lastCheckedAt >= publicationTimestamp
    && lastCheckedAt <= Date.now() + 5 * 60 * 1000
    && sourceUrl.protocol === 'https:'
    && ['www.anandabazar.com', 'anandabazar.com'].includes(sourceUrl.hostname);
}

export default async function handler(req, res) {
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store, max-age=0, must-revalidate');

  if (req.method !== 'GET') {
    res.setHeader('allow', 'GET');
    return res.status(405).json({ status: 'error', message: 'Method not allowed' });
  }

  try {
    const record = await get('gold_rate');
    if (isValidRateRecord(record)) {
      return res.status(200).json({
        ...fallback,
        ...record,
        status: 'last_published',
        source: 'Anandabazar Patrika',
        gold916Per10g: Number(record.gold916Per10g),
        isFallback: false
      });
    }
  } catch {
    // A missing/unavailable Global Config value falls back to the dated source record below.
  }

  return res.status(200).json(fallback);
}
