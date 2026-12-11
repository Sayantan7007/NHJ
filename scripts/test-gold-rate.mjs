import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = path.join(root, 'src/api/gold-rate.js');
let source = fs.readFileSync(sourcePath, 'utf8');
source = source.replace(/^import \{ get \} from '@vercel\/global-config';\s*/m, '');
source = source.replace('export default async function handler', 'async function handler');
source += '\n;globalThis.__nhjRateTest = { handler, fallback };\n';

const sandbox = {
  URL,
  Date,
  get: async () => { throw new Error('Global Config is unavailable in this test'); }
};
vm.runInNewContext(source, sandbox, { filename: sourcePath });
const { handler, fallback } = sandbox.__nhjRateTest;

function makeResponse() {
  return {
    headers: {},
    statusCode: 200,
    body: null,
    setHeader(name, value) { this.headers[name.toLowerCase()] = value; },
    status(code) { this.statusCode = code; return this; },
    json(value) { this.body = value; return this; }
  };
}
async function invoke(method) {
  const res = makeResponse();
  await handler({ method }, res);
  return res;
}

const fallbackResponse = await invoke('GET');
assert.equal(fallbackResponse.statusCode, 200);
assert.equal(fallbackResponse.body.gold916Per10g, 123250);
assert.equal(fallbackResponse.body.publicationDate, '2026-12-11');
assert.equal(fallbackResponse.body.isFallback, true);
assert.match(fallbackResponse.body.note, /not a live market feed/i);
assert.equal(fallbackResponse.headers['cache-control'], 'no-store, max-age=0, must-revalidate');

const methodResponse = await invoke('POST');
assert.equal(methodResponse.statusCode, 405);
assert.equal(methodResponse.headers.allow, 'GET');

const validRecord = {
  source: 'Anandabazar Patrika',
  sourceUrl: 'https://www.anandabazar.com/business/today-gold-price-in-kolkata',
  publicationDate: new Date().toISOString().slice(0, 10),
  lastCheckedAt: new Date().toISOString(),
  publishedFor: 'Kolkata reference',
  gold916Per10g: 124500
};
sandbox.get = async key => {
  assert.equal(key, 'gold_rate');
  return validRecord;
};
const validResponse = await invoke('GET');
assert.equal(validResponse.body.gold916Per10g, 124500);
assert.equal(validResponse.body.isFallback, false);
assert.equal(validResponse.body.source, 'Anandabazar Patrika');

sandbox.get = async () => ({ ...validRecord, sourceUrl: 'https://example.com/fake-rate' });
const invalidSourceResponse = await invoke('GET');
assert.equal(invalidSourceResponse.body.isFallback, true);
assert.equal(invalidSourceResponse.body.gold916Per10g, fallback.gold916Per10g);

sandbox.get = async () => ({ ...validRecord, lastCheckedAt: '2099-01-01T00:00:00.000Z' });
const futureTimestampResponse = await invoke('GET');
assert.equal(futureTimestampResponse.body.isFallback, true);

sandbox.get = async () => ({ ...validRecord, publicationDate: '2026-02-30' });
const invalidCalendarDateResponse = await invoke('GET');
assert.equal(invalidCalendarDateResponse.body.isFallback, true);

sandbox.get = async () => ({ ...validRecord, lastCheckedAt: '2026-01-01T00:00:00.000Z' });
const checkedBeforePublicationResponse = await invoke('GET');
assert.equal(checkedBeforePublicationResponse.body.isFallback, true);

console.log('Gold-rate API tests passed.');
