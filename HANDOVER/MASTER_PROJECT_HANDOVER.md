# NHJ — Master Project Handover
**Prepared:** 29 December 2026 (Asia/Kolkata)  
**Purpose:** Complete transfer of the Nabarupe Hazra Jewellers website project to another AI/developer.

## 1. Project identity and purpose
Nabarupe Hazra Jewellers (NHJ) is a premium jewellery catalogue, design-reference and store-information website for the family business in Panskura, West Bengal, India. It is not an e-commerce checkout, payment gateway, stock/inventory system or order-management backend. The website helps visitors browse reference designs, understand broad product/material information, view a dated gold-rate reference, find store information and prepare an enquiry.

Design direction: **Bengal Heritage, Modern Craft**. Premium editorial layout; forest/deep green, warm ivory, antique gold and restrained burgundy; serif display typography with clean sans-serif body type; high-quality self-hosted imagery; responsive desktop/tablet/mobile; English, Bengali and Hindi. Avoid generic AI-template styling.

## 2. Canonical source and deployment
- Live website: https://nabarupe-hazra-jewellers.vercel.app/
- GitHub repository: https://github.com/Sayantan7007/NHJ
- Default branch: `main`
- Production commit recorded in the authoritative 25-Dec handover: `6100b1162fefcfd9012bdcf26aec778222234d9d`
- Production deployment recorded there: `dpl_XVcrtYwWCVp19ViauyvoDZPrLdWE` (READY)
- Deployment URL recorded there: https://nabarupe-hazra-jewellers-7035n67kx-sayantan721139-3018.vercel.app
- Development branch recorded there: `codex/nhj-rings-gallery-hours-fix`
- Stale branch `codex/nhj-development` must not be used.
- **Verified export-time divergence (29-Dec):** GitHub `main` is at `2307c2ee99aea3bb50a65015f350c70aa4db02e8`. Vercel deployment lookup confirms the production alias is served by deployment `dpl_XVcrtYwWCVp19ViauyvoDZPrLdWE`, state READY, built from `main` commit `6100b1162fefcfd9012bdcf26aec778222234d9d`. GitHub compare confirms `main` is **32 commits ahead** of the production commit (0 behind). The changes since production include `src/api/gold-rate.js`, `src/app.js`, `src/index.html`, `src/override.css`, public mirrors, and two Our Story image assets. Therefore, the GitHub `main` source and live production are not the same snapshot. The export archive is from the GitHub `main` snapshot (plus handover documentation); it is not proof that all of that source is live. Do not merge or deploy automatically.
- Production is already live. The ZIP/export branch is a handover artifact only; it is not intended as a production deployment or merge.
- No production changes were made as part of preparing this handover package.

## 3. Business rules — must preserve
### Gold and silver
- General gold jewellery: 22K / 916 (91.6%).
- Nose pins only: 18K / 750 (75%). Do not apply 18K to all nose jewellery.
- Silver is a separate catalogue/material category. Do not invent or display silver purity.
- Silver fixed shop reference: **₹2,000 per 10 grams**.
- Gold source: Anandabazar Patrika (ABP), Kolkata, **916/22K hallmark jewellery rate per 10 grams**. Do not substitute 24K/995, spot gold or generic national bullion values.
- Display publication date separately from website-check date. A last-verified fallback is not a live fetch. Never label fallback data as live/latest.
- Gold rate is indicative. Final store quotation, making charges and applicable taxes are confirmed separately.
### Store and customer interaction
- Store hours approved in the 25-Dec handover: Saturday–Thursday, 9:30 AM–1:30 PM and 3:30 PM–8:00 PM; Friday closed all day; break 1:30 PM–3:30 PM. A later user request asked the public-facing schedule to say **Sunday–Saturday** and simply state Friday closed, with the break shown separately. Resolve the source-vs-current-request wording deliberately: preferred public display is “Sunday–Saturday” plus “Friday closed” and “Afternoon break 1:30 PM–3:30 PM”; actual open days remain Sunday–Thursday and Saturday.
- Address recorded in older handover: Canal Bazaar Road, Dakshin Gopalpur, Panskura, Purba Medinipur, West Bengal 721139, India. Must be confirmed with proprietor before treating as official.
- Proprietor name recorded: Sanjoy Hazra. Website designer credit: Sayantan Hazra.
- Phone number must remain hidden.
- Do not show payment methods, checkout, stock/inventory claims, unverified availability, made-up weights, made-up prices, delivery promises or guarantees.
- Keep Shakha, Pola, Loha and Noa as separate catalogue entries.
- Do not publish internal audit/source pages or third-party image hotlinks.

## 4. Catalogue and image architecture
- 9 collection/category groups.
- 52 product/design references.
- 307 image filenames referenced by HTML/JS in the 25-Dec source handover; all were reported present in the repository image directory at that time.
- 397 image files reported in `src/public/images/catalog/` at that time; some are alternate/legacy variants and not all are used.
- Relevant galleries map five images per product; the handover reported 52 product references and five-image gallery mapping (260 gallery slots). The 307 filenames includes other covers/hero/editorial and gallery-related paths.
- Silver catalogue families include Idols & Statues, Sindoor Daani, Silver Glasses, Waist Bichha, Plates & Spoons, Gents' Silver Bracelet, Silver Chains, Hand Balas, Ladies' Bracelets and Anklets/Nupur.
- Product images are intended to be self-hosted, locally served assets. Avoid third-party image hotlinks.
- Image path and HTTP 200 do not establish correct product identity, uniqueness, sharpness, visual quality or licensing. A full visual review remains required.
- Generated/reference product photography must not be described as actual physical stock.

## 5. Our Story image — critical
The user has now supplied the exact terracotta jewellery still-life image again in this conversation. The exact original is included in this transfer package at:
`handover-assets/our-story-terracotta-original.png`
- Original image: PNG, 1122 × 1402 pixels, RGB, 2,806,116 bytes.
- This is the intended Our Story photograph: ornate Bengali gold jewellery displayed on terracotta vessels against a warm brown backdrop.
- Use this exact file. Do not substitute a model photo, workshop/crafting photo, generated image, old corrupted image, or unrelated catalogue image.
- The earlier repository image at `src/public/images/our-story-terracotta.webp` was previously identified as a low-resolution/blurred derivative (production browser had reportedly loaded 192 × 239 pixels and stretched it). The previous assistant prepared a WebP at quality 95, but did not successfully commit or deploy it.
- In the supplied repository snapshot, `src/public/index.html` references `/images/our-story-terracotta.webp` with declared dimensions 512 × 637. Verify the actual file and production response; do not assume this source file is the exact original.
- Correct task: replace/restore the exact supplied original at full useful resolution; make source and public mirrors consistent; use responsive `width:100%; height:auto` or a carefully sized container with `object-fit:contain` (avoid blur, unintended crop, arbitrary whitespace and double borders); verify actual natural dimensions and screenshot at desktop/tablet/mobile. Preserve the full still-life composition. Only deploy after QA and approval.

## 6. Main site features recorded in handovers/source
- Premium homepage with hero and store positioning.
- Header/navigation: Jewellery, Our Story, Our Process, Gold Rate, Visit Us.
- English/Bengali/Hindi language controls.
- Responsive navigation/menu.
- 9 collection cards/categories.
- Catalogue with 52 design references.
- Search, category filter, sorting and collection chips.
- Product detail modal with image gallery/thumbnails/counter and enquiry preparation.
- Our Story / family connection section.
- Four-step process: Browse Designs, Confirm Details, Review Quotation, Final Verification.
- Gold-rate panel with ABP 916/22K Kolkata source, publication date, checked date and fallback state.
- Fixed silver reference ₹2,000 / 10g.
- Store address/map listing link and opening hours.
- Enquiry form currently prepares formatted enquiry text and copies it to clipboard. It does **not** send to shop, email, WhatsApp, CRM or backend.
- No verified admin authentication, database or persistent catalogue-management workflow.
- Theme control: the 25-Dec handover says light/dark theme control exists. Later user explicitly requested removal of the light/dark toggle entirely. The repository source at export must be inspected to establish whether this later change is actually present. Do not assume it is removed until verified in code and live browser.

## 7. Main code paths
- `src/index.html`: source customer-facing page markup.
- `src/app.js`: catalogue data, image mappings, translation dictionaries, interaction logic, rate display.
- `src/style.css`: primary styles and design system.
- `src/override.css`: corrective/responsive rules.
- `src/api/gold-rate.js`: Vercel API route for ABP fetch/parser and fallback.
- `src/public/index.html`: deployed/public HTML mirror.
- `src/public/app.js`: public JS mirror; expected to match `src/app.js`.
- `src/public/style.css`: public CSS mirror; expected to match `src/style.css`.
- `src/public/override.css`: public CSS mirror; expected to match `src/override.css`.
- `src/public/images/catalog/`: locally hosted product and editorial assets.
- `src/public/images/`: public story/hero assets.
- `src/package.json`: minimal package manifest; project package name `nabarupe-hazra-jewellers`, private, ESM, dependency `@vercel/global-config` ^1.5.1.
- `.github/workflows/`: repository image processing/reference extraction workflows.
- `recovered-records/`: earlier handovers, Draft 1 QA/changelog and source contact sheets.
- `NHJ_HANDOVER_PROMPT_AND_STATUS.docx`: existing Word handover document.
- `NHJ_PRODUCTION_HANDOVER_2026-12-25.md` was uploaded in chat as the authoritative production state and is included in the ZIP under `handover-assets/`.

## 8. Gold rate implementation and known state
- API route: `/api/gold-rate`, source code `src/api/gold-rate.js`.
- ABP URL in source: `https://www.anandabazar.com/business/today-gold-price-in-kolkata`; reader fallback uses `https://r.jina.ai/http://www.anandabazar.com/business/today-gold-price-in-kolkata`.
- Parser supports Bengali numerals/month names.
- 25-Dec authoritative handover: production endpoint returned HTTP 200 but `status: last_verified`, ₹1,20,500 per 10g, publication date 25 Dec 2026; upstream page was temporarily unavailable at verification. This was a fallback, not a live fetch.
- Repository main source read at export had fallback `{rate:120250,date:"2026-12-27"}` in `src/api/gold-rate.js`, which conflicts with the 25-Dec production handover. Verify the live API and deployed source; do not assume either figure is current.
- User requires gold rate to check automatically on page open without requiring manual click. Existing source describes a fetch on page open and fallback when unavailable. Re-test actual production behavior and date freshness; never hardcode a fabricated “today” rate.
- Silver is not live; it remains the fixed shop reference ₹2,000/10g.

## 9. Prior implementation / QA history
- Early Draft 1: 9 collections, 50 references; distinct product images; 900×900 WebP catalogue imagery; Draft 1 local QA record says desktop 1440px and mobile 390px, 61/61 images loaded, no 390px horizontal overflow, no browser console errors in that local test. This was local Draft 1 QA, not production QA.
- Later stage: 52 product references, five-image gallery mappings, 260 mapped gallery slots; source sheet images retained under `recovered-records/source-sheets/`.
- 47 catalogue PNG assets reportedly gained WebP counterparts; original PNGs retained; customer-facing app had no PNG image references at that stage.
- Prior checks reported source/public mirror parity, JavaScript syntax checks, CSS brace balance, no duplicate IDs, no missing anchor targets/translation keys, no obsolete Bhavflow references.
- 25-Dec production handover reported homepage, app.js, style.css, override.css and gold API HTTP 200; hero and sample silver images HTTP 200; internal audit pages HTTP 404; 15-minute runtime log scan found no error/fatal entries.
- These checks are time-bound historical checks. They do not prove current production visuals or all features.
- No full production browser-based visual acceptance across desktop/tablet/mobile was completed.
- 307 image references were not all individually fetched and visually reviewed on production.
- All 52 galleries were not fully visually audited for correctness, duplication, sharpness, framing or rights.
- No proof of enquiry message delivery or admin/database function.

## 10. User-requested later corrections / preferences
- Header nav items should be centered, larger/more eye-catching, and aligned on one line with brand and language control. Latest user screenshot showed navigation vertically misaligned and language selector overlaying the navigation; fix alignment and keep compact balanced header.
- Translation selector EN / বাংলা / हिन्दी must be clear and usable. Bengali and Hindi page headings/body must not overlap, clip or collide. Translate all visible text consistently; avoid residual English text where translations are expected. Use appropriate Noto Sans Bengali and Noto Sans Devanagari fonts and language-specific line-height/heading sizing.
- User explicitly asked to remove the light/dark mode setting entirely. Remove the UI control and related event/state/persistence code cleanly; don't leave orphaned controls.
- Our Story must use the exact supplied terracotta still-life image described above. User repeatedly rejected the old workshop/crafting photo and unrelated model photo. Do not substitute.
- Remove duplicate/unwanted borders around Our Story image. Keep one intentional framing treatment or none; user's complaint was about two borders.
- Store hours: public-facing copy should say Sunday–Saturday, not confusing “Saturday–Thursday and Saturday”; Friday closed all day; separately show afternoon break 1:30 PM–3:30 PM. Confirm translations.
- Gold rate must auto-check source on page open; show publication date and checked date separately; label stale fallback as last verified. Never say live when fallback is served.
- User asked for richer product detail information such as approximate starting weights and design options. Business rules explicitly prohibit invented weights/prices. Only add weights after proprietor/catalogue evidence. If no confirmed weight, label as “indicative range to be confirmed in store” only when actual source supports a range; do not make up numbers.
- Enquiry destination: ask before connecting email/WhatsApp/backend; don't invent contact details.
- User wants full execution, not repetitive progress updates; only report completed work after verifying it.

## 11. Known outstanding tasks / handover checklist
1. Verify current GitHub main and Vercel production commit alignment. Recorded main hash at export (2307c2...) differs from 25-Dec production handover (6100b1...). Establish what is actually deployed before making changes.
2. Replace the Our Story image with the exact user-supplied original PNG in this package; preserve full resolution/ratio; no double border; test image on all breakpoints.
3. Browser visual QA at desktop, tablet and mobile: header alignment, navigation, image crops/whitespace, text wrapping, Bengali/Hindi typography, layout overflow, section spacing, footer, rates, and all image rendering.
4. Functional regression: mobile menu; language buttons and full translated content; collection links; search; filter; sort; product modal; gallery thumbnails/counter; enquiry copy feedback; anchor navigation; map link; focus/keyboard/escape; mobile scroll behavior.
5. Inspect all 52 product references and their galleries (five images where mapped) for product/material correctness, visual uniqueness, resolution/sharpness, framing, and source/licence evidence. Do not infer rights from file presence.
6. Verify ABP parser on current publication and test fallback path. Confirm rate publication date; fallback should be updated only with verified value. No live rate claim when upstream unavailable.
7. Confirm business address and family-history claims with proprietor. Do not publish unsupported 70+ year claim as verified.
8. Decide approved enquiry destination (email, WhatsApp, CRM/backend) before implementing sending. Clipboard copy is current behavior only.
9. Resolve theme-toggle removal and store-hours display against user's latest requests.
10. Do not deploy further production changes without testing and explicit approval; preserve production and source/public mirrors.

## 12. Recommended transfer protocol
- Start from GitHub `main` as packaged in this export, not stale `codex/nhj-development`.
- Read `NHJ_PRODUCTION_HANDOVER_2026-12-25.md`, this master handover and existing `recovered-records/NHJ_FINAL_HANDOVER_2026-12-24.md`.
- Confirm current main SHA and Vercel deployment commit. Reconcile mismatch before editing.
- Use a dedicated working branch. Keep `src/` and `src/public/` mirrors in sync.
- Never publish preview as production. Test a preview, inspect browser visuals and run regression before any production deployment.
- Preserve user-uploaded original Our Story image from `handover-assets/our-story-terracotta-original.png`; do not regenerate, upscale, blur, crop or substitute it.
- Do not make claims of “complete”, “bug-free” or “fully QA passed” unless the specified tests have actually been performed and results recorded.

## 13. Quick facts
- Brand: Nabarupe Hazra Jewellers.
- Location: Panskura, West Bengal, India (full street address needs proprietor confirmation).
- Design system: Bengal Heritage, Modern Craft.
- Languages: English, Bengali, Hindi.
- Gold: 22K/916 generally; nose pins only 18K/750.
- Silver: ₹2,000 per 10g fixed reference; no purity claim.
- Gold rate source: Anandabazar Patrika Kolkata 916/22K per 10g.
- Phone hidden; no checkout/payment/stock claims.
- Hours: Friday closed; daily break 1:30–3:30 PM; public display preference Sunday–Saturday with Friday closure separately.
- Main site: https://nabarupe-hazra-jewellers.vercel.app/
- Repo: https://github.com/Sayantan7007/NHJ
