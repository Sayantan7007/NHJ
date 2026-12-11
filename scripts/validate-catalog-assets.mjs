import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const repoRoot = path.resolve(import.meta.dirname, '..');
const appPath = path.join(repoRoot, 'src/app.js');
const assetDir = path.join(repoRoot, 'src/public/images/catalog');
const app = fs.readFileSync(appPath, 'utf8');
const dataStart = app.indexOf('const data=[');
const dataEnd = app.indexOf('];\nconst SILVER_RATE_PER_10G', dataStart);
if (dataStart < 0 || dataEnd < 0) throw new Error('Could not locate the catalogue data block.');
const block = app.slice(dataStart, dataEnd);
const categories = [...block.matchAll(/\["([^"]+)","([A-Z]{2})",\d+/g)].map(m => ({ name: m[1], code: m[2], index: m.index }));
const designs = [...block.matchAll(/\["([^"]+)","([A-Z0-9]{3})","/g)];
const records = designs.map(match => {
  const category = categories.filter(item => item.index < match.index).at(-1);
  if (!category) throw new Error('No category found for ' + match[1]);
  return { name: match[1], code: 'NHJ-' + category.code + '-' + match[2] + '-001', category: category.name };
});

function readObject(name) {
  const match = app.match(new RegExp('const ' + name + '=(\\{[^;]+\\});'));
  return match ? JSON.parse(match[1]) : {};
}
const galleryOverrides = readObject('galleryOverrides');
const correctedCovers = readObject('correctedCovers');
const missing = [];
const repeatedWithinGallery = [];
const duplicateHashes = new Map();
const duplicateGalleryAssets = [];
const categoryPhotos = new Map();
let galleryCount = 0;
let singleImageCount = 0;

for (const record of records) {
  const files = galleryOverrides[record.code]
    ?? (correctedCovers[record.code] ? [correctedCovers[record.code]] : [record.code.slice(4) + '.webp']);
  if (files.length > 1) galleryCount += 1; else singleImageCount += 1;
  if (new Set(files).size !== files.length) repeatedWithinGallery.push(record.code);
  for (const file of files) {
    const fullPath = path.join(assetDir, file);
    if (!fs.existsSync(fullPath)) {
      missing.push(record.code + ': ' + file);
      continue;
    }
    const digest = crypto.createHash('sha256').update(fs.readFileSync(fullPath)).digest('hex');
    const prior = duplicateHashes.get(digest);
    if (prior && prior !== file) duplicateGalleryAssets.push(prior + ' = ' + file);
    else duplicateHashes.set(digest, file);
  }
}
const categoryPhotoBlocks = [...app.matchAll(/(?:categoryPhotos=|Object\.assign\(categoryPhotos,)\{([^}]+)\}/g)];
for (const blockMatch of categoryPhotoBlocks) {
  for (const match of blockMatch[1].matchAll(/([A-Z]{2}):"([^"]+)"/g)) categoryPhotos.set(match[1], match[2]);
}
const missingCategoryImages = [...categoryPhotos.entries()].filter(([, file]) => !fs.existsSync(path.join(assetDir, file)));
const mirrors = [
  ['src/app.js', 'src/public/app.js'],
  ['src/index.html', 'src/public/index.html'],
  ['src/style.css', 'src/public/style.css'],
  ['src/override.css', 'src/public/override.css']
];
const mismatchedMirrors = mirrors.filter(([a, b]) => !fs.readFileSync(path.join(repoRoot, a)).equals(fs.readFileSync(path.join(repoRoot, b))));
const internalRoutes = ['src/NHJ_PROGRESS_INDEX.html', 'src/public/NHJ_PROGRESS_INDEX.html', 'src/image-sources.html', 'src/public/image-sources.html'];
const publicInternalRoutes = internalRoutes.filter(file => fs.existsSync(path.join(repoRoot, file)));
const publicLinksToNotes = fs.readFileSync(path.join(repoRoot, 'src/public/index.html'), 'utf8').includes('/image-sources.html');
const failures = missing.length + repeatedWithinGallery.length + duplicateGalleryAssets.length + mismatchedMirrors.length + missingCategoryImages.length + publicInternalRoutes.length + Number(publicLinksToNotes);

console.log('NHJ catalogue asset QA');
console.log('Categories: ' + new Set(records.map(record => record.category)).size + '/9');
console.log('Design references: ' + records.length + '/50');
console.log('Multi-image galleries: ' + galleryCount);
console.log('Single-image references pending additional views: ' + singleImageCount);
console.log('Missing gallery files: ' + missing.length);
console.log('Missing category covers: ' + missingCategoryImages.length);
console.log('Repeated files within a gallery: ' + repeatedWithinGallery.length);
console.log('Exact duplicate gallery files: ' + duplicateGalleryAssets.length);
console.log('Source/public mirror mismatches: ' + mismatchedMirrors.length);
console.log('Internal-only routes still public: ' + (publicInternalRoutes.length + Number(publicLinksToNotes)));

if (missing.length) console.error('Missing gallery files:\n' + missing.join('\n'));
if (missingCategoryImages.length) console.error('Missing category covers: ' + missingCategoryImages.map(([code, file]) => code + ': ' + file).join(', '));
if (repeatedWithinGallery.length) console.error('Repeated galleries: ' + repeatedWithinGallery.join(', '));
if (duplicateGalleryAssets.length) console.error('Duplicate gallery files: ' + duplicateGalleryAssets.join(', '));
if (mismatchedMirrors.length) console.error('Mirror mismatches: ' + mismatchedMirrors.map(pair => pair.join(' <-> ')).join(', '));
if (publicInternalRoutes.length || publicLinksToNotes) console.error('Internal-only pages or links remain in public output.');
if (failures) process.exit(1);
