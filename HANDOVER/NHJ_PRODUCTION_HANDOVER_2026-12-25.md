# NHJ --- Production Handover

**Prepared:** 25 December 2026\
**Status:** Latest reviewed code is on `main` and deployed to
production. Visual acceptance is not complete.

## 1. Project purpose

Nabarupe Hazra Jewellers (NHJ), Panskura: a premium jewellery catalogue
and store-information website. It is a
design-reference/enquiry-preparation website, not an e-commerce checkout
or live-inventory platform.

Design direction: Bengal Heritage, Modern Craft. Editorial typography,
restrained forest green, burgundy, antique gold and warm ivory.
Professional, natural visual design; avoid generic AI-template styling.

## 2. Live production and source of truth

-   Public site: https://nabarupe-hazra-jewellers.vercel.app/
-   Repository: https://github.com/Sayantan7007/NHJ
-   Default branch: `main`
-   Current production code commit:
    `6100b1162fefcfd9012bdcf26aec778222234d9d`
-   Production deployment: `dpl_XVcrtYwWCVp19ViauyvoDZPrLdWE`
-   Deployment state: **READY**
-   Deployment URL:
    https://nabarupe-hazra-jewellers-7035n67kx-sayantan721139-3018.vercel.app
-   Active development branch: `codex/nhj-rings-gallery-hours-fix`
-   Development branch was fast-forwarded to the same commit as `main`.
-   Earlier reviewed Preview:
    https://nabarupe-hazra-jewellers-b44jg0kci-sayantan721139-3018.vercel.app/
-   The previous production release `b9e25d0` has been superseded.
-   `main` now contains all reviewed development changes plus the
    updated rate fallback.

## 3. Complete change history --- consolidated

### Project recovery and structure

-   Recovered the project direction, catalogue, business rules, prior
    design decisions and staged development work.
-   Identified and avoided stale branch `codex/nhj-development`.
-   Established `codex/nhj-rings-gallery-hours-fix` from the latest
    useful Preview history.
-   Kept source files and public mirrors aligned.

### Website and visual system

-   Premium editorial jewellery website with hero, collection grid,
    catalogue search/filter/sort, product detail modal, image galleries,
    Our Story, buying process, gold/silver reference rates, store
    location/hours and footer.
-   Responsive CSS, light/dark theme control, English/Bengali/Hindi
    translations.
-   Improved header controls and spacing, catalogue presentation,
    process cards, gallery thumbnails and image `object-fit` handling.
-   Five-image gallery mappings and accessible thumbnail
    buttons/counter.
-   Product photos are self-hosted in the repository; no customer-facing
    source-credit page.

### Catalogue

-   52 product references across nine collection groups.
-   307 distinct image filenames referenced by HTML/JS, including
    generated gallery mappings and corrected cover images; every
    referenced filename exists in the repository image directory.
-   397 image files currently exist in `src/public/images/catalog/`
    (some are alternate/legacy variants, not all are referenced).
-   Five-image sets are mapped for relevant product families.
-   Silver families include Idols & Statues, Sindoor Daani, Silver
    Glasses, Waist Bichha, Plates & Spoons, Gents' Silver Bracelet,
    Silver Chains, Hand Balas, Ladies' Bracelets and Anklets/Nupur.
-   Shakha, Pola, Loha and Noa remain separate entries.
-   52 primary product images were previously checked and returned HTTP
    200 on Preview. Current production checks confirmed the hero and a
    silver product image return HTTP 200.
-   File presence/HTTP 200 does not prove correct product identity,
    visual uniqueness, sharpness or usage rights. Full visual review
    remains open.

### Our Story photograph

-   The user-supplied terracotta jewellery still-life was found
    corrupted in the repository copy (severe pixel/block artefacts).
-   The corrupted source and rejected workshop image were removed from
    public assets.
-   The Our Story section is intentionally text-only for now, so it does
    not show a broken or damaged image.
-   The clean original image could not be recovered from available
    project attachments/files during this pass.
-   Do not use the corrupt file, the old workshop image, or an unrelated
    model photo. Ask the user to upload the clean original and then
    restore it at full quality with correct aspect ratio and responsive
    `object-fit`.

### Business rules and rates

-   General gold jewellery: 22K / 916.
-   Nose pins only: 18K / 750. Do not generalise 18K to all nose
    jewellery.
-   Silver is separate; do not invent a silver purity.
-   Silver reference: ₹2,000 per 10 grams, fixed by the shop.
-   Gold reference source: Anandabazar Patrika Kolkata 916/22K hallmark
    jewellery rate per 10g.
-   API parser supports Bengali numerals and Bengali month names.
-   Gold rate is clearly indicative; final store quotation, making
    charges and applicable taxes are confirmed separately.
-   The API must distinguish the publication date from the website check
    date.

### Store hours

-   Saturday--Thursday: 9:30 AM--1:30 PM and 3:30 PM--8:00 PM.
-   Friday: closed all day.
-   Afternoon break: 1:30 PM--3:30 PM.
-   This schedule is reflected in the top strip, store section and
    translations.

### Privacy and internal pages

-   Phone number remains hidden.
-   No payment methods, checkout, live inventory or stock-count claims.
-   Public audit/internal pages removed: `image-sources.html`,
    `catalogue-audit.html`, `NHJ_PROGRESS_INDEX.html`.
-   All three return HTTP 404 on production.

## 4. Latest gold-rate state (important)

-   The production API endpoint `/api/gold-rate` returned HTTP 200.
-   At final verification it returned `status: last_verified`, source
    Anandabazar Patrika, 916/22K, **₹1,20,500 per 10g**, publication
    date **25 December 2026**.
-   The upstream Anandabazar page was temporarily unavailable to the
    production function at the time of that request; therefore the API
    used its last-verified fallback.
-   The fallback was updated from ₹1,18,950 dated 24 Dec to ₹1,20,500
    dated 25 Dec, based on a successful Preview API read of the same ABP
    source earlier on 25 Dec.
-   The frontend labels this as "Last verified", not "Latest published".
-   Do not describe the fallback as a live quote or as freshly fetched
    when `status` is `last_verified`. When the fallback ages, refresh it
    from ABP and update the publication date.
-   Latest fallback code is in `src/api/gold-rate.js` and the frontend
    fallback in `src/app.js` plus `src/public/app.js`.

## 5. Main files

  -----------------------------------------------------------------------
  Path                                Role
  ----------------------------------- -----------------------------------
  `src/index.html`                    Customer-facing page structure

  `src/app.js`                        Catalogue data, image mappings,
                                      translations, interactions, rate
                                      display

  `src/style.css`                     Main design system and layout

  `src/override.css`                  Corrective/responsive visual rules

  `src/api/gold-rate.js`              Anandabazar Patrika rate
                                      fetch/parser and last-verified
                                      fallback

  `src/public/index.html`             Public HTML mirror

  `src/public/app.js`                 Public JS mirror; keep identical to
                                      `src/app.js`

  `src/public/style.css`              Public CSS mirror; keep identical
                                      to `src/style.css`

  `src/public/override.css`           Public override CSS mirror; keep
                                      identical to `src/override.css`

  `src/public/images/catalog/`        Self-hosted catalogue and editorial
                                      image assets

  `recovered-records/`                Internal handovers, audit notes and
                                      recovered project records
  -----------------------------------------------------------------------

## 6. Verification performed for the current production release

-   Vercel production deployment state: READY.
-   Production homepage: HTTP 200.
-   `/app.js`: HTTP 200.
-   `/style.css`: HTTP 200.
-   `/override.css`: HTTP 200.
-   `/api/gold-rate`: HTTP 200; valid JSON and valid last-verified ABP
    916/22K value.
-   Hero image: HTTP 200, `image/webp`.
-   Sample silver image: HTTP 200, `image/jpeg`.
-   Three internal audit pages: HTTP 404 as intended.
-   Production runtime logs: no error/fatal entries found in the
    15-minute scan.
-   HTML/JS/CSS public mirrors were checked for exact equality before
    production update.
-   Static image-reference audit: 307 filenames referenced by the
    HTML/JS; 0 missing from the repository image directory.
-   Earlier static checks: no duplicate HTML IDs, no missing internal
    anchor targets, no missing referenced translation keys, no old hours
    or obsolete Bhavflow source.
-   Earlier JavaScript/API syntax and CSS brace checks passed.

## 7. Known limitations --- do not conceal

1.  **Our Story photo is missing by design** until the user supplies a
    clean original. The section is text-only, not broken.
2.  **No full browser-based visual acceptance was performed** at
    desktop/tablet/mobile sizes. HTTP checks and static analysis do not
    verify exact visual composition, clipping, spacing or touch
    behavior.
3.  **All 307 referenced image files were verified to exist in the
    repository, but not all 307 were individually fetched and visually
    inspected on production.** The 52 primary product images previously
    returned HTTP 200 on Preview; only sample images were rechecked on
    production.
4.  Visual correctness, perceptual duplicates, product/material match,
    sharpness and licensing evidence still require a gallery-by-gallery
    review.
5.  The enquiry form currently prepares the enquiry text and copies it
    to the clipboard; it does not send to a backend, email, WhatsApp or
    CRM. No recipient/contact endpoint was supplied. Do not claim that
    the form submits an enquiry to the shop.
6.  Admin authentication/database and persistent catalogue management
    are not verified as implemented.
7.  Confirm the shop address and family-history claims with the
    proprietor before treating them as legally/officially verified.
8.  A "no errors found" runtime scan is limited to the scanned 15-minute
    log window; it is not proof that no latent bugs exist.

## 8. Exact next actions

1.  Ask the user to upload the clean terracotta still-life photo.
    Restore it in Our Story, check the actual image dimensions, preserve
    the whole composition and test responsive behavior.
2.  Run real browser visual QA on production or a fresh Preview at
    desktop, tablet and mobile breakpoints.
3.  Inspect all 52 product galleries (five images each where mapped) for
    product identity, metal/material accuracy, repeated designs, image
    sharpness, framing and source/licence evidence.
4.  Test every UI interaction: menu, language selector, theme toggle,
    collection cards, search, filters, sort, modal, thumbnails, form
    copy feedback, anchor navigation and external map link.
5.  Check keyboard focus, accessible labels, contrast, reduced motion,
    modal focus/escape behavior and mobile scroll locking.
6.  Verify the live ABP rate parser again on the next publication; keep
    fallback clearly labelled and update it only from a verified source
    value.
7.  Decide whether the enquiry workflow should remain clipboard-only or
    be connected to an approved email/WhatsApp/backend destination. Ask
    the user for the intended destination; do not invent a phone number
    or email.
8.  Confirm business facts with the proprietor.
9.  After these checks, produce a final QA report. The website is
    already live; deploy further changes only after testing them.

## 9. Business and design constraints

-   General gold: 22K/916. Nose pins only: 18K/750.
-   Silver fixed shop reference: ₹2,000/10g.
-   Gold source: ABP Kolkata 916/22K hallmark jewellery rate per 10g.
-   Saturday--Thursday 9:30--1:30 and 3:30--8:00; Friday closed; break
    1:30--3:30.
-   Phone hidden unless user explicitly authorizes reveal.
-   No checkout, payment method display, inventory, stock, unverified
    availability, unsupported weights, made-up prices or delivery
    guarantees.
-   Do not merge Shakha/Pola/Loha/Noa into one product.
-   Keep product images clear and fully visible; avoid arbitrary crops
    and whitespace caused by the wrong fit mode.
-   Do not expose internal source/audit pages or third-party hotlinked
    image URLs.
-   Maintain English/Bengali/Hindi translation quality and light/dark
    theme behavior.

## 10. Release authority

The user explicitly authorized this production update. The latest
production release is live. Future production releases should still be
tested first and should not be made without the user's approval if the
user has not clearly authorized the next release.