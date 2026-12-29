# Export package guide — 29 December 2026

This export is a source handover, not a new production deployment.

## Package files
- `NHJ_COMPLETE_PROJECT_SOURCE.zip`: repository source, application code, CSS/HTML/JS, API route, public WebP/JPEG/SVG assets, recovered handovers/source sheets, project DOCX and transfer documentation. It excludes only the large original catalogue PNGs under `src/public/images/catalog/`, which are preserved separately in `NHJ_ORIGINAL_CATALOGUE_PNGS.zip`.
- `NHJ_ORIGINAL_CATALOGUE_PNGS.zip`: all 47 original PNG assets from `src/public/images/catalog/`. The source archive already includes the WebP variants and all non-PNG assets.
- The exact Our Story original supplied in the 29-Dec conversation is separately downloadable as `Ornate Indian Jewelry on Terracotta Vessels.png` (1122 × 1402). It was not yet committed to the repository at export time. Keep it separate until a developer replaces the blurry story asset and verifies the deployed result.

## Exact source snapshot
- Repository: https://github.com/Sayantan7007/NHJ
- Export branch: `handover-export-2026-12-29`
- Export branch snapshot: latest `handover-export-2026-12-29` branch head (see GitHub branch for exact SHA)
- Parent/main snapshot: `2307c2ee99aea3bb50a65015f350c70aa4db02e8`
- The production commit in the uploaded 25-Dec handover is `6100b1162fefcfd9012bdcf26aec778222234d9d`; reconcile the mismatch before future deployment.

## Integrity
Each ZIP has a matching SHA-256 checksum file. Verify with `sha256sum -c <file>.sha256` after downloading.
