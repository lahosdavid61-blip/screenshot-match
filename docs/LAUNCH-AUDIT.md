# Pre-publication audit — 2026-12-01

## Public-launch blockers
- Confirm registered operator/controller name, registered office, APR registration number, PIB and VAT status if relevant. Do not guess. Confirm venue contact, prices, opening hours and consumer complaint procedure.
- Finalize the three-language draft policies with owner and Serbian counsel. Verify Vercel/Yahoo processing arrangements, subprocessors, international transfers, logs and retention. Verify actual production browser requests, cookies and hosting-injected analytics. Local theme/language preferences do not automatically require a tracking banner; block non-essential storage or tracking pending legally required consent.
- No form, online payment or checkout exists. Do not add a consent checkbox to local menu search. Future forms need data minimization, an appropriate legal basis, notice and separate opt-in for optional marketing.
- Existing photographs remain visible at the user's explicit request for the development preview; this is NOT evidence of permission. Obtain written reuse rights from copyright owners, permission for recognizable people where needed, and owner authorization for the logo. A Vercel URL is not private merely because it is unadvertised. Use deployment protection until cleared.
- Direct Google review text was not accessible for verification and republication rights were not confirmed. Copied excerpts and fixed rating removed; link to original Google listing instead.
- Check Serbia Advertising Law arts. 46–48 for alcohol promotion, including spirits and event imagery; menu information and promotion may be treated differently. Confirm warnings and limits before launch.
- Run production build, lint, typecheck, browser accessibility/contrast, network inspection and link crawler. User's numeric off-scale/off-grid/stock-animation counts cannot be reproduced without original tool and settings.

## Sources
- Serbian personal data protection law: https://poverenik.rs/zastita-podataka-o-licnosti/
- Electronic Communications Law 35/2023, art. 160: https://pravno-informacioni-sistem.rs/SlGlasnikPortal/eli/rep/sgrs/skupstina/zakon/2023/35/1/reg
- Electronic commerce: https://www.paragraf.rs/propisi/zakon_o_elektronskoj_trgovini.html
- Consumer Protection Law 35/2026 (confirm transitional provisions): https://www.paragraf.rs/propisi/zakon-o-zastiti-potrosaca-2026.html
- Hospitality: https://www.paragraf.rs/propisi/zakon-o-ugostiteljstvu.html
- Advertising: https://www.paragraf.rs/propisi/zakon_o_oglasavanju.html
- Venue details: https://visitsubotica.rs/en/turisticka-ponuda//cafes/dot-concept-bar-2/

Draft notices are not legal certification.

## Source-level changes
- Venue photographs retained. Gallery loads lazily; terrace alt text corrected.
- Archivo is the sole font family, locally served under SIL OFL (https://github.com/google/fonts/tree/main/ofl/archivo). Removed Google Fonts requests, Newsreader and hero italic styling.
- Removed generic ping/pulse; improved search contrast, touch targets, modal keyboard navigation, localized skip link, storage fallback, reduced motion, and map disclaimer. Custom brand motion retained.
- Lovable error forwarding restricted to development. No automatic embedded maps or social feeds found in reviewed source. Runtime network inspection still required.

## Consent and photo viewer update (2026-12-01)
- First-party dot_consent_v1 cookie stores accepted/necessary only, for 180 days. No identifier, analytics or advertising enabled. Optional localStorage language/theme persistence now requires acceptance; rejection clears both keys. Footer settings allow withdrawal. Both decisions receive the same neutral localized acknowledgement; the CSS latte-heart illustration is decorative and supports reduced motion. Cookie/Privacy policies updated. Verify actual deployed cookies/network and owner approval before launch.
- Mobile section 01 photo occupies a usable viewport (100svh minus navigation allowance); desktop aspect ratio preserved. Gallery viewer uses a body portal and translucent 12px backdrop blur with opaque fallback. Verify on actual devices.

## Granular consent (Silktide-inspired)
Reference: https://silktide.com/consent-manager/docs/ . The existing first-party React manager implements category-level choice, accept all, reject optional, save selection and reopening. Necessary consent cookie is always active; language and appearance independently opt in. Analytics and marketing are explicitly not in use, not pretend switches. Version 2 replaces version 1 and requests a new choice once. Old choices do not authorize optional storage. No Silktide script, Google Tag Manager, analytics or extra dependencies installed. Re-test live browser cookie and network behavior before launch.
