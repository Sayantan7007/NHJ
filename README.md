# Nabarupe Hazra Jewellers

A design-reference and store-information website for Nabarupe Hazra Jewellers, Panskura. This is not an e-commerce store.

## Project structure

- \`src/index.html\`, \`src/app.js\`, \`src/style.css\`, \`src/override.css\`: editable source files.
- \`src/public/\`: deployed static assets; source mirrors are checked by the QA script.
- \`src/api/gold-rate.js\`: dated Anandabazar Patrika 916/22K reference endpoint.
- \`scripts/\`: local catalogue and rate-endpoint checks.
- \`recovered-records/\`: project handover and QA notes. Private asset provenance records are intentionally kept outside Git.

## Local checks

Run from the \`src\` directory:

\`\`\`sh
npm run qa:catalog
npm run test:gold-rate
\`\`\`

The catalogue currently contains nine categories and 50 design references. Three designs have multi-image galleries; the remaining references are tracked in the Stage 3B handover and require distinct additional views and formal asset-rights review.

## Business rules

Keep general gold at 22K / 916; nose pins alone are 18K / 750; silver remains a separate category. Do not add inventory, stock, fabricated prices, checkout, payments, reviews, delivery promises, exposed phone numbers or unapproved diamond/gemstone designs. Preserve the full shop address and both schedules, including Friday.
