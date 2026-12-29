import { test } from "node:test";
import assert from "node:assert/strict";
import { extractHtmlRate, extractReaderRate, FALLBACK } from "../api/gold-rate.js";

const day29Html =
  "<html><body>" +
  "<p>২৯ ডিসেম্বর, ২০২৬ কলকাতায় প্রতি গ্রাম হলমার্ক সোনার গয়না দাম ১১৯৫০ টাকা, যা গত দিনের থেকে -০.৬২ শতাংশ পরিবর্তিত হয়েছে।</p>" +
  "<h3>হলমার্ক সোনার গহনা</h3>" +
  "৯১৬/ ২২ ক্যাঃ ১০ গ্রাম ১ গ্রাম -৭৫ ₹ ১১৯৫০ ১০ গ্রাম -৭৫০ ₹ ১১৯৫০০ " +
  "<h3>খুচরো পাকা সোনা</h3> ৯৯৫০/ ২৪ ক্যাঃ ১০ গ্রাম ₹ ১২৫৭০০" +
  "</body></html>";

test("ABP HTML parser reads the 916/22K jewellery price, not 24K", () => {
  assert.deepEqual(extractHtmlRate(day29Html), { rate: 119500, date: "2026-12-29" });
});

test("ABP reader-proxy parser normalises Bengali numerals", () => {
  const markdown = "২৯ ডিসেম্বর, ২০২৬ কলকাতায় প্রতি গ্রাম হলমার্ক সোনার গয়না দাম ১১৯৫০ টাকা";
  assert.deepEqual(extractReaderRate(markdown), { rate: 119500, date: "2026-12-29" });
});

test("fallback is a dated last-verified ABP reference", () => {
  assert.deepEqual(FALLBACK, { rate: 119500, date: "2026-12-29" });
});
