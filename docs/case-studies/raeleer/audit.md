# Raeleer: code audit (step 1 of the code-to-Figma case file)

Read-only audit, 2026-12-12. Sources: Shopify OS 2.0 theme `/home/user/raeleer-shopify-theme` (unpublished draft on the client's store, 1 git commit `bfd6a4e`), origin Next.js build `/home/user/raeleer` (live https://raeleer.netlify.app, routes `/ /custom /about /contact /collections/[handle] /products/[handle]` return 200, unknown path 404). Neither repo was edited or committed.

Harness for all captures: `node serve.mjs` in `_dev/harness`, **PID 2035, port 3222, still running** (log `/tmp/claude-0/s/793146395177/scratchpad/harness.log`). Captures and DOM-walk JSON: `/tmp/claude-0/s/793146395177/scratchpad/raeleer-capture/` (103 PNG + 103 JSON). Index: `screens.md` (this folder).

Computed styles from Chromium (harness, 1440 / 1280 / 1024 / 800 / 390 wide) are the source of truth; `tokens.css` and `_reference/DESIGN.md` agreed unless noted in "Spec vs computed".

## 1. Routes and screens

Theme routes (Next route in brackets). **Main journey** = hero > custom services > inquiry form (custom-first, since Dec 4); retail is the second journey.

| # | Route (theme) | Template / sections in order | Journey |
|---|---|---|---|
| 1 | `/` [`/`] | index: hero-stage, custom-services (#custom), steps (5, pinned), work-gallery, signature-pieces (pinned row), collection-panels, facts-band (story), featured-row, press-strip, cta-band | **MAIN** |
| 2 | `/pages/custom-jewelry` (harness `/pages/custom`) [`/custom`] | page.custom: page-header, split-feature x2, steps, work-gallery, inquiry-form (#inquiry), cta-band | **MAIN (goal screen)** |
| 3 | `/pages/custom-engagement-rings` | page.custom-engagement-rings: page-header (stage), split-feature, steps, work-gallery (tag engagement-rings), inquiry-form | **MAIN (ad landing)** |
| 4 | `/pages/custom-grillz` | page.custom-grillz: turntable-stage, steps, video-feature, work-gallery (tag grillz), inquiry-form | **MAIN (ad landing)** |
| 5 | `/blogs/custom-work`, `/blogs/custom-work/<post>` | blog (work card grid), article as "work page" with tag-routed inquiry pill | MAIN (past work) |
| 6 | `/collections/anime`, `/time-travelers-collection`, `/firsts-collection` [`/collections/[handle]`] | collection: main-collection (page-header stage, 24/page card grid, "Keep exploring" split), cta-band | retail |
| 7 | `/products/<handle>` x8 [`/products/[handle]`] | product: main-product (gallery + sticky details + buy sheet + buy bar), product-journey (per README 7 pieces have a journey block; in the harness it visibly renders on time-travelers-ring and firsts-ring, and page heights suggest tomoe-necklace and time-travelers-pendant too: unverified which render), product-facts, product-related, cta-band | retail |
| 8 | `/cart` | main-cart (ruled rows, qty, remove, checkout button) | retail |
| 9 | `/pages/about-us` (harness `/pages/about`) [`/about`] | page.about: page-header stage, prose, split-feature, facts-band, press-strip, cta-band | support |
| 10 | `/pages/contact` [`/contact`] | page.contact: page-header, form-link with Shopify contact form, social-list | support |
| 11 | any unknown URL [not-found] | 404: main-404 | support |
| 12 | theme-only: `/collections`, `/search`, `/blogs/<journal>`+article, generic `/pages/<h>`, `/password`, gift card, `/policies/*` | utility templates (no Next counterpart) | utility |

Counts: 11 primary routes + 1 utility group (7 templates); 8 product pages, 3 collections. Footer group (footer + inquiry-prompt) and header group are on every page (password and gift card use other layouts). DESIGN.md "accordion" for product details is **not built** in the theme (details use the facts-band instead).

Navigation: Collections (disclosure panel, 3 collections) / Custom Orders / About / Contact + header pill "Start a custom piece" (hidden on the three inquiry pages) + `[ Cart n ]` once the cart has items. Phone: burger opens a full-screen stage menu. Footer: 4 columns (brand, Collections, Studio, Follow), shop policy links.

## 2. Tokens (computed)

### Colour (sRGB hex, `assets/tokens.css`; theme settings can override at runtime via `snippets/theme-colors`)
| Token | Hex | Use |
|---|---|---|
| bg | #FFFFFF | page |
| surface | #F7F7F5 | panels, form-link, image wells |
| ink | #000000 | text, 1px rules |
| ink-muted | #666666 | prices, labels, captions |
| line | #000000 | rules (always 1px) |
| line-soft | #00000014 (rgba 0,0,0,.08) | pill hairline on stage |
| accent | #A3111E | white-page nav, accent pill, focus ring, errors, link hover |
| accent-ink | #FFFFFF | on accent |
| stage | #000000 (turntable stage uses #010101 to match frame black) | dark sections |
| stage-ink | #FFFFFF | on stage |
| stage-muted | #A6A6A6 | secondary on stage, footer links |
| knob | #2E2E2E | plus circle (on white pills the knob renders #FFFFFF with a black cross on stage pills; accent pill knob white) |
| scrim | linear-gradient(to top, #00000099 0%, #00000000 55%) | text over film/photos |
| scrim-flat | #00000073 (hover #0000008C) | collection panels |
| track | #00000033 | drag-row track |
Observed computed backgrounds across all 103 captures: #FFFFFF, #F7F7F5, #000000, #2E2E2E, #A3111E, #010101, plus alpha scrims #00000033/#00000040/#00000066/#00000073, header surface #FFFFFFEB (rgba .92 + blur 12px). Observed text colours: #000000, #FFFFFF, #A6A6A6, #666666, #A3111E (nothing else).

### Fonts (exact)
- **Instrument Serif**, weight **400** normal and **400 italic** (self-hosted woff2, registered in CSS as family alias `"display"`; italic used by the About pull-quote and 6 nodes total). Fallback Georgia.
- **Inter Tight**, variable wght 100-900 normal and italic woff2 (alias `"ui"`); weights actually used: **400** (8,248 text nodes) and **500** (2,379). No 300/600/700 in rendered text (the 21 "700" nodes are visually hidden `sr-only` h2). Italic UI unused.
- No other family. Both OFL 1.1. For Figma: map `display` > Instrument Serif Regular/Italic, `ui` > Inter Tight Regular/Medium. Body: antialiased, 18px/1.35, letter-spacing -0.2px, #000 on #FFF.

### Type scale (computed at 1440 desktop >=1200 / tablet 769-1199 / phone <=768)
| Step | Desktop | Tablet | Phone | Line height | Tracking | Weight/family |
|---|---|---|---|---|---|---|
| Display (hero, CTA title, menu links) | 72px (clamp 36-72, 6vw), uppercase | 48 | 38 | 1.05 / 1.1 | -1px | 400 serif |
| H1 | 70px (clamp 46-70, 5.5vw) | 44 | 34 | 0.95 / 1.05 / 1.1 | -1.5 / -1 / -0.5px | 400 serif |
| H2 | 42px (clamp 32-42, 4vw) | 30 | 26 | 1.15 / 1.2 | -0.2px (computed; spec said 0) | 400 serif |
| H3 / card title | 18 | 16 | 16 | 1.3 | -0.2px | 400 ui |
| Lead | 24 | 18 | 17 | 1.1 / 1.35 / 1.4 | -0.2px | 400 ui |
| Body | 18 | 16 | 16 | 1.35 (prose 1.5) | -0.2px | 400 ui |
| Small | 13 | 12 | 12 | 1.4 | 0 / -0.2px | 400 ui |
| Label (nav, bracket) | 15 | 15 | 14 | 18px | -0.2px upper | 500 ui |
| Button | 13 | 13 | 13 | 13px | -0.1px upper | 500 ui (outline: 400, +1.3px) |
| Eyebrow | 11 | 11 | 11 | 1.4 | +1.65px (0.15em) upper | 400 ui, #666 (white on stage) |
| Price | 16 | 14 | 14 | 1.3 | 0 | 500 ui |
| Category (panel titles, vertical) | 72 (clamp 48-72) | ~61 | 48 | 1 | -1px | 400 serif |
| Wordmark | 28px, +2.24px (0.08em), uppercase | | | 28px | | 400 serif |
Most frequent computed combos: serif 70/66.5/-1.5; ui 13/17.55/-0.2; ui 24/28.8; ui 18/23.4; serif 34/37.4/-0.5; ui 13 500 upper -0.1; eyebrow 11/15.4/1.65.

### Spacing, layout
Scale 4, 8, 12, 16, 24, 32, 48, 80, 96, 160. Gutter 48 (>=1200) / 32 (769-1199) / 16 (phone). Header inset 32 / 24 / 16. Section Y 96 / 80 / 48. **No centred container**: full-bleed, text blocks cap their own width (prose and lead 640px, hero 700px). Design width for Figma frames: **1440** desktop, **390** phone (tablet 1024 optional). Grids: split `50% 50%` with 1px rules; card grid 3 / 2 / drag-row; footer `1.2fr 1fr 1.5fr` gap 48 (computed: 4 equal columns on desktop, five dashed verticals at 4.44/27.26/50/72.74/95.56%).
Computed spot values: page-header top clearance 160px; service row 240px tall, padding 48; header pill 30px high; hero pill 38px; checkout pill 50px; inputs min-height 44px.

### Radii, borders, shadows, z-index
Radii in use: **0** (everything), **100px** pills/chips/qty/outline buttons, **50%** knob and circles, 1px on knob cross bars. **Shadows: none anywhere** (only a 1px accent underline via box-shadow on focused inputs and errors). Borders always 1px: #000 rules, #00000014 pill hairline on stage, #A3111E (accent pill, error/focus), #FFFFFF3D (dashed footer rules, 5px/4px, white 24%). Z: footer 1, content 10, reveal 50, header 100, buy-sheet scrim 150 / sheet 160, menu 200, skip 300; inquiry prompt and buy bar sit at reveal+1.

### Breakpoints
`768/769` phone-tablet, `1199/1200` tablet-desktop (primary), also 640, 1024 (turntable, journey), 1280 + aspect 3/2 (hero film mask), `min-aspect-ratio 1/1` (portrait film), `(hover: hover)`, `prefers-reduced-motion`, print.

### Motion tokens
ease-out `cubic-bezier(.25,.46,.45,.94)`, expo `(.16,1,.3,1)`, standard `(.4,0,.2,1)`; durations .2 / .3 / .5 / .8 / 1.1s; reveal stagger .15s items, .08 per line; Lenis lerp .1 + GSAP ScrollTrigger; video lerp .08. Hover: pills fill black .25s, press `scale(.97)`, links opacity .7 .2s, card image 1.05 .5s, footer link slides 5px.

### Spec vs computed (differences worth knowing)
- Form fields are **underline-only** (1px bottom border, transparent, 10px 0 padding, label above in 13px #666), not the capsule fields DESIGN.md describes; focus = accent underline + box-shadow 0 1px 0 accent.
- Header pill on the stage (home top) is white with black text although the class is `pill--accent`; compact 30px, padding 3 3 3 14, knob 22px.
- Logo: **typeset wordmark only** (`shop.name` in Instrument Serif); no logo file ships. Optional logo setting empty.
- Hero button label "Explore custom work", not "Start a custom order". Inquiry CTA label "Start a custom piece".

## 3. Components (props / variants / states)

Computed states recorded in `cap/comps.json` (base, hover, focus-visible, active). All focus rings 2px, offset 3px (accent on white, white on stage; service rows/cards use inset ring).
| Component (snippet/section) | Props / settings | Variants | States |
|---|---|---|---|
| Pill (`pill`, `custom-order-pill`) | label, href, variant, external, aria_label, as_span, class | white/stage (bg #FFF, hairline), accent (#A3111E), compact header, 50px checkout, 44px chip-like (gallery play) | hover bg #000 label #FFF knob inverts; active scale .97; focus ring; knob 28px circle, bars 10x1.5 radius 1 |
| Outline button | label, link | white-page (black 1px) / on-stage (white) | hover fill ink/white .3s; active .97; 12px 24px, 13px/400/+1.3px |
| Bracket link | text | `[ Cart n ]`, `[ Remove ]`, `[ Close ]` | accent on white, white on stage; hover .7; active .5 |
| Wordmark / logo | settings.logo | typeset | hover .7 |
| Header (`header`) | cart count, header_cta, label | page (accent text) / stage (white text) / scrolled (white .92 + blur + 1px rule) / hidden (yPercent -150) | collections panel disclosure, active page underline |
| Collections panel | collections_menu | 3 cols (thumb 3:4, name, count) | open/closed, Esc |
| Phone menu | nav-data | 38px serif links, cart row, white pill, socials | popover, focus trap, burger to X |
| Footer | tagline, policies, socials | on-stage, fixed reveal or in-flow `is-static` | entrance (rules draw, wipe, canvas engraving stamp-in 2.6s), link hover slide |
| Inquiry prompt (`inquiry-prompt`) | prompt_heading/line, delay | card bottom-right (desktop), bottom sheet (phone) | hidden, shown, aside; 3 route rows; close |
| Page header (`page-header`) | variant white/stage, title, eyebrow, lead, image, contained, up to 3 link blocks | white, stage, contained 4:5, no-photo stage | char entrance, media scale-settle |
| Hero stage | headline, captions x6, film_fit, frames/stills | video scrub (desktop), canvas frames (phone), stills, reduced | progress 0-1, title exit at p>=.8 |
| Custom services | blocks: icon, title, text, target, image | ruled rows | hover/focus invert to black, knob turns red, optional photo frame >=1200 |
| Steps | up to 6 blocks, icon marker / number / none, pinned | pinned (>=1200), stacked | active step (accent icon), progress rule |
| Work gallery / work card | blog, tag, limit | 3-col grid, count-2 | hover image 1.05 + underline |
| Product card | product, line, show_label, hover_swap, morph | carousel cell, grid cell, drag-row cell, placeholder ("Photo coming soon") | hover/focus/active |
| Drag row | items, layout row/grid/stack, hint | row with 2px progress | drag, wheel-to-horizontal, arrows |
| Signature pieces | 5 piece blocks | pinned horizontal track + centre reveal | scrubbed |
| Collection panels | 3 blocks | vertical title panels | hover image 1.05, scrim .45 > .55 |
| Facts band, press strip, CTA band, split feature, prose, social list, form-link | see section schemas | reverse, stage, no-photo | stomp numerals, marquee 40s (pause hover), fade-slide |
| Inquiry form | question blocks (text/long/choice/date), project_type, booking url | custom + landing pages | default, focus, error (accent line), success, honeypot + 3s hold |
| Contact form (Shopify) | name/email/message | | same states |
| Buy sheet + buy bar | variants as radio chips (`.chip`), price, "Shop the piece / Choose your version" | sheet (phone overlay / desktop left panel), bar (full-width phone, floating desktop with thumb) | open/closed, chip selected (ink fill), sold-out chip, error line, bar hidden/shown |
| Product journey | piece block: cutout, worn, bare + 3 more models | 4 steps | scrubbed 400vh (320 phone), reduced/no-JS one calm screen |
| Turntable stage | frames x120 | | scrub p, still fallback |
| Cart | qty +/- (44px circle buttons), remove, checkout | empty / with items | |
| Icons | `snippets/icon` | arrow-ne, plus, minus, close, chevrons, play, pause + 9 markers | |

## 4. Interactive and scroll states (captured)
Hero scroll scrub (p .3/.6/.9 desktop, .5 phone; top state = home-desktop), service row hover, pinned steps (3 positions + phone), pinned pieces row, inquiry prompt (desktop + phone sheet), nav Collections panel (home stage header, About white header), phone menu, header after scroll-up, buy sheet (first variant, second variant chosen, sold-out), sticky buy bar (desktop + phone), journey steps 1-4 desktop and 2, 4 phone, inquiry form default/error/success, contact error, grillz turntable mid, footer settled, home with prefers-reduced-motion. Not separately captured: drag-row mid-drag, 14-day prompt memory, cart quantity change, view-transition morph. Behaviour notes: header hides after 80px scroll down and returns scrolled-white on scroll up; prompt appears once per visit after delay or 50% scroll, never over menu/panel/sheet/bar/cookie banner; bar yields to journey, sheet, menu, footer, prompt.

## 5. Assets
- Logo: none (typeset wordmark). App icon `assets/favicon.svg` (white Instrument Serif "R" on #000, viewBox 1000, path d="M450 -9Q363 -9 339 105L316 216 ... " in file) and `apple-icon.png`; origin also has `app/icon.svg`. Client logo file still outstanding.
- Icons (24 viewBox, 1.25 stroke, round, no fill; full source `snippets/icon.liquid`): inquiry `rect x3 y5.5 w18 h13 rx1.5 + path M3.6 7.2 12 13.4l8.4-6.2`; consultation two speech bubbles; design pencil + wavy line; handmade hammer `M6.5 3.5h8.75l2.25 1.25...`; delivery gift box; ring `circle cx12 cy15.25 r5.5` + gem; fine-jewelry necklace; grillz teeth arc; sparkle `M11 5c.6 4.6 2.4 6.4 7 7...`. Utility 10-12px icons: arrow-ne `M2 8 8 2M3.5 2H8v4.5`, plus `M5 0v10M0 5h10`, minus, close `m1 1 10 10M11 1 1 11`, chevrons, play `M0 0v12l10-6z`, pause.
- Imagery: product photography and film from the Shopify CDN (`cdn.shopify.com/s/files/1/0778/7436/4720/...`) per `_reference/content/products.json` (8 pieces, 3-10 photos each, Tomoe film); About/Custom photos RAELEER-340/-276/-210 from the store Files; hero film `assets/hero-film.mp4` (38s, 720x1280, 3.5MB), 160 phone frames `hero-f-001..160.webp`, `hero-still-1..4.jpg`; grillz 120 turntable frames + `grillz-set-loop.mp4`; journey worn/bare/cutout PNGs (Higgsfield and ChatGPT generated, uploaded to store Files 2026-12-06/07). Footer engraving is code-generated (`footer-art.js`, Tomoe strand). Press shows type only (Essence, Glamour, ELLE).
- Ownership/licence of media still needs the client's OK (brief); `.heic` Tomoe Pendant photos fall back to a placeholder frame.

## 6. Boundaries (mock, unverified, not built)
**Mock in the harness captures (flag these in Figma):** work gallery and `/blogs/custom-work` (5 "Harness ..." posts, colour-bar test patterns, `?__mock` tags); journal blog/articles; generic page and policy text; product Journey art (fixtures); gift card code/value; cart totals; form error/success text (`?__mock=form_error|form_ok`); sold-out state (`?__mock=soldout`); the inquiry prompt copy comes from settings defaults.
**Unverified in the real store (per progress.md):** form redirect and success message after a real submission; gallery with real posts; template assignment for landing pages (only possible once published; fallback redirect `?view=`); throttled phone; theme editor notes; owner confirmation of product claims, press mentions, process steps, stone options (moissanite left out); Shopify spam protection setting.
**Not built / not wired:** checkout (button posts to Shopify; harness does nothing), form email delivery (Shopify contact form to store email; no file upload), booking link (empty setting), the teeth-photo browser app (stretch goal, needs an app), accordion for product details, customer accounts, customer-facing newsletter. The store pages custom-jewelry and custom-engagement-rings are owner-owned and hidden until the owner makes them visible, so inquiry buttons 404 in the live preview until then. Theme is not published; live theme is "raeleer.com Prod v1.5".
**Origin vs theme:** Next build has no cart (buy_url to the old store), no inquiry form (Google Form), 3 primary pages; the Website 2.0 custom-first additions exist only in the theme.

## 7. Decision log (from `.motionsites/progress.md`, `brief.md`, `_dev/NOTES.md`)
| Date | Who | Ask / event | Result |
|---|---|---|---|
| 2026-11-28 | Reggie | Convert the Next.js file to a Shopify theme, "exactly the same", upload via raeleer store | Brief written; upload target unresolved (login only had Glam House store) |
| 2026-11-29 | planner | Theme built in 3 tasks (shell + home; collection/product/cart; pages, 404, utility) | Parity with Next ~0.1% mean pixel diff; not verified in a store |
| 2026-11-29 | Reggie | "Just close it" (accidental store "My Store 3") | Closed, nothing charged; role on Raeleer store requested from owner |
| 2026-11-29 | Reggie | Meet Shopify requirements after a scam email | Email identified as phishing; independent security review: 365 outputs escaped, safe-url, no-JS fallbacks; hostile-input 0 executions |
| 2026-11-29 | | GitHub repo created (ralleyne89/raeleer-shopify-theme) | |
| 2026-12-02 | Reggie | Connect GitHub to the store, do not publish until client approves | Draft theme "raeleer-shopify-theme/main" synced, unpublished |
| 2026-12-04 | Reggie + owner's Notion "Website 2.0 Requirements" | Custom-first site, new hero film, landing pages, inquiry popups, past-work gallery; "make all these changes" | v2: hero film (trimmed 1-39s, 3.5MB), custom-first home order, service index, 5-step journey, inquiry prompt, header pill, two landing templates, work blog, Shopify contact form; teeth-photo app not built |
| 2026-12-04 | planner | First look in real store | Fixed header validation bug and lost word spaces; custom pages 404 |
| 2026-12-04 | Reggie | "go ahead and create those pages" | Blocked by staff permissions; fallback `?view=` redirect added |
| 2026-12-06 | owner | Pages access granted | Created only Custom Grillz; theme now links custom-jewelry and about-us; owner pages still hidden |
| 2026-12-06 | | Ring Journey on 7 products, sticky bar, icon markers; independent review no blockers | |
| 2026-12-06 night | | 4 journey models per piece, honeypot + 3s hold on forms | Owner to confirm Shopify spam protection |
| (later) | | Grillz turntable stage + video feature; check suites all green; commit bfd6a4e "Inquiry form note: messages go to the Sender email" | |
Open with owner: make hidden pages visible, create work blog posts, URL redirects for ad URLs, confirm claims/press, optional booking link.
