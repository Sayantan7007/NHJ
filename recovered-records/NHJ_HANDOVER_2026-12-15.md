# NHJ Development Handover — 15 December 2026

## Working source

- Repository: https://github.com/Sayantan7007/NHJ
- Development branch: `codex/nhj-stage3-product-media`
- Production branch: `main` (unchanged by this work)
- Production URL: https://nabarupe-hazra-jewellers.vercel.app/
- Last READY Preview: https://nabarupe-hazra-jewellers-of2l7w83a-sayantan721139-3018.vercel.app/
- Important: the last READY Preview is older than the current development branch. Do not treat it as containing every latest change.

## Verified catalogue state

- 52 product entries.
- 52 product galleries, each mapped to five distinct images.
- 260 image files mapped in total.
- Integrity audit: every mapped file exists in the current development branch; every five-image gallery contains five distinct file contents.
- The four traditional Bengali products are separate entries: Shakha, Pola, Loha and Noa.
- Obsolete combined `TO-SPL` translation keys were removed.
- The eight previously unconnected galleries (four Nose Jewellery and four Silver Articles products) are now connected.
- Gold Waist Ornaments now has five images. Three additional standalone designs were extracted from the recovered sheet-13 source.
- Priority earring galleries were visually reviewed: Pipe Earrings, Ding-dull Earrings and Ear Tops.
- Silver image sets were reviewed for Idols & Statues, Sindoor Daani, Silver Glasses, Waist Bichha, Plates & Spoons, Gents' Silver Bracelets, Silver Chains, Hand Balas, Ladies' Bracelets and Nupur/Anklets.
- The Silver Articles department cover was visually checked and shows silver items.
- All 47 catalogue PNG assets now have optimized WebP counterparts. Total referenced PNG size before optimization was about 101 MB; generated WebP copies total about 7.9 MB. Original PNGs remain in the repository.
- The customer-facing app has no remaining `.png` image references.

## Implemented UI and business changes

- Persistent light/dark theme toggle added, using local storage.
- Main product and collection images use contained fitting to avoid cutting jewellery out of frames.
- Our Process replaced with four animated visual steps: Browse Designs, Confirm Details, Review Quotation and Final Verification.
- Removed the unverified EcoGIS supplier statement and old newspaper/live-feed disclaimer text.
- Removed customer-facing image-source link.
- Family story image currently uses a neutral, no-face gold jewellery photograph from the catalogue. It does not show another business or identifiable customer, but it is still a product still-life rather than the stronger original family-heritage still life requested. That visual may be improved in a later pass.
- Store schedule in English/Bengali/Hindi:
  - Saturday–Thursday and Sunday: 8:30 AM–1:30 PM, 3:30 PM–8:00 PM.
  - Friday: Closed.
- Phone-number visibility remains unchanged/hidden; payment-method displays remain removed.
- Nose pins alone are identified as 18K/750; other products retain article-specific material/purity wording.
- No inventory or availability claims have been added.

## Daily rate system

- Replaced the hardcoded 5 December reference and fixed silver amount.
- Current source endpoint: `https://bhavflow.com/open-data/bhavflow-daily-rates.json`.
- Endpoint fetches without cache, uses the latest recorded India 22K rate, and also returns 999 silver per kilogram when available.
- The page displays the rate publication date separately from the date the website checked the source.
- If source data cannot be verified, the page shows an enquiry/unavailable state rather than inventing a number.
- Attribution is included for Bhavflow data (CC BY 4.0).
- The older deployed Preview's gold endpoint was tested successfully and returned a recorded rate dated 15 December 2026. The latest silver field/UI code has not yet been deployed and therefore still needs end-to-end verification.

## Code checks passed

- `src/app.js` and `src/public/app.js` match.
- `src/index.html` and `src/public/index.html` match.
- `src/override.css` and `src/public/override.css` match.
- JavaScript syntax checks passed for the customer app and gold-rate API.
- No duplicate HTML IDs.
- No missing translation keys referenced by the HTML.
- No missing static element IDs referenced by the app.
- No hardcoded 5 December date or fixed silver rate remains.
- No customer-facing image-source link or old newspaper disclaimer remains.

## Deployment constraint

Vercel returned HTTP 402 because the team reached the 100-deployments-per-day allowance. A new Preview could not be created from the current branch head. The last READY Preview listed above is stale. Production remains unchanged on `main`.

## Next steps

1. Create a fresh Vercel Preview from the current development branch when the deployment allowance is available.
2. Verify the latest gallery mappings and WebP assets on the actual rendered site.
3. Test light/dark mode on desktop and mobile, including all product modals, forms and language changes.
4. Test both gold and silver rate values, publication/check dates, unavailable-source state and attribution end-to-end.
5. Complete full visual QA across all nine departments, navigation, footer, process and store hours.
6. Share the verified Preview for user approval. Do not merge into `main` or change production without approval.
