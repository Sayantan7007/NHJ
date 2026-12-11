# NHJ Stage 3B QA — 11 December 2026

## Verified on the development branch

- The source and public mirrors are kept aligned for app, index, styles and overrides.
- Nine categories and 50 design references remain in the catalogue.
- Jhumka, Ladies’ bracelet and Silver chain have multi-image galleries.
- Catalogue assets are self-hosted; active gallery entries are checked for missing files and exact duplicates.
- The public image-source notes and development progress pages have been removed.
- The design modal supports keyboard opening, Escape-to-close, focus restoration, focus containment, arrow-key image changes, labelled thumbnails and a live gallery position announcement.
- The gold endpoint accepts only Anandabazar Patrika records on the official HTTPS domain, validates calendar dates and timestamps, rejects unsupported methods and uses a dated fallback when the source record is unavailable.

## Gold reference status

The latest accessible Anandabazar Patrika Kolkata 916 / 22K reference verified for this checkpoint is dated **10 December 2026** at **₹1,23,050 per 10 grams**. The API keeps publication date separate from last-checked time. This is a dated newspaper reference, not a live market feed or confirmed Panskura shop quotation. Silver is still a separately maintained reference.

## Outstanding work

1. Add and visually inspect two or three distinct additional views for each of the 47 remaining single-image designs. Do not duplicate a file or use another design’s photo.
2. Complete and formally sign off the provenance/licence register for all final visuals.
3. Finish responsive, visual, alt-text, Bengali/Hindi layout, reduced-motion and accessibility QA across all catalogue detail views.
4. Complete the live operational test of the ABP rate service and its fallback behaviour.
5. Review the Preview with the business owner before a production release.

## Deployment

GitHub branch: \`codex/nhj-development\`

Stage 3B Preview commit: \`66671fe\`

Production remains on the previous checkpoint until business-owner review is complete.


## Homepage visual reference update

The desktop homepage now follows the supplied visual reference: ivory NHJ navigation, dark portrait-led hero, right-side gold/silver reference card, four business/purity highlights, and six image-led department cards. All nine categories and the full enquiry catalogue remain available below the fold. The Bangles & Bracelets card filters both categories.

The ABP Kolkata 916/22K reference is dated 11 December 2026 at ₹12,325 per gram (₹1,23,250 per 10 grams). Silver is displayed separately as an All India Bullion Kolkata reference at ₹159 per gram. Neither is a confirmed store quotation.
