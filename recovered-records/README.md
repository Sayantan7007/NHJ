# Nabarupe Hazra Jewellers — Website Draft 1

This folder is a self-contained Draft 1 website package. It contains the same HTML, CSS, JavaScript, API route and local product photography used by the Draft 1 preview deployment.

## Run locally

1. Install Node.js 20 or newer.
2. From this folder, run npm install.
3. Run npx vercel dev.
4. Open the local address printed by Vercel CLI.

The Vercel development server is recommended because it also runs the /api/gold-rate endpoint. Opening index.html directly as a file will not run that API endpoint.

## What's included

- Nine jewellery collections and 50 catalogue design records.
- 50 separate 900 × 900 WebP product images, stored locally.
- 15 original generated studio contact sheets in assets/source-sheets/.
- English, Bengali and Hindi collection/design-name labels.
- Fixed silver reference value of ₹2,000 per 10 grams in the site code.
- Nose-pin purity wording shown only in the nose-pin detail view.
- Gold-rate endpoint, enquiry flow, responsive styling and image-source note page.

## Draft status and content notes

This is a review draft, not a final production release. The product photographs are generated studio-reference visuals, not photographs of confirmed current inventory. Some specialised regional designs are represented by the closest available generated product form and should be checked against the shop's actual pieces before production sign-off.

The displayed gold rate is a dated Kolkata newspaper reference, not a guaranteed Panskura store quotation. The silver reference is a fixed code value and must be updated manually when the shop changes it.

The enquiry form prepares and copies the enquiry details for sharing; it does not directly transmit enquiries to the shop.
