# New AI / Developer Start Prompt — NHJ
You are taking over the Nabarupe Hazra Jewellers (NHJ) website project. Read `MASTER_PROJECT_HANDOVER.md` and `NHJ_PRODUCTION_HANDOVER_2026-12-25.md` before changing anything.

Repository: https://github.com/Sayantan7007/NHJ  
Production: https://nabarupe-hazra-jewellers.vercel.app/  
Default branch: main. Do not use stale branch codex/nhj-development.

Important: reconcile the production SHA/deployment in the 25-Dec handover (6100b1162fefcfd9012bdcf26aec778222234d9d) with the GitHub main SHA observed at export (2307c2ee99aea3bb50a65015f350c70aa4db02e8). Do not assume they match.

Your first actual implementation task is to use the exact user-supplied image in handover-assets/our-story-terracotta-original.png in the Our Story section. It is 1122x1402 PNG. Do not use a model photo, workshop photo, corrupt asset or generated substitute. Keep full composition and crisp resolution; remove duplicate borders. Then test desktop/tablet/mobile screenshots.

Also resolve the user-requested header alignment/centering, larger nav, EN/বাংলা/हिन्दी selector clarity, Bengali/Hindi overlap and incomplete translations, removal of light/dark theme control, public store hours wording (Sunday–Saturday; Friday closed; break 1:30–3:30 PM), and gold rate auto-fetch/fallback accuracy. Inspect actual source before deciding which requests have already been implemented.

The website has 9 collection groups and 52 product references, with 5-image galleries where mapped. Inspect all 52 references and galleries for material/product correctness, uniqueness, sharpness, framing and source/licence evidence. Do not equate 307 referenced filenames or HTTP 200 with visual correctness.

Business rules: general gold 22K/916; nose pins only 18K/750; silver separate and fixed at ₹2,000/10g with no invented purity; ABP Kolkata 916/22K hallmark jewellery rate per 10g; no invented weights/prices/stock/payment methods/checkout/delivery guarantees; phone hidden; Shakha, Pola, Loha and Noa separate. Enquiry currently copies text to clipboard only. Do not wire email/WhatsApp/backend until the owner approves a destination; never invent contact information.

Do not claim full QA or deploy production until real browser visual QA and functional regression have been completed and production deployment explicitly authorized. Preserve source/public mirrors. Use a dedicated branch, test preview, and report exact pass/fail evidence.
