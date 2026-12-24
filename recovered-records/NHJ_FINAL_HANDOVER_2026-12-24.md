# NHJ — Final Handover & QA Status
**Date:** 24 December 2026

## Project objective
A premium jewellery design-reference and enquiry-information website for Nabarupe Hazra Jewellers, Panskura. It is not an inventory, checkout or online-payment system. Direction: **Bengal Heritage, Modern Craft** — editorial, premium, restrained forest green/burgundy/antique gold/warm ivory, English/Bengali/Hindi.

## Source of truth
- Repository: https://github.com/Sayantan7007/NHJ
- Active branch: `codex/nhj-rings-gallery-hours-fix`
- Verified code commit: `440e6d6b2298a3135b01af35581a917bfc266044`
- Preview: https://nabarupe-hazra-jewellers-4zuva0is0-sayantan721139-3018.vercel.app/
- Preview deployment: `dpl_8p7xZuqcZpGEPBC3Yv2zHp91yzeP` — READY
- Production: https://nabarupe-hazra-jewellers.vercel.app/
- Production is still on the earlier `b9e25d0` release. This pass did not update production.
- `main` is untouched. Do not merge or promote without explicit user approval.

## Work completed to date
### Stage 1 — Recovery and audit
Recovered previous handovers, design blueprint, catalogue audit and active development source. Identified stale branches/deployments; do not resume from `codex/nhj-development`.

### Stage 2 — Blueprint
Defined visual system, 9 catalogue categories, 50 design families, multi-image reference galleries, product enquiry journey, hallmark rules, rates, opening hours, translations, accessibility and photo sourcing policy. Customer site must not show public photo credits/source pages, provider names or third-party image hotlinks.

### Stage 3 — Website implementation
Homepage, navigation, collections, catalogue, product details/galleries, enquiry-preparation UI, English/Bengali/Hindi, light/dark mode, responsive CSS, Our Story, hallmark section, four-step process, rates and visit information.

### Stage 4 — Catalogue/gallery work
- 52 product references.
- Five unique image filenames per product: 260 gallery slots.
- 9 collection categories.
- Shakha, Pola, Loha and Noa remain separate.
- Silver families include Idols & Statues, Sindoor Daani, Silver Glasses, Waist Bichha, Plates & Spoons, Gents' Silver Bracelet, Silver Chains, Hand Balas, Ladies' Bracelets and Nupur/Anklets.
- Static mapping confirms all 260 referenced files exist and each gallery has five unique filenames.
- First/cover image for all 52 product references returned HTTP 200 on the current Preview.
- Additional sample ring, silver and hero images returned HTTP 200.
- HTTP 200 and distinct filenames do not prove all 260 images are visually correct or licensed; visual inspection is still required.

### Stage 5 — Business and rate corrections
- Hours: Saturday–Thursday **9:30 AM–1:30 PM** and **3:30 PM–8:00 PM**; Friday **closed all day**; break **1:30 PM–3:30 PM**.
- Silver: **₹2,000 per 10 grams**, fixed by the shop.
- Gold source corrected to Anandabazar Patrika Kolkata **916/22K hallmark jewellery per 10g**.
- Bengali-digit parser fixture returns ₹118,950 dated 24 Dec 2026.
- Live Preview API test returns HTTP 200, source Anandabazar Patrika, ₹118,950 per 10g, publication date 2026-12-24.
- Static last-verified fallback ₹118,950 dated 24 Dec 2026 prevents a “Please enquire” state. It is not persistent storage and must not be described as today's rate after the publication date ages.
- Gold is indicative only; final store quote/making charges/taxes are confirmed separately.

### Stage 6 — Defect and exposure cleanup
- Confirmed `nhj-family-story.webp` had severe pixel corruption in the lower area. This was image-data damage, not CSS cropping.
- Removed the corrupt asset and rejected workshop photo from public assets.
- Our Story is temporarily text-only; no substitute model/workshop photo is used. Restore the correct terracotta still-life only from a clean original.
- Removed public copies of `image-sources.html`, `catalogue-audit.html` and `NHJ_PROGRESS_INDEX.html`.
- Preview checks confirm the corrupt image URL and those three internal pages return HTTP 404.
- Source/public mirrors remain aligned.

## Approved business rules
- General gold jewellery: 22K/916.
- Nose pins only: 18K/750. Do not generalise 18K to other nose jewellery.
- Silver separate; do not invent purity.
- Fixed silver rate: ₹2,000/10g.
- Gold source: ABP Kolkata 916/22K jewellery rate per 10g, never 24K/995/spot.
- Phone number stays hidden.
- No payment methods, checkout, stock, inventory or unsupported availability.
- Do not invent weights, prices, delivery dates, making times or guarantees.
- Address currently shown: Canal Bazaar Road, Dakshin Gopalpur, Panskura, Purba Medinipur, West Bengal 721139, India; confirm with proprietor.
- Proprietor: Sanjoy Hazra. Website designer: Sayantan Hazra.
- Verify family-history statements; avoid unsupported “70+ years” claims.

## Key files
- `src/index.html`: customer markup.
- `src/app.js`: catalogue, translations, gallery mapping, UI and rate display.
- `src/style.css`: main styles.
- `src/override.css`: responsive/corrective styles.
- `src/api/gold-rate.js`: ABP fetch/parser and static last-verified fallback.
- `src/public/`: publicly served files; keep source/public mirrors aligned.
- `src/public/images/catalog/`: product/editorial assets.
- `recovered-records/source-sheets/`: internal recovered source sheets.
- `recovered-records/DRAFT_1_CHANGELOG.md` and `DRAFT_1_QA.md`: earlier Draft 1 records only; not current production QA.
- `recovered-records/NHJ_HANDOVER_2026-12-15.md`: older handover; superseded.

## QA performed
- App JS syntax: pass.
- API JS syntax: pass.
- CSS brace balance: pass.
- Source/public index, app and override CSS mirrors: match.
- Duplicate HTML IDs: none.
- Missing HTML anchor targets: none.
- Missing translation keys referenced by HTML: none.
- No old store hours remain in source.
- No Bhavflow source remains.
- No public third-party image hotlinks found in HTML/app.
- All 52 products map to five unique filenames; all 260 files exist.
- First image for each of 52 products: 52/52 HTTP 200.
- Homepage, app.js, style.css, override.css and gold API: HTTP 200.
- Live API response: latest_published, Anandabazar Patrika, ₹118,950, date 2026-12-24.
- Corrupt family image URL and internal pages: 404.

## Outstanding — do not claim complete
1. Original terracotta Our Story photo: current repository copy was corrupt and has been removed; homepage is text-only. The clean original must be restored from a clean file. Do not use the corrupt copy, old workshop photo or unrelated model photo. Ask user to re-upload if unavailable.
2. Visual browser QA on desktop/tablet/mobile: layout, overflow, crops, light/dark, language switching, navigation, all galleries, enquiry UI, console/network and keyboard/accessibility. No unbilled browser session was available; do not claim visual acceptance.
3. Visually inspect all 260 images for product/material correctness, perceptual duplicates, framing, resolution and licence evidence. Only 52 primary images received HTTP 200 checks; all 260 mapped paths exist in the repo.
4. ABP parser stability over time. Current live Preview endpoint works; fallback is static and not persistent.
5. Enquiry backend, admin auth/database and actual message delivery remain unverified.
6. Confirm address and family-history claims with proprietor.

## Exact next steps
1. Open Preview: https://nabarupe-hazra-jewellers-4zuva0is0-sayantan721139-3018.vercel.app/
2. Re-upload the clean terracotta still-life photo and restore it to Our Story.
3. Complete visual browser QA and inspect all product/gallery imagery.
4. Verify enquiry/admin functionality and business facts.
5. Fix all remaining defects and repeat regression tests.
6. Share the verified Preview for approval. Only then publish production; keep `main` unchanged unless separately approved.

## Non-negotiable
No production deployment or merge without explicit approval. Never claim complete based only on code presence or HTTP 200. Do not invent facts, rates, product specs, availability or image rights. Continue from the active branch, not stale history.
