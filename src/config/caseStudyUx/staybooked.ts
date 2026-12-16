import type { CaseStudyUx } from "./types";

// Source: "Staybooked" Figma case file (pages 01, 02, 03, 07), desk research dated 12 Nov 2026.
export const staybookedUx: CaseStudyUx = {
  evidence: "figma-case-file",
  duration: "Jan 2026 – Apr 2026",
  goal: "Help an independent host see what is weakening a listing, rewrite it without inventing claims, and keep the next fixes in a saved place they can return to.",
  responsibilities: [
    "Desk research and competitive review",
    "Working personas and core journey",
    "Sitemap and screen plan",
    "Wireframes",
    "UI and brand system",
    "Frontend build",
  ],
  research: {
    summary:
      "I started with desk research: Airbnb's public host guidance and policies, two published host datasets, two adjacent AI listing tools, an FTC rule on testimonials and one WCAG criterion. Going in, I thought the hard part was making listings look better. The evidence pointed at trust. Airbnb says guests tend to prioritize photos, description and reviews, and it requires listings to represent the place accurately. So the design leads with the copy guests read first, keeps the host's own facts intact, and treats room photos as a later step.",
    method:
      "Desk research and a dated product capture from 12 November 2026. No interviews, surveys, analytics or usability sessions have been run, so the personas below are working personas to validate.",
  },
  painPoints: [
    {
      title: "Guests judge the listing first",
      body: "Airbnb reports that guests tend to prioritize photos, description and reviews, and that the title is often the first thing read in search. The homepage and listing scan open with title, opening lines and trust cues. That is guidance, not a measured weighting.",
    },
    {
      title: "A rewrite can overstate the place",
      body: "Airbnb requires descriptions to represent the space accurately. Every rewrite shows the original and the new copy side by side, with a list of claims the host should verify.",
    },
    {
      title: "Airbnb data cannot be collected automatically",
      body: "Airbnb's terms bar automated collection, so the host pastes the listing in. The paste step is explained as a deliberate choice, with plain labels on what to copy.",
    },
    {
      title: "Other tools already write listing copy",
      body: "Two adjacent products advertise AI listing writing next to rank tracking or market data. Staybooked is positioned on the scored scan, ranked fixes, a verification list and saved history, with no ranking or revenue claims.",
    },
  ],
  personas: [
    {
      name: "Dana",
      descriptor: "Independent host · One to five short-term rental listings",
      image: {
        file: "02-01-dana-working-persona",
        label: "Dana / Working persona",
        note: "The host doing the work on her own listing.",
      },
      goals: [
        "Find what is weakening the listing",
        "Fix the copy without overstating the place",
        "Keep a record of what to do next",
      ],
      frustrations: [
        "No time to study what top listings do",
        "No budget for a copywriter on every update",
      ],
      problemStatement:
        "Dana is an independent host who treats her listing as meaningful income and needs the next fix to be obvious because she has no time to study top listings and no budget for a copywriter on every update.",
    },
    {
      name: "Sam",
      descriptor: "Co-host · Looks after several owners' listings",
      image: {
        file: "02-02-sam-working-persona",
        label: "Sam / Working persona",
        note: "The small co-host repeating the same checks across properties.",
      },
      goals: [
        "Run a repeatable scan across properties",
        "Keep each listing's history separate",
        "Give an owner a clear reason for each edit",
      ],
      frustrations: [
        "Owners who each have opinions about their place",
        "Checks that do not work the same way every time",
      ],
      problemStatement:
        "Sam is a small co-host who updates listings for several owners and needs the same check to work the same way every time because he has to show each owner why a change is being made.",
    },
  ],
  journey: {
    note: "The public site explains and the workspace does the work. The flow runs from a weak listing to a saved fix, with Log in, Pricing, the room optimizer and Account as alternate routes.",
    image: {
      file: "02-05-staybooked-core-user-flow",
      label: "Staybooked / Core user flow",
      note: "Arrive → Choose → Sign up → Scan → Rewrite → Return.",
    },
    steps: [
      { title: "Arrive", body: "See what Staybooked scans and that it works from pasted text." },
      { title: "Choose", body: "Open Tools or go straight to the listing scan." },
      { title: "Sign up", body: "Create an account so the scan can be saved." },
      { title: "Scan", body: "Paste the title and description, then read the score and ranked fixes." },
      { title: "Rewrite and return", body: "Rewrite around verified facts, review the claims to check, then continue from the saved dashboard." },
    ],
  },
  wireframes: {
    note: "Wireframes follow the sitemap: a public page to explain, a gate to save the work, and a dashboard that names the next action.",
    frames: [
      {
        file: "03-03-w02-tools",
        label: "W02 / Tools",
        note: "The host chooses which part of the listing to work on before signing up.",
      },
      {
        file: "03-05-w04-dashboard-populated",
        label: "W04 / Dashboard, populated",
        note: "Properties, recent scans and the next action sit in one place so a host can continue from saved work.",
      },
      {
        file: "03-12-w11-homepage-390-px",
        label: "W11 / Homepage, 390 px",
        note: "The same offer planned for a phone, so the first scan is reachable on a small screen.",
      },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "No usability sessions have been run yet. The file proposes six moderated walkthroughs with the prototype: four independent hosts with one to five listings and two co-hosts. They are discovery, not proof of demand.",
    tasks: [
      "Host: explain what the scan will check before signing up.",
      "Host: read a score and name the first fix.",
      "Host: compare the original and rewritten copy and say which claims they would verify.",
      "Co-host: find saved work for a second property.",
    ],
    measures: [
      "Can say what is scanned",
      "Can name the first fix",
      "Number of rewritten claims flagged as unverified",
      "Finds saved work unaided",
    ],
  },
  accessibility: [
    {
      title: "Readable action text",
      body: "The file checks against the 4.5:1 minimum contrast for normal text (SC 1.4.3). White text on the coral action calculates to about 3:1, so it is logged as open before launch.",
    },
    {
      title: "Keyboard focus",
      body: "The handoff checklist asks for visible keyboard focus rings on controls, buttons and fields across the public and signed-in screens.",
    },
    {
      title: "Reduced motion",
      body: "Reduced-motion behaviour is on the functional acceptance list, and the file notes that animation states are not drawn, so they need a runtime check.",
    },
  ],
  learned:
    "An AI tool for listings needs limits as much as features. Showing the original beside the rewrite, and saying plainly what is pasted and what is not scanned, makes the output easier to trust. I also learned to audit my own screens. The sign-up panel showed figures and a quote with no source in the repository, so I logged them to be sourced or removed.",
  nextSteps: [
    {
      title: "Run the six-person walkthrough",
      body: "Test the prototype with hosts and co-hosts to see whether they can say what is scanned and name the first fix.",
    },
    {
      title: "Source or remove the sign-up proof",
      body: "Replace the hardcoded figures and quote with sourced statements, and fix the coral action text contrast.",
    },
    {
      title: "Review rewrite accuracy",
      body: "Check a sample of rewrites for added or altered facts, and agree a baseline before reporting any results.",
    },
  ],
};
