import type { CaseStudyUx } from "./types";

// Source: "Litmus AI" Figma case file (pages 01, 02, 03, 07).
export const litmusAIUx: CaseStudyUx = {
  evidence: "figma-case-file",
  duration: "Apr 2025 – Aug 2025",
  goal: "Help a learner see where they stand with AI, choose a next learning step they can explain, and understand what a Litmus credential does and does not represent, without losing progress or hitting a surprise account or payment wall.",
  responsibilities: [
    "Desk research and product audit",
    "Working personas and route map",
    "User flows with recovery states",
    "Wireframes",
    "UI and component system",
    "Frontend build",
  ],
  research: {
    summary:
      "I started with an audit of the product itself: the brief, the route and handler code, and the public screens I captured on 4 November 2026. I added two workforce studies and three public AI learning offers for context. Going in, I assumed the hard part was a short, credible quiz. The audit showed more places where a learner could stall. Levels have to be chosen unaided, a result has to turn into a module someone trusts, and a plan or a save has to survive sign-up. I also saw training, certification and a fresh assessment fail to load on the public site that day, so I designed error states to read differently from empty ones.",
    method:
      "Desk research, a code and route audit, and a point-in-time capture of the public UI. No participant study has been run, so the personas are working personas to validate, and outside figures are context, not findings about Litmus users.",
  },
  painPoints: [
    {
      title: "Relevance comes before depth",
      body: "In one Gallup survey subgroup, 39% of non-users did not see how AI helps their work. Results and recommendations show why a module was picked, its role context and its duration. This is context from outside research, not a Litmus finding.",
    },
    {
      title: "Effort is hard to judge",
      body: "Public offers I reviewed disclose level, prerequisites and duration up front. The 15-question scope shows before Start, and each module shows difficulty, time, provider and prerequisites before enrollment.",
    },
    {
      title: "Progress can disappear at a transition",
      body: "The code keeps answers locally and holds a pending save and a billing return state. Finishing the assessment is separate from saving it, unsaved and retry states are visible, and a chosen plan carries through registration.",
    },
    {
      title: "A credential needs clear edges",
      body: "The current code awards certificates on eligibility rules, and an older document describes an exam. Requirements, missing steps and award scope sit next to the action, and a code that is not found reads differently from a connection error.",
    },
  ],
  personas: [
    {
      name: "Cautious beginner",
      descriptor: "Working persona · Learner with little routine AI use",
      image: {
        file: "02-01-p01-cautious-beginner",
        label: "P01 / Cautious beginner",
        note: "A manager recommends AI training, but the learner is unsure what is safe or worthwhile.",
      },
      goals: [
        "Choose a level and get a manageable starting point",
        "Identify one safe way to use AI in their work",
      ],
      frustrations: [
        "Familiar methods feel sufficient",
        "Privacy and relevance worries can outweigh curiosity",
      ],
      problemStatement:
        "The cautious beginner is a learner with little routine AI use who needs a plain starting level and a short reason for each recommendation because privacy and relevance concerns can outweigh curiosity.",
    },
    {
      name: "Occasional practitioner",
      descriptor: "Working persona · Learner who has tried AI for drafting or summarizing",
      image: {
        file: "02-02-p02-occasional-practitioner",
        label: "P02 / Occasional practitioner",
        note: "Has used AI by trial and error and does not know how to judge quality or pick the next skill.",
      },
      goals: [
        "Read domain gaps and choose relevant learning",
        "Understand the effort of a module and resume without losing progress",
      ],
      frustrations: [
        "No clear way to evaluate the quality of an AI draft",
        "Unclear whether a module is internal or run by a partner",
      ],
      problemStatement:
        "The occasional practitioner is a learner who uses AI by trial and error and needs a result that shows domain gaps and the reason for each module because evaluating output is a skill they have not yet been taught.",
    },
  ],
  journey: {
    note: "The main flow runs from level choice to a saved result. I treated saving as its own step after the assessment, with side branches for a question set that will not load, a submission error and a failed save.",
    image: {
      file: "02-05-f01-assessment-and-recovery",
      label: "F01 / Assessment and recovery",
      note: "Select a level → load questions → answer → submit → results → sign in to save.",
    },
    steps: [
      { title: "Select a level", body: "Beginner, Intermediate or Advanced. Start needs a valid choice." },
      { title: "Load and answer", body: "Exactly 15 questions load for the level. Answers and position are kept locally so a learner can return." },
      { title: "Submit", body: "If submission fails, the answers stay and the learner retries instead of starting over." },
      { title: "See results", body: "Readiness and domain context, with training and account save actions." },
      { title: "Sign in to save", body: "After sign-in the pending result is sent again. A failure says it was not saved and offers retry." },
    ],
  },
  wireframes: {
    note: "Wireframes followed the flows, one screen per decision. Each carries notes on the states the flow needs.",
    frames: [
      {
        file: "03-03-w02-assessment-setup",
        label: "W02 / Assessment setup",
        note: "Level and the 15-question scope show before Start, so a learner knows the commitment first.",
      },
      {
        file: "03-05-w04-results-and-saving",
        label: "W04 / Results and saving",
        note: "Domain breakdown and recommendation reasons sit with saved or unsaved status and an explicit retry.",
      },
      {
        file: "03-14-w13-mobile-active-question",
        label: "W13 / Mobile active question",
        note: "Progress and the answer choices stay in view on a phone so a question is never lost mid-test.",
      },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "No participant study has been run. The file proposes six to eight individual learners across cautious non-use and occasional use, plus three to four learning sponsors, in four task sessions. Small qualitative samples find problems. They cannot estimate conversion.",
    tasks: [
      "Start and resume: choose a level, answer several questions, leave and return.",
      "Interpret and act: explain a result and choose a relevant module, including why it was recommended.",
      "Account and payment: save an anonymous result and complete a sandbox checkout.",
      "Credential: find what is missing for eligibility and verify a sample code.",
    ],
    measures: [
      "Task completion",
      "Critical errors",
      "Assistance needed",
      "Observed recovery",
      "Confidence rating after each task",
    ],
  },
  accessibility: [
    {
      title: "Focus order and resume",
      body: "The first study task watches focus order and whether answers survive leaving and returning, so keyboard users are checked alongside everyone else.",
    },
    {
      title: "Errors that say what happened",
      body: "A service error, an empty catalog and a result with no eligible items each get their own message, with retry and back actions kept in place.",
    },
    {
      title: "Layouts checked at desktop and mobile",
      body: "Screens were rendered and inspected for missing content and text wrapping at desktop and 390 px widths. Level choice and progress stay visible.",
    },
  ],
  learned:
    "A short assessment is only useful if the product stays honest about it. I wrote down what the quiz measures, what it does not, and which claims still need an owner to sign off. I also learned to design for failure early. The public site showed errors on the day I looked, and that made recovery states part of the core flow, not an afterthought.",
  nextSteps: [
    {
      title: "Run the learner and sponsor study",
      body: "Test the four tasks with the proposed participants and fix every loss-of-progress or misleading credential issue before release.",
    },
    {
      title: "Settle the credential policy",
      body: "Have the content owner approve award rules and public wording, and reconcile the older exam document with the current eligibility logic.",
    },
    {
      title: "Check quiz validity",
      body: "Review the 15 questions with an expert and test how the score relates to practical skill, then describe it as a readiness signal until that is known.",
    },
  ],
};
