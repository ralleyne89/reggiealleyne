# Raeleer capture index

Source: Shopify theme harness at http://localhost:3222 (liquidjs mock store; real catalogue and cdn.shopify.com photos). Desktop = 1440x900 viewport (DESIGN.md: full-bleed layout, no max-width container, desktop breakpoint >=1200). Phone = 390x844. deviceScaleFactor 1. Each PNG has a same-named `.json` DOM walk (tag, text, bbox in page px, computed type, colours as sRGB hex, border, radius, padding, gap, display/flex/grid, shadow, img/svg src).

Full-page captures: scrolled through first (lazy images, reveals), footer entrance allowed to finish, non-scrub ScrollTrigger tweens forced to end state, footer put in flow, then returned to scroll top so scroll-scrubbed/pinned stages show their top state. Pinned sections (hero 4500px, steps, pieces row, journey) therefore show tall empty or dimmed spans: that is the pin spacer, not a bug. Inquiry prompt suppressed (localStorage dismissed) in full-page shots.

Mock-image rule: the harness serves `/__media/frames/*` as ffmpeg test-pattern frames (regenerated outside the repo, same as make-test-media.sh). Any colour-bar image is mock. Product Journey hand/ring art is a harness fixture (`_dev/harness/fixtures/journey`), not the store photography.

| File | Route | Width | Page height | Shows | Mock / unverified content |
|---|---|---|---|---|---|
| 404-390.png | /nope | 390 | 1628 | 404 full page | Real copy; status 404. |
| 404-desktop.png | /nope | 1440 | 1800 | 404 full page | Real copy; status 404. |
| about-390.png | /pages/about | 390 | 4537 | about full page |  |
| about-desktop.png | /pages/about | 1440 | 5398 | about full page |  |
| article-custom-work-390.png | /blogs/custom-work/harness-ring-one | 390 | 2424 | article custom work full page | MOCK: whole page (harness post, lorem-style body, test-pattern photos). |
| article-custom-work-desktop.png | /blogs/custom-work/harness-ring-one | 1440 | 3127 | article custom work full page | MOCK: whole page (harness post, lorem-style body, test-pattern photos). |
| article-journal-390.png | /blogs/journal/harness-article-one | 390 | 1983 | article journal full page | MOCK: whole page (journal fixture). |
| article-journal-desktop.png | /blogs/journal/harness-article-one | 1440 | 2427 | article journal full page | MOCK: whole page (journal fixture). |
| blog-custom-work-390.png | /blogs/custom-work | 390 | 1700 | blog custom work full page | MOCK: whole page (5 harness posts, test-pattern photos, titles, tags). |
| blog-custom-work-desktop.png | /blogs/custom-work | 1440 | 2799 | blog custom work full page | MOCK: whole page (5 harness posts, test-pattern photos, titles, tags). |
| blog-journal-390.png | /blogs/journal | 390 | 1913 | blog journal full page | MOCK: whole page (journal fixture posts). |
| blog-journal-desktop.png | /blogs/journal | 1440 | 2061 | blog journal full page | MOCK: whole page (journal fixture posts). |
| cart-390.png | /cart (1x Tomoe Necklace seeded) | 390 | 1628 | cart full page | Seeded cart via POST /__cart/seed; totals computed by harness mock, checkout not wired. |
| cart-desktop.png | /cart (1x Tomoe Necklace seeded) | 1440 | 1800 | cart full page | Seeded cart via POST /__cart/seed; totals computed by harness mock, checkout not wired. |
| cart-empty-390.png | /cart (empty) | 390 | 1628 | cart empty full page | Harness cart state. |
| cart-empty-desktop.png | /cart (empty) | 1440 | 1800 | cart empty full page | Harness cart state. |
| collection-anime-390.png | /collections/anime | 390 | 3761 | collection anime full page | Real catalogue; collection copy from theme blocks. |
| collection-anime-desktop.png | /collections/anime | 1440 | 4398 | collection anime full page | Real catalogue; collection copy from theme blocks. |
| collection-firsts-collection-390.png | /collections/firsts-collection | 390 | 3761 | collection firsts collection full page | Real catalogue; collection copy from theme blocks. |
| collection-firsts-collection-desktop.png | /collections/firsts-collection | 1440 | 4313 | collection firsts collection full page | Real catalogue; collection copy from theme blocks. |
| collection-time-travelers-collection-390.png | /collections/time-travelers-collection | 390 | 3780 | collection time travelers collection full page | Real catalogue; collection copy from theme blocks. |
| collection-time-travelers-collection-desktop.png | /collections/time-travelers-collection | 1440 | 4313 | collection time travelers collection full page | Real catalogue; collection copy from theme blocks. |
| collections-index-390.png | /collections | 390 | 2563 | collections index full page |  |
| collections-index-desktop.png | /collections | 1440 | 1909 | collections index full page |  |
| contact-390.png | /pages/contact | 390 | 2565 | contact full page |  |
| contact-desktop.png | /pages/contact | 1440 | 2821 | contact full page |  |
| custom-390.png | /pages/custom | 390 | 6819 | custom full page | MOCK: Past-work gallery (test-pattern images, harness titles). Form copy is real; submit goes nowhere. |
| custom-desktop.png | /pages/custom | 1440 | 10727 | custom full page | MOCK: Past-work gallery (test-pattern images, harness titles). Form copy is real; submit goes nowhere. |
| gift-card-390.png | /gift_cards/harness | 390 | 844 | gift card full page | MOCK: gift card code/value fixture; Apple Wallet badge 404s in harness. |
| gift-card-desktop.png | /gift_cards/harness | 1440 | 900 | gift card full page | MOCK: gift card code/value fixture; Apple Wallet badge 404s in harness. |
| home-390.png | / | 390 | 15064 | home full page | MOCK: Past-work gallery (5 harness posts, ffmpeg test-pattern images, titles "Harness ring one" etc.). Journey/steps text is real copy. Hero film and product photos real. |
| home-desktop.png | / | 1440 | 19992 | home full page | MOCK: Past-work gallery (5 harness posts, ffmpeg test-pattern images, titles "Harness ring one" etc.). Journey/steps text is real copy. Hero film and product photos real. |
| landing-engagement-390.png | /pages/custom-engagement-rings | 390 | 5170 | landing engagement full page | MOCK: Past-work gallery filtered by tag (test-pattern images). |
| landing-engagement-desktop.png | /pages/custom-engagement-rings | 1440 | 8129 | landing engagement full page | MOCK: Past-work gallery filtered by tag (test-pattern images). |
| landing-grillz-390.png | /pages/custom-grillz | 390 | 7051 | landing grillz full page | MOCK: Past-work gallery (test-pattern images). Turntable frames and set film are real theme assets. |
| landing-grillz-desktop.png | /pages/custom-grillz | 1440 | 10552 | landing grillz full page | MOCK: Past-work gallery (test-pattern images). Turntable frames and set film are real theme assets. |
| page-generic-390.png | /pages/harness-page | 390 | 1628 | page generic full page | MOCK: harness-page fixture body copy. |
| page-generic-desktop.png | /pages/harness-page | 1440 | 1900 | page generic full page | MOCK: harness-page fixture body copy. |
| password-390.png | /password | 390 | 844 | password full page | Mock password message. |
| password-desktop.png | /password | 1440 | 900 | password full page | Mock password message. |
| policy-privacy-390.png | /policies/privacy-policy | 390 | 1628 | policy privacy full page | MOCK: policy text is a harness stand-in. |
| policy-privacy-desktop.png | /policies/privacy-policy | 1440 | 1800 | policy privacy full page | MOCK: policy text is a harness stand-in. |
| product-first-s-necklace-in-sterling-silver-390.png | /products/first-s-necklace-in-sterling-silver?journey_model=0 | 390 | 4199 | product first s necklace in sterling silver full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| product-first-s-necklace-in-sterling-silver-desktop.png | /products/first-s-necklace-in-sterling-silver?journey_model=0 | 1440 | 8974 | product first s necklace in sterling silver full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| product-firsts-earrings-in-sterling-silver-390.png | /products/firsts-earrings-in-sterling-silver?journey_model=0 | 390 | 4178 | product firsts earrings in sterling silver full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| product-firsts-earrings-in-sterling-silver-desktop.png | /products/firsts-earrings-in-sterling-silver?journey_model=0 | 1440 | 9965 | product firsts earrings in sterling silver full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| product-firsts-ring-390.png | /products/firsts-ring?journey_model=0 | 390 | 6965 | product firsts ring full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| product-firsts-ring-desktop.png | /products/firsts-ring?journey_model=0 | 1440 | 17529 | product firsts ring full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| product-time-travelers-pendant-390.png | /products/time-travelers-pendant?journey_model=0 | 390 | 4230 | product time travelers pendant full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| product-time-travelers-pendant-desktop.png | /products/time-travelers-pendant?journey_model=0 | 1440 | 12961 | product time travelers pendant full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| product-time-travelers-pendant-luxury-phone-case-390.png | /products/time-travelers-pendant-luxury-phone-case?journey_model=0 | 390 | 4268 | product time travelers pendant luxury phone case full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| product-time-travelers-pendant-luxury-phone-case-desktop.png | /products/time-travelers-pendant-luxury-phone-case?journey_model=0 | 1440 | 6992 | product time travelers pendant luxury phone case full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| product-time-travelers-ring-390.png | /products/time-travelers-ring?journey_model=0 | 390 | 6931 | product time travelers ring full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| product-time-travelers-ring-desktop.png | /products/time-travelers-ring?journey_model=0 | 1440 | 12597 | product time travelers ring full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| product-tomoe-necklace-390.png | /products/tomoe-necklace?journey_model=0 | 390 | 4263 | product tomoe necklace full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| product-tomoe-necklace-desktop.png | /products/tomoe-necklace?journey_model=0 | 1440 | 13952 | product tomoe necklace full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| product-tomoe-pendant-390.png | /products/tomoe-pendant?journey_model=0 | 390 | 4243 | product tomoe pendant full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| product-tomoe-pendant-desktop.png | /products/tomoe-pendant?journey_model=0 | 1440 | 7015 | product tomoe pendant full page | Product data/photos real (_reference/content). Ring Journey (where present) uses harness fixture art (mock); journey_model=0 forced.  |
| search-390.png | /search?q=ring | 390 | 2121 | search full page | Results from mock catalogue (real product data); blog/page rows mock. |
| search-desktop.png | /search?q=ring | 1440 | 2727 | search full page | Results from mock catalogue (real product data); blog/page rows mock. |
| state-buy-bar-390.png | /products/tomoe-pendant?journey_model=0 | 390 | 844 | sticky buy bar shown=true | Add to cart is harness mock cart; sold-out via ?__mock=soldout |
| state-buy-bar-desktop.png | /products/tomoe-pendant?journey_model=0 | 1440 | 900 | sticky buy bar shown=true (tomoe-pendant, past product section) | Add to cart is harness mock cart; sold-out via ?__mock=soldout |
| state-buy-sheet-open-390.png | /products/tomoe-necklace?journey_model=0 | 390 | 844 | buy sheet open (first variant) | Add to cart is harness mock cart; sold-out via ?__mock=soldout |
| state-buy-sheet-open-desktop.png | /products/tomoe-necklace?journey_model=0 | 1440 | 900 | buy sheet open (first variant) | Add to cart is harness mock cart; sold-out via ?__mock=soldout |
| state-buy-sheet-soldout-390.png | /products/tomoe-necklace?journey_model=0&__mock=soldout | 390 | 844 | sold-out variant state | Add to cart is harness mock cart; sold-out via ?__mock=soldout |
| state-buy-sheet-soldout-desktop.png | /products/tomoe-necklace?journey_model=0&__mock=soldout | 1440 | 900 | sold-out variant state | Add to cart is harness mock cart; sold-out via ?__mock=soldout |
| state-buy-sheet-variant-390.png | /products/tomoe-necklace?journey_model=0&variant=101 | 390 | 844 | second variant chosen (2 chips) | Add to cart is harness mock cart; sold-out via ?__mock=soldout |
| state-buy-sheet-variant-desktop.png | /products/tomoe-necklace?journey_model=0&variant=101 | 1440 | 900 | second variant chosen (2 chips) | Add to cart is harness mock cart; sold-out via ?__mock=soldout |
| state-footer-390.png | /pages/contact | 390 | 844 | footer reveal settled |  |
| state-footer-desktop.png | /pages/contact | 1440 | 900 | footer reveal settled |  |
| state-form-default-custom-390.png | /pages/custom | 390 | 844 | inquiry form default | Error/success text comes from harness mock flag, not a real Shopify submission |
| state-form-default-custom-desktop.png | /pages/custom | 1440 | 900 | inquiry form default | Error/success text comes from harness mock flag, not a real Shopify submission |
| state-form-error-contact-390.png | /pages/contact?__mock=form_error | 390 | 844 | contact form error | Error/success text comes from harness mock flag, not a real Shopify submission |
| state-form-error-contact-desktop.png | /pages/contact?__mock=form_error | 1440 | 900 | contact form error | Error/success text comes from harness mock flag, not a real Shopify submission |
| state-form-error-custom-390.png | /pages/custom?__mock=form_error | 390 | 844 | inquiry form error state (mock flag form_error) | Error/success text comes from harness mock flag, not a real Shopify submission |
| state-form-error-custom-desktop.png | /pages/custom?__mock=form_error | 1440 | 900 | inquiry form error state (mock flag form_error) | Error/success text comes from harness mock flag, not a real Shopify submission |
| state-form-success-custom-390.png | /pages/custom?__mock=form_ok | 390 | 844 | inquiry form success state (mock flag form_ok) | Error/success text comes from harness mock flag, not a real Shopify submission |
| state-form-success-custom-desktop.png | /pages/custom?__mock=form_ok | 1440 | 900 | inquiry form success state (mock flag form_ok) | Error/success text comes from harness mock flag, not a real Shopify submission |
| state-header-scrolled-up-desktop.png | /pages/about | 1440 | 900 | header after scrolling up on white page |  |
| state-hero-scrub-30-desktop.png | / | 1440 | 900 | hero progress 0.3, section 4500px |  |
| state-hero-scrub-50-390.png | / | 390 | 844 | hero progress 0.5, section 3376px |  |
| state-hero-scrub-60-desktop.png | / | 1440 | 900 | hero progress 0.6, section 4500px |  |
| state-hero-scrub-90-desktop.png | / | 1440 | 900 | hero progress 0.9, section 4500px |  |
| state-home-reduced-motion-desktop.png | / | 1440 | 11025 | prefers-reduced-motion: reduce, full page | MOCK: past-work gallery test patterns |
| state-inquiry-prompt-390.png | / | 390 | 844 | prompt visible=true |  |
| state-inquiry-prompt-desktop.png | / | 1440 | 900 | prompt visible=true |  |
| state-journey-32-desktop.png | /products/firsts-ring?journey_model=0 | 1440 | 900 | journey progress 0.32, data-step=2 | Journey art = harness fixture (mock) |
| state-journey-35-390.png | /products/firsts-ring?journey_model=0 | 390 | 844 | journey progress 0.35, data-step=2 | Journey art = harness fixture (mock) |
| state-journey-60-desktop.png | /products/firsts-ring?journey_model=0 | 1440 | 900 | journey progress 0.6, data-step=3 | Journey art = harness fixture (mock) |
| state-journey-8-desktop.png | /products/firsts-ring?journey_model=0 | 1440 | 900 | journey progress 0.08, data-step=1 | Journey art = harness fixture (mock) |
| state-journey-92-390.png | /products/firsts-ring?journey_model=0 | 390 | 844 | journey progress 0.92, data-step=4 | Journey art = harness fixture (mock) |
| state-journey-92-desktop.png | /products/firsts-ring?journey_model=0 | 1440 | 900 | journey progress 0.92, data-step=4 | Journey art = harness fixture (mock) |
| state-nav-panel-open-about-desktop.png | /pages/about | 1440 | 900 | Collections panel over white page header |  |
| state-nav-panel-open-desktop.png | / | 1440 | 900 | Collections panel open |  |
| state-phone-menu-open-390.png | / | 390 | 844 | phone menu open |  |
| state-pieces-scroll-mid-desktop.png | / | 1440 | 900 | pinned pieces row mid-travel |  |
| state-service-row-hover-desktop.png | / | 1440 | 900 | first service row hovered |  |
| state-steps-pinned-a-390.png | / | 390 | 844 | steps scroll +0.5vh, active: none |  |
| state-steps-pinned-a-desktop.png | / | 1440 | 900 | steps scroll +0.5vh, active: none |  |
| state-steps-pinned-b-desktop.png | / | 1440 | 900 | steps scroll +2.2vh, active: none |  |
| state-steps-pinned-c-desktop.png | / | 1440 | 900 | steps scroll +3.6vh, active: none |  |
| state-turntable-mid-390.png | /pages/custom-grillz | 390 | 844 | grillz turntable 50% |  |
| state-turntable-mid-desktop.png | /pages/custom-grillz | 1440 | 900 | grillz turntable 50% |  |
