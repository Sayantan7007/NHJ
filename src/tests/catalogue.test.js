import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const appPath = fileURLToPath(new URL("../public/app.js", import.meta.url));
const app = readFileSync(appPath, "utf8");
const txStart = app.indexOf("const tx=");
assert.notEqual(txStart, -1, "catalogue script must contain the translation table");

const context = {};
vm.createContext(context);
vm.runInContext(
  app.slice(0, txStart) + "\nglobalThis.productsOut=products; globalThis.groupsOut=data;",
  context
);

const galleryStart = app.indexOf("const fiveImagePrefixes");
const galleryEnd = app.indexOf("const extraI18n");
assert.ok(galleryStart > 0 && galleryEnd > galleryStart, "gallery mapping block must be present");
vm.runInContext(
  app.slice(galleryStart, galleryEnd) + "\nglobalThis.productsOut=products;",
  context
);

const products = context.productsOut;
const groups = context.groupsOut;
const imageDirectory = fileURLToPath(new URL("../public/images/catalog/", import.meta.url));

test("catalogue retains nine groups and 52 individually coded products", () => {
  assert.equal(groups.length, 9);
  assert.equal(products.length, 52);
  assert.equal(new Set(products.map(product => product.code)).size, 52);
});

test("each product maps exactly five gallery photographs", () => {
  assert.ok(products.every(product => product.gallery.length === 5));
  assert.equal(products.reduce((sum, product) => sum + product.gallery.length, 0), 260);
});

test("gallery filenames are unique and every file exists", () => {
  const files = products.flatMap(product => product.gallery);
  assert.equal(new Set(files).size, 260, "a gallery image should not be reused across product references");
  for (const filename of files) {
    const filePath = path.join(imageDirectory, filename);
    assert.ok(existsSync(filePath), "missing gallery image: " + filename);
    assert.ok(statSync(filePath).size > 1000, "unexpectedly small gallery image: " + filename);
  }
});

test("traditional Bengali bangles remain separate product references", () => {
  const codes = new Set(products.map(product => product.code));
  for (const code of [
    "NHJ-BG-SHK-001",
    "NHJ-BG-POL-001",
    "NHJ-BG-LOH-001",
    "NHJ-BG-NOA-001"
  ]) assert.ok(codes.has(code), "missing separate product reference: " + code);
});
