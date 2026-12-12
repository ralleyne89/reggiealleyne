import type { CaseStudyUx } from "./types";

// Source: "Glam House of Forte" Figma case file (pages 00, 01, 02, 03, 07, 08, 09).
// Evidence notes: docs/case-studies/glam-house/evidence.md
export const glamHouseUx: CaseStudyUx = {
  evidence: "figma-case-file",
  duration: "Nov 2026 – Dec 2026",
  goal: "Give a returning client one site to book, shop and join, and give the owner a site she can keep up to date herself.",
  responsibilities: [
    "Desk research and competitive review",
    "Working personas and core flow",
    "Information architecture",
    "Shopify theme build",
    "Design system and Figma case file",
    "Owner feedback round",
  ],
  research: {
    summary:
      "I started with the product itself: the theme source and its running preview. Then I opened 12 more sources, including two shopper surveys, two adjacent products, WCAG 2.2, California's auto-renewal rules, Shopify and Acuity policy, and Danea's own feedback. That gave me 10 findings, each with a design response and a limit. The big ones were about trust: show the full price early, never force sign-in, and put the deposit rule and the renewal terms right next to the action they govern.",
    method:
      "Desk research and a product audit, captured 29 Nov 2026 and updated 8 Dec 2026. No interviews, surveys, usability sessions or analytics. The two personas are working personas built from Danea's brief and the product, not from participants.",
  },
  painPoints: [
    {
      title: "Surprise costs at the bag",
      body: "In one US survey, 40% of shoppers who abandoned a cart named extra costs. The wig builder keeps a live price and linked add-on lines in view, and the colour step shows the exact price for the length chosen instead of a starting price.",
    },
    {
      title: "Booking rules found too late",
      body: "Changes inside 48 hours forfeit the deposit. A policy strip with the deposit, the 48 hour rule and the waitlist sits above the Acuity calendar, so the rule comes before the time slot.",
    },
    {
      title: "Renewal terms hidden from the join button",
      body: "California's auto-renewal rules, as summarised in a secondary source, call for clear disclosure, consent and online cancellation. That is not legal advice, and the wording still needs a lawyer's review. The terms sit above the plan buttons, the buttons wait for the consent box, and the cancel form lives in the member guide.",
    },
    {
      title: "Three systems behind one site",
      body: "Checkout runs in Shopify and booking and memberships run in Acuity. The theme labels each hand-off so a client knows where she is, and keeps browsing, booking and the bag open to guests.",
    },
  ],
  personas: [
    {
      name: "The returning client",
      descriptor: "Knows the salon · Books and buys on her phone",
      image: {
        file: "02-01-persona-returning-client",
        label: "The returning client / Working persona",
        note: "Arrives from Instagram on her phone, wanting a date, the rules and a price she can trust.",
      },
      goals: [
        "Find a service and its price, then book a date or join the waitlist",
        "Build a custom wig or add a bundle and know the total before checkout",
        "Read the membership terms before joining",
      ],
      frustrations: [
        "The calendar may show no open days, only a waitlist",
        "A starting price is not the price she will pay",
      ],
      problemStatement:
        "The returning client is a regular who books and shops from her phone who needs the date, the deposit rule and the real price in one place because she should not have to switch sites or guess the total before she commits.",
    },
    {
      name: "The owner",
      descriptor: "Danea Forte, licensed cosmetologist · Runs the site herself",
      image: {
        file: "02-02-persona-owner",
        label: "The owner / Working persona",
        note: "Edits prices, plan links and testimonials herself and answers cancel requests the same day.",
      },
      goals: [
        "Change a service price or paste a plan link without a developer",
        "Keep the site in step with Acuity and Shopify",
        "Answer a cancel request the same day",
      ],
      frustrations: [
        "Service changes are copied from Acuity by hand",
        "Policy questions like credit rollover are still undecided",
      ],
      problemStatement:
        "Danea is a salon owner who runs her own site who needs every price, plan link and policy in editable sections because she keeps the site true to Acuity and Shopify without a developer.",
    },
  ],
  journey: {
    note: "The core flow follows the returning client from the home page to checkout, booking or joining. A client who only wants a service can go straight from the header Book button to the calendar.",
    image: {
      file: "02-05-core-user-flow",
      label: "Glam House / Core user flow",
      note: "Arrive → Browse → Customize → Review → Check out → Book or join.",
    },
    steps: [
      { title: "Arrive", body: "Land on a home page of Danea's own photos, three shop tiles and best sellers." },
      { title: "Browse", body: "Open a collection and a product, with Size and Style options and a sold-out badge." },
      { title: "Customize", body: "Build a wig in eight steps, from hair to review, with a live price and the exact colour price." },
      { title: "Review", body: "Check the bag. Add-ons stay linked to their unit, and made-to-order items need the terms box." },
      { title: "Check out", body: "Hand off to Shopify checkout." },
      { title: "Book or join", body: "Read the policy strip and pick a time in Acuity, or read the terms, tick consent and pick a plan." },
    ],
  },
  wireframes: {
    note: "I built the theme first, so these wireframes came after the screens: the same words and layout in grey, with colour, type and photography stripped out. They show the structure each decision depends on.",
    frames: [
      {
        file: "03-05-w04-custom-wig-builder-desktop",
        label: "W04 / Custom wig builder",
        note: "Eight steps from hair to review, with summary lines and a running total.",
      },
      {
        file: "03-07-w06-book-desktop",
        label: "W06 / Book",
        note: "The policy strip comes first, then the Acuity calendar, then the menu of 18 services.",
      },
      {
        file: "03-12-w11-home-responsive-390",
        label: "W11 / Home, 390 px",
        note: "The five-section home at phone width, where clients often arrive from Instagram.",
      },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "No usability sessions have been run, and the theme is not published yet. The file proposes five to eight returning clients on their own phones, plus one editing session with Danea.",
    tasks: [
      "Client: \"You want a silk press and a closure. Show me what you do first.\"",
      "Owner: \"Change the price of Signature Silk Press and add the Monthly Glam link.\"",
    ],
    measures: [
      "Task completion in observed sessions",
      "Whether the policy strip is read before a time is chosen",
      "Whether clients find products under the Bundles, Custom wigs and More tabs",
      "Whether Book loads inside Instagram's in-app browser",
    ],
  },
  accessibility: [
    {
      title: "Small gold text fails contrast",
      body: "Gold on paper at 11 px caps measures 3.75:1 and the sold-out price 2.07:1, both under the 4.5:1 minimum in WCAG 2.2. No audit has been run, so these are open fixes, not passes.",
    },
    {
      title: "Focus that comes back",
      body: "Overlays close on Esc and return focus to what opened them, and sticky bars must not cover focus. Keyboard order still needs testing on the live preview.",
    },
    {
      title: "Labels and motion",
      body: "Field labels stay visible above every input, errors show as text, and all motion honours reduced motion.",
    },
  ],
  learned:
    "The best changes came from the person who runs the business. Danea's five review points made the home page shorter, the header clearer and the prices exact, and did more for the site than any desk source. I also learned to keep the evidence honest. Her preference is one owner's view, not proof that clients book more, so each change is marked untested until clients use it.",
  nextSteps: [
    {
      title: "Settle the open questions with Danea",
      body: "Confirm the colour prices, the label for the More tab, credit rollover, the no-show rule and her Acuity payment processor before launch.",
    },
    {
      title: "Run the phone study",
      body: "Watch five to eight returning clients book, build and join on their own phones, including from Instagram, and replace the working persona with what I see.",
    },
    {
      title: "Fix contrast and measure after launch",
      body: "Raise the two failing text pairs, then compare monthly app costs and booking starts before and after the theme goes live.",
    },
  ],
};
