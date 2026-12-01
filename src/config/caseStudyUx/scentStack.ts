import type { CaseStudyUx } from "./types";

// Source: "ScentStack — Web App + Brand Design" Figma case file (pages 01, 02, 03, 07).
export const scentStackUx: CaseStudyUx = {
  evidence: "figma-case-file",
  duration: "Sep 2026 – Nov 2026",
  goal: "Let someone type the perfume they love, see the cheaper bottles beside it with both prices, and save the ones worth trying, with no account and no expert vocabulary.",
  responsibilities: [
    "Product audit and desk research",
    "Working personas and core flow",
    "Sitemap and wireframes",
    "Design system",
    "Frontend build",
  ],
  research: {
    summary:
      "I started by auditing the live app and its data, then read three published studies, one trade report, two adjacent products and the accessibility standard. Going in, I assumed shoppers needed rich scent descriptions. The data said otherwise. In the dictionary, 82% of pairs carry the same similarity phrase, and only 13% have scent notes. What every pair does have is two prices. That pushed the design toward the price gap and away from claims about how a dupe smells.",
    method:
      "Desk research and a dated product capture (13 Nov 2026). No interviews, surveys or usability sessions have been run, so the two personas are working personas to validate.",
  },
  painPoints: [
    {
      title: "People arrive with a name, not a brief",
      body: "Shoppers come from a search like \"X dupe\", often on a phone. Search leads on Home and in every header, with no onboarding and no account.",
    },
    {
      title: "The reason to visit is the price gap",
      body: "The first version held the data but did not lead with the saving. Prices are set in the mono face at display size, with the saving on a sticker badge.",
    },
    {
      title: "The data cannot promise more than it knows",
      body: "Most pairs share one similarity phrase and few have notes. There are no match percentages. Notes show where known, and a plain sentence says when they are not split into top, heart and base.",
    },
    {
      title: "Paid or gated tools get in the way",
      body: "One adjacent app puts dupes behind a subscription, and another is a directory. Everything here is free, the stack needs no sign-in, and each pair has its own shareable URL.",
    },
  ],
  personas: [
    {
      name: "The dupe hunter",
      descriptor: "Phone-first shopper · Knows the perfume they want",
      image: {
        file: "02-01-persona-the-dupe-hunter",
        label: "The dupe hunter / Working persona",
        note: "Searching for a cheaper version of one named perfume.",
      },
      goals: [
        "Find the original in a few keystrokes",
        "See every dupe with its price",
        "Compare one pair side by side and save the ones worth trying",
      ],
      frustrations: [
        "No plan to pay full price for the original",
        "Not enough about the notes to decide whether to blind-buy",
      ],
      problemStatement:
        "The dupe hunter is a phone-first shopper who knows the perfume they want who needs a short list of cheaper bottles with the price gap and enough about the notes to decide because they have no plan to pay full price for the original.",
    },
    {
      name: "The curious hobbyist",
      descriptor: "Fragrance hobbyist · Builds a wardrobe",
      image: {
        file: "02-02-persona-the-curious-hobbyist",
        label: "The curious hobbyist / Working persona",
        note: "Starting from a mood, a note or a house, not a name.",
      },
      goals: [
        "Browse by designer or dupe house",
        "Describe a scent in words or photograph their bottles",
        "Turn what they find into a stack",
      ],
      frustrations: [
        "Often has no name in mind to search",
        "Tries AI tools only if they give something concrete back",
      ],
      problemStatement:
        "The curious hobbyist is a fragrance fan who owns several bottles and layers them who needs ways to explore by house, mood or photo that still end on real pages because they do not always have a name to type and want something concrete back.",
    },
  ],
  journey: {
    note: "The core flow is one lookup from start to finish. A shared pair link lands straight on the comparison, Labs replace the first three steps when there is no name, and Browse replaces search for people who start from a house.",
    image: {
      file: "02-05-core-user-flow",
      label: "ScentStack / Core user flow",
      note: "Search → Pick → Scan → Compare → Save → Review.",
    },
    steps: [
      { title: "Search", body: "Type the perfume name into the header or home search." },
      { title: "Pick", body: "Open the original from grouped results." },
      { title: "Scan", body: "See every dupe for it with its price." },
      { title: "Compare", body: "Open one pair to see original and dupe side by side." },
      { title: "Save and review", body: "Add it to the stack and see the total saved." },
    ],
  },
  wireframes: {
    note: "Wireframes covered every public route. The pair, the stack and the phone layout carry the main decision.",
    frames: [
      {
        file: "03-03-w02-pair-comparison-desktop",
        label: "W02 / Pair comparison",
        note: "The decision page: both prices and the saving come first, then notes where they exist.",
      },
      {
        file: "03-08-w07-your-stack-desktop",
        label: "W07 / Your stack",
        note: "What you saved, what it costs and what you are not spending, with no account needed.",
      },
      {
        file: "03-13-responsive-pair-comparison-390-px",
        label: "Responsive / Pair comparison, 390 px",
        note: "Planned for phone-first arrivals: at 390 px the pair stacks vertically.",
      },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "No usability sessions have been run yet. The proposed study is moderated sessions on the live site, on participants' own phones, with 5 people who bought a dupe fragrance in the last year and 3 hobbyists.",
    tasks: [
      "Dupe hunter: find a cheaper perfume that smells like Baccarat Rouge 540 and save the one you would try first.",
      "Curious hobbyist: you fancy something warm for evenings and have no name in mind. Use the site to find three bottles to try.",
    ],
    measures: [
      "Reaches a pair page without help",
      "Names both prices",
      "Explains what \"Very similar vibe\" does and does not promise",
      "Share of visits that open a comparison (brief target 60%, no baseline yet)",
    ],
  },
  accessibility: [
    {
      title: "Readable small labels",
      body: "WCAG 1.4.3 asks for 4.5:1 contrast on normal text. Mono labels sit on pastel family tints, so they use ink text and are flagged for a manual contrast pass.",
    },
    {
      title: "Colour never carries meaning alone",
      body: "Each scent family owns a colour, and every colour is paired with a text label. Whether people read colour as family is still to be tested.",
    },
    {
      title: "Keyboard, targets and motion",
      body: "Search opens with Cmd+K or /, and Escape closes it and returns focus. The file cites the 24 px target minimum (2.5.8). The 3D bottle loads on interaction and respects reduced motion, which still needs checking in the browser.",
    },
  ],
  learned:
    "Thin data pushed the design toward honesty. When most rows cannot describe a scent, the page should say what it knows for certain, which is the price. I also learned to keep claims bounded. The desk research cannot say how dupes actually smell, so the design never claims it.",
  nextSteps: [
    {
      title: "Run the participant study",
      body: "Test the live site with dupe buyers and hobbyists, and replace the working personas with what I observe.",
    },
    {
      title: "Add analytics for the one number",
      body: "Measure how many visits open a comparison, so the brief's target has a baseline.",
    },
    {
      title: "Check prices and Lab failures",
      body: "Spot-check 20 pairs against retailers, deploy the hardened functions, and test each Lab's failure state.",
    },
  ],
};
