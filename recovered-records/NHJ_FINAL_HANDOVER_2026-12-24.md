# NHJ — Project Handover and QA Status
**Updated:** 24 December 2026

## 1. Objective
Build a premium, trustworthy jewellery design-reference website for Nabarupe Hazra Jewellers, Panskura. It is a catalogue and enquiry-information website, not an inventory, checkout or payment system. Present Bengali jewellery traditions professionally, provide accurate business information, support English/Bengali/Hindi and make it easy to explore designs and visit/contact the shop.

## 2. Source of truth and deployment state
- Repository: https://github.com/Sayantan7007/NHJ
- Active branch: `codex/nhj-rings-gallery-hours-fix`
- Code checkpoint before this handover commit: `04c3a3ef0a33c1a43356ed333f5aa5c7b02338a4`
- Production domain: https://nabarupe-hazra-jewellers.vercel.app/
- Last known production deployment from the previous release: commit `b9e25d08cd41817970b4a81291db5fa04fd6257c`
- `main` has not been merged or changed by this correction pass.
- A fresh Preview for the current branch head has not yet been created.
- Do not treat a READY build as visually accepted. Do not promote to production without explicit user approval.

## 3. Stage history and accumulated work
### Stage 1 — Recovery and audit
Recovered earlier handovers, design blueprint, catalogue audit records and the development branch. Identified that the old `codex/nhj-development` branch and previous Preview deployments were stale. The active branch above is the current source of truth.

### Stage 2 — Design and functional blueprint
Direction: **Bengal Heritage, Modern Craft**. Premium editorial layout; restrained forest green, burgundy, antique gold and warm ivory; Cormorant Garamond / Manrope with Bengali and Hindi font support. Nine catalogue categories, 50 design families, five reference images per design target, no invented stock/specifications, ABP Kolkata 916/22K gold reference, manually fixed NHJ silver reference, and no public image-credit/source pages.

### Stage 3 — Implementation accumulated in development
Homepage, navigation, collections, catalogue, product detail/enquiry experience, English/Bengali/Hindi foundations, light/dark theme, responsive styles, image framing, gallery controls, Our Story, hallmark information, process section, rates and store information. The current source contains 52 product references and 260 gallery slots (five distinct filenames per reference). Static checks confirm all 260 mapped files exist. Repository image count: 414. Distinct filenames do not prove visual uniqueness or correct product depiction; visual acceptance remains necessary.

### Stage 4/5 — QA and corrections
The current correction pass includes static code checks and fixes below. Full browser-based QA is not complete.

## 4. Approved business rules
- General gold jewellery: **22K / 916**.
- **Nose pins only:** 18K / 750. Do not apply this to all nose jewellery.
- Silver is separate; do not invent silver purity.
- NHJ silver reference: **₹2,000 per 10 grams**, fixed by the shop.
- Gold source: Anandabazar Patrika Kolkata **916/22K hallmark jewellery per 10 grams**. Do not substitute 24K bullion, 995, spot prices or another provider.
- Gold publication date and website check date must be distinct. Gold is an indicative Kolkata newspaper reference, not a guaranteed shop quotation.
- Hours: Saturday–Thursday **9:30 AM–1:30 PM** and **3:30 PM–8:00 PM**; Friday **closed all day**; afternoon break **1:30 PM–3:30 PM**, Saturday–Thursday.
- Phone number remains hidden until explicitly approved.
- No payment methods, checkout, stock counts, inventory or unsupported availability.
- Do not invent delivery dates, making times, weights, prices or guarantees.
- Current address text: Canal Bazaar Road, Dakshin Gopalpur, Panskura, Purba Medinipur, West Bengal 721139, India. Confirm with proprietor before final release.
- Proprietor: Sanjoy Hazra. Website designer: Sayantan Hazra.
- Family-history statements must be verified; avoid unsupported “70+ years” claims.

## 5. Catalogue and photography
Nine categories: Rings, Earrings, Necklaces, Chains & Pendants, Bangles, Bracelets, Bengali Traditional Ornaments, Nose Jewellery, Silver Articles. Shakha, Pola, Loha and Noa remain separate.
- Static mapping audit: 52 product references, five unique filenames each, 260 paths present.
- Silver families include Idols & Statues, Sindoor Daani, Silver Glasses, Waist Bichha, Plates & Spoons, Gents' Silver Bracelet, Silver Chains, Hand Balas, Ladies' Bracelets and Nupur/Anklets.
- Visually inspect actual product/material match, full-item visibility, quality, duplicates and crop. HTTP 200 or distinct filenames alone are not visual acceptance.
- Customer-facing images must be self-hosted. No public credits/source pages/provider names or third-party image hotlinks.

## 6. Changes in the 24 December correction pass
1. Confirmed `src/public/images/catalog/nhj-family-story.webp` contains severe pixel corruption in the lower part. This is image-data damage, not CSS cropping.
2. Removed the broken image from the homepage and temporarily changed Our Story to a clean text-only layout. The corrupted asset is removed from the public asset directory in this correction.
3. Corrected HTML fallback hours to Saturday–Thursday 9:30 AM–1:30 PM and 3:30 PM–8:00 PM; Friday closed.
4. Replaced the incorrect Bhavflow gold-rate provider with Anandabazar Patrika.
5. Added a Bengali-digit-aware ABP parser. A representative fixture for 24 December 2026 returns ₹118,950 and date 2026-12-24.
6. Added last-verified fallback ₹118,950 dated 24 December 2026 so the interface does not revert to “Please enquire”. This is a static fallback, not persistent storage and not a current-rate guarantee after that date.
7. Added a client-side fallback if the API request itself fails.
8. Removed publicly accessible copies of `image-sources.html`, `catalogue-audit.html` and `NHJ_PROGRESS_INDEX.html`.
9. Kept source/public mirrors aligned for index, app and override CSS.

## 7. Important files
| File | Purpose |
|---|---|
| `src/index.html` | Customer-facing markup |
| `src/app.js` | Catalogue data, translations, gallery mappings, UI and rate display |
| `src/style.css` | Main styling |
| `src/override.css` | Responsive/corrective styling |
| `src/api/gold-rate.js` | ABP fetch/parser and last-verified fallback |
| `src/public/` | Publicly served files; keep mirrored HTML/JS/CSS aligned |
| `src/public/images/catalog/` | Self-hosted product/editorial assets |
| `recovered-records/source-sheets/` | Internal recovered source contact sheets |
| `recovered-records/DRAFT_1_CHANGELOG.md` | Earlier Draft 1 change history |
| `recovered-records/DRAFT_1_QA.md` | Earlier local Draft 1 QA; not proof of current production QA |
| `recovered-records/NHJ_HANDOVER_2026-12-15.md` | Older handover; superseded here |

## 8. QA completed vs outstanding
### Verified in source
- App JavaScript syntax: pass.
- Gold API JavaScript syntax: pass.
- CSS brace balance: pass.
- Source/public mirrors: identical for app, index, style and override CSS.
- No missing static homepage image paths.
- All 52 product mappings have five distinct filenames; all 260 gallery paths exist.
- ABP parser fixture returns ₹118,950 dated 24 December 2026.
- Current hours, fixed silver value and ABP source labels are present.
- Three internal pages are absent from the public tree.
- Corrupt Our Story image is not referenced by homepage markup.

### Not yet verified; do not claim complete
- Fresh Preview deployment from current branch and end-to-end API test on that Preview.
- Browser console/network checks on desktop, tablet and mobile.
- Visual review of all 52 product galleries and nine category covers.
- Product/material correctness, visual duplicate review and licence evidence for every image.
- Original terracotta still-life photograph: repository copy was corrupt and homepage is temporarily text-only. Restore only from a clean original. Do not use the corrupt file, old workshop photo or unrelated model photo as a substitute.
- Actual ABP server-side fetch success. Parser was tested against a representative Bengali fixture, not a deployed request. If ABP blocks automated fetching or changes markup, the dated fallback is shown.
- Persistent last-known-good rate storage. Current fallback is embedded in code, not database-backed.
- Enquiry delivery to a real inbox/database. Existing share/copy behaviour must not be represented as confirmed submission.
- Admin authentication/database connection.
- Confirm address and family-history facts with proprietor.

## 9. Exact next steps
1. Create a fresh Vercel Preview from current branch head.
2. Verify homepage, all local assets, gold API response, silver value, hours, language switching, theme, navigation, galleries and enquiry behaviour.
3. Check all 260 gallery URLs return success; visually inspect product match, image quality, duplicates and crop. HTTP 200 alone is not visual acceptance.
4. Keep Our Story text-only until the clean terracotta image is restored. Then replace the image, restore the image element with accurate alt text and inspect desktop/mobile.
5. Check for any other internal-only resources exposed under `src/public/`.
6. Fix remaining critical/high issues and repeat regression checks.
7. Share verified Preview and this handover for user review.
8. Only after explicit approval, publish production. Keep `main` untouched unless separately approved.

## 10. Non-negotiable rules
- No merge to `main`, production deployment or alias change without explicit approval.
- Never claim complete because code exists or an endpoint returns HTTP 200.
- Never invent image rights, stock, weights, prices, hallmark grades, opening hours or business facts.
- Never reuse the corrupt family image, old workshop photo or unrelated hero portrait as a substitute.
- Keep public image-source credits/pages and third-party image hotlinks out of the customer site.
- Continue from this branch; do not restart from stale branches.
