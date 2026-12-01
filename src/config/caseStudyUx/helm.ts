import type { CaseStudyUx } from "./types";

// Source: "Helm — Web App + Brand Design" Figma case file (pages 01, 02, 03, 07).
export const helmUx: CaseStudyUx = {
  evidence: "figma-case-file",
  duration: "Oct 2026 – Nov 2026",
  goal: "Let one person hand real work to a crew of AI agents and still stay in control of anything that sends, spends or publishes.",
  responsibilities: [
    "Desk research and competitive review",
    "Working personas and core flow",
    "Wireframes",
    "Design system and game layer",
    "Cockpit UX",
    "Frontend build",
  ],
  research: {
    summary:
      "I started with desk research: four published surveys on AI oversight and solo operators, two adjacent agent products, a regulator guide on commercial email and the W3C accessibility standard. Going in, I assumed people wanted agents that run on their own. The evidence pointed the other way. Most surveyed teams keep a human approval somewhere, and about half decide where by whether an action can be undone. So the design had to make the risky step obvious and stoppable, and keep cost readable in dollars.",
    method:
      "Desk research and a dated capture of the live preview (12 Nov 2026). No interviews, surveys or usability sessions have been run, so the two personas are working personas to validate.",
  },
  painPoints: [
    {
      title: "Some steps cannot be taken back",
      body: "In one vendor-commissioned survey of executives, 52% gate approval on whether an action can be undone. The decision box interrupts only for send, spend and publish, and shows the recipient, subject and body.",
    },
    {
      title: "A chat window hides who is doing what",
      body: "Most surveyed technical workers rarely let agents finish without a human. The Board shows each specialist on its own card with its own cost, and Pause all and the Screen tab stay close.",
    },
    {
      title: "Energy may not read as money",
      body: "Usage is called energy, and whether owners read it as spend is untested. Every use of the word sits next to a dollar figure, and the pricing page says work stops at zero.",
    },
    {
      title: "Small pixel type may be hard to read",
      body: "Status and eyebrow labels are 10 to 11 px pixel mono in a muted colour, and no contrast audit has been run. I flagged it in foundations and handoff instead of claiming it passes.",
    },
  ],
  personas: [
    {
      name: "The solo operator",
      descriptor: "Founder running a one-person business · Day-to-day user",
      image: {
        file: "02-01-persona-the-solo-operator",
        label: "The solo operator / Working persona",
        note: "The person who hands over an outcome and approves what leaves the building.",
      },
      goals: [
        "Describe an outcome in plain words instead of writing a prompt",
        "See who was staffed and what each specialist is doing",
        "Review the exact email, spend or post before it goes out",
      ],
      frustrations: [
        "Chat AI helps with drafts, but the clicking, sending and follow-up is still manual",
        "Cannot tell what a run has cost until it is over",
      ],
      problemStatement:
        "The solo operator is a founder running marketing, sales and admin alone who needs to hand over an outcome and still read anything that leaves the building because a mistake in a sent email or a spend cannot be undone.",
    },
    {
      name: "The small-team lead",
      descriptor: "Owner of a team of two to five · Buyer and approver",
      image: {
        file: "02-02-persona-the-small-team-lead",
        label: "The small-team lead / Working persona",
        note: "The person comparing plans and approving on the move.",
      },
      goals: [
        "Compare Trial, Operator and Workforce on the limits that matter",
        "Confirm work stops when included usage runs out",
        "Approve or deny a waiting decision from a phone",
      ],
      frustrations: [
        "Unsure what agents may do unattended",
        "Worried a bad month could run up a bill",
      ],
      problemStatement:
        "The small-team lead is a small-business owner who needs to know what the crew is allowed to do unattended and how to stop it because a bad month should not turn into a surprise bill.",
    },
  ],
  journey: {
    note: "The core flow follows one quest from the homepage to the finished files. Pricing and Sign up can come before the first quest, and Pause all is available at any point while the crew works.",
    image: {
      file: "02-05-core-user-flow",
      label: "Helm / Core user flow",
      note: "Land → Ask → Staff → Watch → Decide → Collect.",
    },
    steps: [
      { title: "Land", body: "Read the promise on the homepage: describe an outcome, a crew does it, you approve the risky steps." },
      { title: "Ask", body: "Describe an outcome to the Lead agent." },
      { title: "Staff", body: "The Lead picks specialists, and each works on its own cloud computer." },
      { title: "Watch", body: "Follow progress and cost on the Board, with Pause all within reach." },
      { title: "Decide", body: "Approve, edit or deny the risky step in the decision box." },
      { title: "Collect", body: "Open the finished files in Loot." },
    ],
  },
  wireframes: {
    note: "Wireframes covered the landing page, pricing, sign up and each Board state before any styling. I picked the frames that show the key decision and the phone version of it.",
    frames: [
      {
        file: "03-07-w06-board-decision-waiting-desktop",
        label: "W06 / Board, decision waiting",
        note: "The work stops and the dialog shows recipient, subject and body, with Deny, Edit first and Approve and send.",
      },
      {
        file: "03-03-w02-pricing-desktop",
        label: "W02 / Pricing",
        note: "Plans lead with included usage and limits, and state that work stops at zero.",
      },
      {
        file: "03-16-responsive-board-decision-waiting-390-px",
        label: "Responsive / Board, decision waiting, 390 px",
        note: "At phone width the sidebar and Lead panel collapse and the decision dialog fills the screen.",
      },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "No usability sessions have been run yet. The file proposes moderated sessions on the live preview with five solo founders and three small-team owners, all people who use an AI tool weekly and send outbound email for their business.",
    tasks: [
      "Solo operator: get an article written and pitched to three newsletters, and make sure nothing is emailed without reading it.",
      "Small-team lead: decide which plan to start on, then stop everything the crew is doing.",
    ],
    measures: [
      "Time to first quest",
      "Whether the decision body is read before approving",
      "Whether cost is found without prompting",
      "Whether Pause all is found in under 10 seconds",
    ],
  },
  accessibility: [
    {
      title: "Small-label contrast",
      body: "Pixel mono labels at 10 and 11 px are flagged against the 4.5:1 contrast minimum for normal text (WCAG SC 1.4.3). No audit has been run yet, so this is an open check, not a pass.",
    },
    {
      title: "Keyboard focus and skip link",
      body: "The build keeps visible keyboard focus and a skip-to-content link. Focus order and hover styles still need testing in the browser.",
    },
    {
      title: "Target size and Party Mode",
      body: "Tap targets are checked against the 24 px minimum (SC 2.5.8), and Party Mode switches game labels and sprites off for anyone who finds them noisy.",
    },
  ],
  learned:
    "Designing oversight first changed the order of everything else. Once the approval moment was fixed, the Board, trust tiers and HQ became ways to show how much an agent can do without asking. I also learned to keep evidence bounded. A survey of executives is a question to ask solo founders, not proof that they want the same thing.",
  nextSteps: [
    {
      title: "Run the eight-person study",
      body: "Test the preview with solo founders and small-team owners, and replace the working personas with what I observe.",
    },
    {
      title: "Audit small type",
      body: "Measure contrast on each small-label pair and check readability at 200% zoom, then raise size or colour where it fails.",
    },
    {
      title: "Run one real quest",
      body: "Confirm the approval gate holds outside the scripted preview, with real email and billing, before any pilot.",
    },
  ],
};
