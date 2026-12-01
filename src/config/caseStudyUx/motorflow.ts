import type { CaseStudyUx } from "./types";

// Source: "Motorflow — Website & Brand Design" Figma case file (pages 01, 02, 03, 07).
export const motorflowUx: CaseStudyUx = {
  evidence: "figma-case-file",
  duration: "Jul 2026 – Nov 2026",
  goal: "Help an independent shop owner see which part of the front desk needs help, understand what each service includes and costs, and move into setup without a sales call.",
  responsibilities: [
    "Desk research and competitive review",
    "Working personas and journey",
    "Information architecture",
    "Wireframes",
    "UI and brand system",
    "Frontend build",
  ],
  research: {
    summary:
      "I started with desk research: industry studies on how customers book repair work, a survey of shop staffing, two adjacent shop-software products and the accessibility and review rules the service has to follow. Going in, I assumed the main problem was missed calls. The evidence pointed somewhere more specific. Most customers still book by phone, shops run lean at the front desk, and owners already pay for tools that overlap. The design had to explain where Motorflow fits, not just what it does.",
    method:
      "Desk research and a dated product capture. No interviews or usability sessions have been run yet, so the personas below are working personas to validate.",
  },
  painPoints: [
    {
      title: "Phone and web both matter",
      body: "Industry data shows most customers of independent shops still book by phone and only a small share online. Call coverage and web intake stay as separate, visible services so a shop picks the gap it actually has.",
    },
    {
      title: "Nobody knows who picks up next",
      body: "Front desks run lean, with roughly one service advisor for every three bays in one shop survey. Every workflow shows the request, the response and the named person who takes over.",
    },
    {
      title: "Overlap with tools they already pay for",
      body: "Shop-management products already advertise booking, texts and reminders. Each service explains the job it does, what it needs connected and where it stops.",
    },
    {
      title: "Paying is not the same as going live",
      body: "Owners can assume choosing a plan switches the service on. Plan choice, setup and activation are shown as separate steps with the selected plan carried through.",
    },
  ],
  personas: [
    {
      name: "Alex",
      descriptor: "Owner-manager · Independent auto repair shop",
      image: {
        file: "02-01-alex-working-persona",
        label: "Alex / Working persona",
        note: "The buyer deciding whether the service fits the shop.",
      },
      goals: [
        "Cover calls and inquiries without adding a complicated system",
        "Understand scope, usage charges and setup before committing",
        "Choose a plan without a required sales call",
      ],
      frustrations: [
        "Overlapping offers make it hard to tell what is already covered",
        "Unclear setup and activation steps",
      ],
      problemStatement:
        "Alex is a busy shop owner-manager who needs to see which service covers the shop's real gap and what it costs because he is already paying for tools that overlap and can't afford another one that sits unused.",
    },
    {
      name: "Taylor",
      descriptor: "Service advisor · Front-desk lead",
      image: {
        file: "02-02-taylor-working-persona",
        label: "Taylor / Working persona",
        note: "The person doing the work when an inquiry comes in.",
      },
      goals: [
        "Keep each customer's question and next action together",
        "Know when a request needs a staff handoff",
      ],
      frustrations: [
        "Juggling calls, customers in the shop and estimates at once",
        "Automated replies that hide who owns the next step",
      ],
      problemStatement:
        "Taylor is a service advisor juggling calls and walk-ins who needs every inquiry to arrive with its next step and owner attached because a reply that falls between people costs the shop a customer.",
    },
  ],
  journey: {
    note: "The core flow runs from a shop need to setup. Comparison comes first, then one clear next step, with Contact and Log in always available as side routes.",
    image: {
      file: "02-05-motorflow-core-user-flow",
      label: "Motorflow / Core user flow",
      note: "Arrive → Explore → Compare → Choose → Set up → Review.",
    },
    steps: [
      { title: "Arrive", body: "See who Motorflow is for and what it helps the front desk handle." },
      { title: "Explore", body: "Open Services and match the offer to a specific shop need." },
      { title: "Compare", body: "Review price, included work, separate usage and setup requirements." },
      { title: "Choose", body: "Open Get started with the selected plan still in view." },
      { title: "Set up and review", body: "Provide shop details, agree scope and costs, then test before activation." },
    ],
  },
  wireframes: {
    note: "Wireframes followed the journey: one page per decision, with plan context carried from pricing into setup.",
    frames: [
      {
        file: "03-04-w03-plans-pricing",
        label: "W03 / Plans & Pricing",
        note: "Price, included work and separate usage sit side by side so an owner can explain the plan in their own words.",
      },
      {
        file: "03-05-w04-get-started",
        label: "W04 / Get started",
        note: "The selected plan stays at the top of setup, and setup is labeled as a separate step from activation.",
      },
      {
        file: "03-11-w10-homepage-390-px",
        label: "W10 / Homepage — 390 px",
        note: "Owners check things between jobs, so the homepage was planned for a phone first.",
      },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "No usability sessions have been run yet. The next step is a small formative study: three owner-managers and three service advisors in separate 30-minute sessions using the prototype.",
    tasks: [
      "Owner: find the service for a missed-call problem and explain what's included, what costs extra and what happens after Get started.",
      "Advisor: walk a new inquiry from trigger to staff handoff, including an after-hours or failed response.",
      "Both: find help when the next step is unclear.",
    ],
    measures: [
      "Correct service choice",
      "Cost and scope explained correctly",
      "Unassisted task completion",
      "Handoff clarity",
    ],
  },
  accessibility: [
    {
      title: "Labeled setup fields",
      body: "Every setup input has a visible label and plain instructions, following W3C guidance on labels or instructions (SC 3.3.2).",
    },
    {
      title: "Readable price and scope text",
      body: "Price, scope, helper and error text is checked against the 4.5:1 contrast minimum for body text (SC 1.4.3), not just the brand palette.",
    },
    {
      title: "Keyboard and reduced motion",
      body: "Filters, accordions, the menu and the signup form are reviewed for keyboard focus, and motion respects reduced-motion settings.",
    },
  ],
  learned:
    "A useful AI service needs clear edges. Showing who handles the next step, whether context carries over and what still needs setup makes the experience easier to judge. I also learned to keep evidence honest: an industry average is a question to ask a shop, not a promise to make.",
  nextSteps: [
    {
      title: "Run the six-person study",
      body: "Test the prototype with owners and advisors to confirm they can tell phone coverage and website voice support apart.",
    },
    {
      title: "Confirm the integration list",
      body: "Inventory each shop's real system and document which connections are supported before claiming they work together.",
    },
    {
      title: "Agree a baseline before a pilot",
      body: "Set counting rules and a comparison period so any results reported later are real, including incorrect bookings and unwanted messages.",
    },
  ],
};
