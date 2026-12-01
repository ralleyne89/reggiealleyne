import type { CaseStudyUx } from "./types";

// Source: project archive (portfolioCuration.ts, services/api/projects/vaultjsValidate.ts, src/projects/vaultjs-validate).
export const vaultjsValidateUx: CaseStudyUx = {
  evidence: "project-archive",
  duration: "Feb 2026 – Apr 2026",
  goal: "Help a security analyst see which third-party scripts create risk, understand why in plain English, and review a fix before applying it.",
  responsibilities: [
    "Risk dashboard",
    "Remediation flow",
    "Visual identity",
    "Frontend prototype in React and Tailwind",
  ],
  research: {
    summary:
      "This was a two-week sprint, so the research pass was short. I reviewed existing security tools and treated them as a signal for what to avoid. Dense alerts and status-heavy dashboards were not enough. The workflow needed clearer priority, an explanation of each risk and a fix the analyst can review.",
    method:
      "Review of existing security tools only. The project archive does not keep interview notes or study data, so the persona is a design hypothesis, not a measured persona.",
  },
  painPoints: [
    {
      title: "Alert fatigue",
      body: "Teams get warnings all day. The dashboard separates urgent findings from background noise with readable severity and relationship cues.",
    },
    {
      title: "Hard to see vendor relationships",
      body: "A scan can list exposure but not how vendors connect. Recharts views show vendor relationships and data leakage paths in one monitoring view.",
    },
    {
      title: "Technical context is hard to act on",
      body: "Analysts end up translating each finding. Each risk gets a plain-English explanation that supports action and communication.",
    },
    {
      title: "Generated fixes need a human",
      body: "An AI fix should be a starting point. The Apply Fix path shows the generated remediation for review so the analyst stays in the approval loop.",
    },
  ],
  personas: [
    {
      name: "Owen",
      descriptor: "Security analyst · Third-party script triage",
      image: {
        src: "/images/personas/vaultjs-validate.jpg",
        label: "Owen / Design hypothesis persona",
        note: "A generated portrait for a security analyst triaging script risk.",
      },
      goals: [
        "Move from scan output to prioritized remediation",
        "Avoid translating every finding by hand",
      ],
      frustrations: [
        "Dashboards show dense warnings but leave the analyst to assemble context",
        "Unclear impact and next steps",
      ],
      problemStatement:
        "Owen is a security analyst triaging third-party script risk who needs risk visualization, plain-English context and a reviewable remediation path because analysts already have enough alerts and have to know which scripts matter and what to fix first.",
    },
  ],
  journey: {
    note: "The analyst path goes from the whole surface to one reviewed fix.",
    steps: [
      { title: "Scan the surface", body: "Review third-party scripts, vendor relationships, and exposure patterns in one monitoring view." },
      { title: "Find priority risk", body: "Separate urgent findings from background noise using readable severity and relationship cues." },
      { title: "Understand the issue", body: "Translate technical vulnerability context into language that supports action and communication." },
      { title: "Review the fix", body: "Use generated remediation as a starting point while keeping the analyst in the approval loop." },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "The prototype was built in a two-week sprint and has not been tested with analysts. The next step is a small task-based session with people who triage security alerts.",
    tasks: [
      "Find the highest-risk script and say why it ranks first.",
      "Explain a finding to a non-technical colleague using the dashboard text.",
      "Review a generated fix and decide whether to apply it.",
    ],
    measures: [
      "Task completion",
      "Errors, such as picking the wrong priority",
      "Time to name the first fix",
      "Confidence in the generated remediation",
    ],
  },
  accessibility: [
    {
      title: "Contrast on a dark interface",
      body: "The project record chose a deep navy canvas over pure black to reduce eye strain. Next: measure text and chart colors against 4.5:1 (SC 1.4.3) and 3:1 for chart elements (SC 1.4.11). This has not been audited.",
    },
    {
      title: "Next: severity beyond color",
      body: "Risk levels should be readable by text and shape as well as color. This is a design commitment and has not been verified.",
    },
    {
      title: "Next: keyboard path for Apply Fix",
      body: "The review and apply steps should be reachable and announced without a mouse. Not yet verified.",
    },
  ],
  learned:
    "Technical interfaces still need editorial judgment. A dashboard can be dense, but it should not make the user assemble the story of the risk from scattered fragments. I also learned to keep AI in a reviewable role.",
  nextSteps: [
    {
      title: "Test with analysts",
      body: "Check that people can pick the first fix and explain the risk from the screen.",
    },
    {
      title: "Check generated fixes",
      body: "Define how a fix is reviewed and how wrong suggestions are caught before anything is applied.",
    },
    {
      title: "Audit accessibility",
      body: "Review contrast, severity cues and keyboard access across the dashboard and charts.",
    },
  ],
};
