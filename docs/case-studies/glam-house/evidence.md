# Glam House of Forte: evidence by checklist phase

Source: Figma file `OJzNp88BGf1mINrAs3tkll` ("Glam House of Forte"), dated 29 NOV 2026, updated 08 DEC 2026. Read through the Figma MCP on 11 DEC 2026. Every line below names the page and frame (node id) it came from. Nothing here is from interviews, tests or analytics, because the file says none were run.

## Project overview

| Fact | Source |
| --- | --- |
| Glam House of Forte is a hair business in Redondo Beach, CA, run by Danea Forte, a licensed cosmetologist. | 01A Research brief (3:15) |
| Offer: services by appointment, a Shopify store (Raw Indian hair, custom wigs called units, accessories) and memberships. | 01A (3:15) |
| Product question: "How does one site let a returning client book, buy and join?" One site instead of a separate booking site, a product store and an Instagram link. | 01A (3:15) |
| Built as a custom Shopify Online Store 2.0 theme in Liquid, CSS and vanilla JS. | 01A (3:19) |
| Uploaded as an UNPUBLISHED theme (id 174843101343). Her live site still runs the old theme. | 01A (3:19); 08A Start here (41:327) |
| Booking and memberships run in embedded Acuity Scheduling. Products and checkout stay in Shopify. | 01A (3:19) |
| Membership enrollment planned to open 10 DEC 2026 at 10:00 AM Pacific; join buttons switch on by date only once her Acuity plan links are added. | 01A (3:19); 01C A01 (4:16) |
| Scope documented: 10 routes plus the booking popup (Home, Collection, Product, Custom wig builder, Bag, Book, Memberships, Member guide, Account hub, Contact). | 01B (3:53) |
| Shopify checkout, Shopify sign-in and the Acuity calendar, deposits and memberships are boundaries, not theme code. | 01B (3:53) |
| Five core tasks: find a service and price; check deposit and 48 hour rule; book or join the waitlist; build a wig or add a bundle and check out; read membership terms and join or find the member guide. | 01B (3:44) |
| Shopify theme-check passed: 91 rules, 2 file-size notices (29 NOV 2026). A code check, not a user result. Not re-run after the 08 DEC update. | 01B (3:75); 07 Review notes (34:3443) |
| File contents (read 08 DEC 2026): 13 sources, 10 findings, 13 assumptions (11 open), 2 working personas, sitemap, 6-step flow, 4 recovery paths, 11 wireframes, 121 variables, 96 text styles, 48 component sets / 207 components, 19 screen frames for 11 screens, 14 state specimens, 13 slides. | Start Here, Final delivery (36:4871) |
| How the file was made: screens rebuilt from the running preview of the unpublished theme on 29 NOV 2026; Home, builder and menus rebuilt on 08 DEC 2026 after owner feedback. | Final delivery (36:4875) |

## Understanding the user

### Research method

| Fact | Source |
| --- | --- |
| Method: desk research and a product audit. Read the theme source and the running preview (S00). | 01A (3:32) |
| 13 sources: one product snapshot (S00), the relayed owner brief (S01), two studies, two adjacent products, a standard, two legal sources, two platform sources, and the owner's 02 DEC 2026 design-review feedback (S12). | 01A (3:35) |
| "No interviews, no surveys, no usability test, no analytics." | 01A (3:35) |
| Evidence vocabulary used on every claim: published evidence, product snapshot, design response (untested), open assumption. | 01A callout (3:8) |
| Competitive review: no direct competitor found; one marketplace page (Fresha, Koreatown wig installs, S04) and one retail brand (BELLAMI homepage, S05). Public pages read 29 NOV 2026. | 01F (5:62) |
| Transfer choices: borrow "guidance before choice" (a visible way to ask for help beside the builder, like BELLAMI's concierge, untested); keep her voice and photography; avoid claims the sources cannot support. | 01F (5:94, 5:98, 5:102) |

### Findings (R01 to R10), each with a design response and a limit

| ID | Finding / response | Evidence and limit | Source |
| --- | --- | --- | --- |
| R01 | Show the total before the bag. Live price and linked add-on lines in builder and bag. | 40% of US shoppers who abandoned a cart named extra costs (S02). Limit: general US shoppers, self-reported. | 01E (5:16) |
| R02 | Never put sign-in in front of booking or buying. Guests can browse, book and use the bag. | 18% named being asked to create an account (S02). Not salon-specific. | 01E (5:23) |
| R03 | Put renewal and cancel terms next to the consent. Terms above plan buttons, cancel form in the member guide. | California auto-renewal rules (S07, secondary copy); FTC rule under review (S08). Not legal advice. | 01E (5:31) |
| R04 | Show the deposit and 48 hour rule before the calendar. Policy strip above the scheduler. | UK vendor survey: 62% gave under 24 hours notice (S03). Vendor-published, UK. | 01E (5:38) |
| R05 | Say which system handles each step. Label Shopify and Acuity hand-offs. | Shopify Checkout required (S09); Acuity subscriptions need Stripe or Square (S10); Acuity can be embedded (S11). | 01E (5:46) |
| R06 | Meet the form, focus and target rules. Keep labels, focus, 24 px targets. | WCAG 2.2 (S06). No conformance audit run. | 01E (5:53) |
| R07 | Keep the home page to five sections. | Owner: "Less is more on the home page" (S12). One owner's preference. | 01E (46:98) |
| R08 | Give Bundles, Custom wigs and More their own tabs. | Owner offered this option (S12). Not tested with clients; "More" is a placeholder (A13). | 01E (46:99) |
| R09 | Show the exact colour price for the length chosen. | Owner wants "the exact price on the website" (S12). Prices from her live site, unconfirmed (A12). | 01E (46:113) |
| R10 | Use the owner's own photography, not AI imagery. | Owner: "Change AI pic/video" and "Take off big glam house of forte" (S12). | 01E (46:114) |

### Assumptions register (01C, frame 4:2)

11 open (A01 to A09, A12, A13); A10 and A11 owner-directed and untested.

- A01 first member charge date. A02 capacity per plan (five plans: Monthly Glam $160/mo, Ultimate Glam $270/mo, Essential Glam $515, Signature Glam $610, Ultimate Glam sew-in $705). A03 credit rollover (FAQ shows PLACEHOLDER). A04 no-show rule (PLACEHOLDER). A05 what "preferred member pricing" means. A06 store hours. A07 app cost saving (five store apps removed only at launch; "state no saving"). A08 membership payment processor. A09 booking in Instagram's in-app browser and online cancel. A10 home page density. A11 header labels. A12 colour prices confirmed by owner (six services, three length bands, $150 to $450, taken from her live site). A13 the label "More".
- Next research questions: what clients ask before booking; how many members she can serve a month; how often Acuity and theme prices drift apart. (4:133)

### Personas (working personas, not participants)

| Persona | Key content | Source |
| --- | --- | --- |
| The returning client | Knows the salon, arrives on her phone, often from Instagram. Wants the next open date, the deposit and 48 hour rule, and a price she can trust before adding a unit to her bag. Calendar may show no open days, only the waitlist (29 NOV 2026). Task: book, build or buy, consider a membership, without switching sites. Built from S00 and S01. Validate with five to eight returning clients on their phones (not run). | 02A (5:112) |
| The owner (Danea Forte) | Wanted one site she can run herself. Edits services, prices, add-ons, testimonials and plan links in the theme editor; copies service changes from Acuity by hand (last 10 NOV 2026); answers cancel requests the same day. Task: keep the site true to Acuity and Shopify without a developer. Built from S01 and theme settings, "not an interview". Validate in one editing session (not run). | 02B (5:138) |

### Journey / core flow

Six steps (02E, 5:386): M01 Arrive (Home: her photos, three shop tiles, best sellers) → M02 Browse (collection, product with Size and Style pills) → M03 Customize (/pages/custom-wig, 8 steps: hair, unit, texture, length, color, fit and measurements, extras, review; exact colour price; live price) → M04 Review (/cart, linked add-ons, terms checkbox for made-to-order) → M05 Check out (Shopify-hosted) → M06 Book or join (policy strip and Acuity scheduler, or terms, consent and plan buttons). Alternate routes listed in 5:422. Four recovery paths in 02 Recovery paths (5:485): option gone, checkout gated, scheduler will not load or has no days, plans not open yet.

## Starting the design

| Fact | Source |
| --- | --- |
| Sitemap: Home → Bundles, Custom wigs, More (a header tab, not a page), Memberships, Book, Account hub, Contact; Product, Bag, Member guide and Booking popup below. | 02 Visual sitemap (5:321) |
| 11 low-fidelity wireframes (W01 to W11), derived from the finished Core Screens: same words and layout, colour, type and photography removed. Lato and greys. Acuity calendar is an image placeholder. | 03A Wireframe walkthrough (39:3391) |
| So the wireframes are a retrospective grey pass of the built theme, not an early exploration. | 03A (39:3395) |
| Wireframe prototype: start point "Wireframe walkthrough", 159 click reactions on 03. | 08B Check 6 (41:376) |

## Refining the design

| Fact | Source |
| --- | --- |
| Visual system: Libre Baskerville (display), Jost (interface). Palette canvas #F7F0EA, paper #FBF8F4, ink #2E1F15, deep #241911, gold #9C7A45, taupe #B9A590, espresso #362717. Corners 0, 2 and pill; only primary buttons are pills. | 07 Design and build acceptance (34:3414) |
| Core Screens: 19 frames (15 desktop at 1440 px, 4 at 390 px) for 11 screens. 390 px exists only for Home, Product, Custom wig builder and phone menu. | 08A (41:342); 08B Check 4 (41:368) |
| Hi-fi prototype: starting points "Main journey", "Custom wig builder · colour price list", "Phone menu"; 202 click reactions on 06. Checkout, Join and Send not wired. | 08B Check 6 (41:376); 08A (41:338) |
| Owner feedback round, 02 DEC 2026 (S12): five points, five changes, all "built in preview": her own photos (no AI), no big wordmark on hero, header tabs Bundles / Custom wigs / More / Memberships with Book as the button, five-section Home, exact colour prices by length with a full price list. | Slide 13 (59:1402); 07 Acceptance, Feedback round (58:5224) |
| 14 state specimens: nav dropdown, account panel, option pill, segmented control, Soon vs join button, consent row, builder option and length tile, text field, service row, colour select, colour price list, bring-your-own-bundles select, desktop nav fit rule, phone menu sheet. | 07A State specimens (33:2596) |
| Behaviour rules: Book is a header button; tabs collapse to a menu when they do not fit; terms box gates Check out for made-to-order items; add-ons stay linked to their unit; plan buttons wait for the consent box; Esc closes overlays and returns focus; sticky bars must not cover focus; all motion honours reduced motion. | 07 Acceptance, Functional (34:3418) |
| Usability study: proposed, NOT RUN. Five to eight returning clients on their own phones plus one editing session with Danea. Prompts: "You want a silk press and a closure. Show me what you do first." / "Change the price of Signature Silk Press and add the Monthly Glam link." | 01B (3:58, 3:64); 02 Walkthrough checks (5:519) |
| Measures, no baseline: task completion; Book page to booking started; bag to checkout started; monthly app costs before and after launch; first action on the five-section Home; whether clients find the policy strip; whether Danea can change a price and add a plan link alone; whether Book loads in Instagram's in-app browser. | 01B (3:70); 09B Rationale 2 (36:4466) |

## Accessibility

| Fact | Source |
| --- | --- |
| Theme has labelled fields, focus styles, alert hints and reduced-motion rules. | 01E R06 (5:53) |
| Contrast measured on real text/background pairs on 04, not certified. Gold on paper at 11 px caps measures 3.75:1 and the sold-out price 2.07:1, both under 4.5:1. Text over photos not measured. | 07 Review notes (34:3443, 34:3459) |
| Labels stay visible above fields; Esc and focus return; sticky content must not cover focus. | 07 (34:3418) |
| No accessibility conformance audit has been run. Keyboard order and focus visibility on the live preview need runtime testing. | 07 (34:3459, 34:3422) |

## Takeaways / impact

| Fact | Source |
| --- | --- |
| Shipped: an unpublished theme on her store, a full Figma case file, a 13-slide presentation. | Final delivery (36:4871); 08A (41:327) |
| Not measured: no live traffic, no usability test, no accessibility audit, no analytics baseline, no A/B test, no cost saving. No order, booking, membership or form was submitted. | Final delivery (36:4879) |
| Counsel has not reviewed the auto-renewal and cancellation wording. Billing, charging and Acuity subscriptions are untested. | 07 Review notes (34:3459) |
| The Raw Indian straight product still uses the legacy handle /products/12-inch-curly until a rename and redirect are decided. | 07 Review notes (34:3459) |
| Review questions for the owner: which open item to settle first; colour prices and "More"; whether the 48-hour rule applies to members and a no-show uses a credit; whether join buttons wait for her processor; who keeps services in step with Acuity. | 09B (36:4485) |
