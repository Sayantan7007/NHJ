# NHJ — Nabarupe Hazra Jewellers

Premium jewellery catalogue and store-information website for Nabarupe Hazra
Jewellers, Panskura, West Bengal. Design reference and enquiry preparation
only — not e-commerce, checkout, or live inventory.

- Live: https://nabarupe-hazra-jewellers.vercel.app/
- Languages: English, Bengali, Hindi
- Design direction: Bengal Heritage, Modern Craft

## Layout

- `src/index.html`, `src/app.js`, `src/style.css`, `src/override.css` — source
- `src/public/` — deployed mirror; keep identical to the source files above
- `src/api/gold-rate.js` — Anandabazar Patrika Kolkata 916/22K rate per 10g,
  with a clearly labelled last-verified fallback
- `src/public/images/catalog/` — self-hosted catalogue imagery
- `recovered-records/` — internal handovers and audit notes (not deployed)

## Business rules

- General gold 22K/916; nose pins only 18K/750
- Silver separate, fixed shop reference ₹2,000/10g, no purity claim
- Gold rate source: ABP Kolkata 916/22K hallmark jewellery rate per 10g;
  fallback is labelled "last verified", never "live"
- Phone hidden; no checkout, payment, stock, weight, or price claims
- Shakha, Pola, Loha, and Noa stay separate catalogue entries
- Enquiry form copies text to the clipboard; it does not send anywhere
- Hours: Sunday–Saturday 9:30 AM–1:30 PM and 3:30 PM–8:00 PM,
  Friday closed, afternoon break 1:30 PM–3:30 PM

## Workflow

Work on a branch, verify the Vercel preview (desktop/tablet/mobile plus
functional checks), and only then merge to `main` for production with the
owner's explicit approval. Do not use the stale `codex/nhj-development`
branch.
