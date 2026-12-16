import type { CaseStudyUx } from "./types";

// Source: the "Symptom Checker" Figma file has Wireframes, Prototype and Components pages only (no research,
// persona or notes pages). Research, persona and journey come from the existing project copy in the repo
// (src/projects/symptom-checkr, portfolioCuration.ts). Prototype copy and wireframes come from the Figma file.
export const symptomCheckrUx: CaseStudyUx = {
  evidence: "project-archive",
  duration: "Feb 2024 – May 2024",
  goal: "Help a worried person describe a symptom in plain words or a photo, see how confident the guidance is and where it comes from, and know when to move to care outside the app.",
  responsibilities: [
    "Informal user conversations and competitive review",
    "Persona and journey map",
    "AI guidance flow and results patterns",
    "Wireframes",
    "High-fidelity responsive screens",
    "Saved report and follow-up flow",
  ],
  research: {
    summary:
      "I reviewed three existing symptom-checker flows and gathered informal feedback from people who had searched symptoms during a stressful moment. Going in, I assumed speed was the main need. What came back was trust. People start with a search engine, get more anxious, then either ignore the concern or head to urgent care. They want plain language that still feels credible. They were more willing to consider guidance when they could see the evidence and the uncertainty behind it. Some symptoms are also hard to describe, which made photo input worth designing.",
    method:
      "Basis: project archive, not the Figma file. The conversations were informal and no participant counts or notes were kept. Competitive review covered Ada, Buoy and K Health. The persona is a working persona and no structured usability sessions are documented.",
  },
  painPoints: [
    {
      title: "Hidden reasoning",
      body: "When people cannot see how a recommendation was formed, they trust it blindly or dismiss it. Results show a likelihood, a confidence level, a plain-language reason and a Learn More link to sources.",
    },
    {
      title: "Panic or ignore",
      body: "Searching symptoms tends to push people toward worst-case thinking or total skepticism. Guidance uses graduated certainty instead of a single verdict and points to a next step.",
    },
    {
      title: "Symptoms are hard to put into words",
      body: "Visual symptoms are difficult to describe accurately. The checker offers text input and image input side by side, with duration, age and gender fields for context.",
    },
    {
      title: "Unclear control over health data",
      body: "Health data is sensitive and people need to know what is saved. Reports live in a My Reports page, and the page states that analysis is done with privacy measures.",
    },
  ],
  personas: [
    {
      name: "Sarah Mitchell",
      descriptor: "Parent managing a busy household · Health plan member",
      image: {
        src: "/images/Sarah-Mitchell-Persona.webp",
        label: "Sarah / Working persona",
        note: "A cautious, practical parent who wants a calm answer about a child's fever.",
      },
      goals: [
        "Know whether a child's fever needs clinical care or home monitoring",
        "Avoid unnecessary urgent-care visits while acting fast when care is needed",
        "Make informed health decisions without clinical expertise",
      ],
      frustrations: [
        "Search results swing between reassurance and worst-case outcomes",
        "Health portals feel slow, dated or hard to navigate",
        "Hard to tell routine concern from symptoms that need action",
      ],
      problemStatement:
        "Sarah is a cautious parent who is comfortable with mobile tools but has little patience for complexity, and she needs guidance that shows its confidence, sources and reasoning because she has to decide quickly whether a child needs care and cannot judge unexplained medical terms.",
    },
  ],
  journey: {
    note: "The journey follows Sarah after her child develops a rash and fever. The product has to reduce worry, ask for the right context and help her choose a next step.",
    steps: [
      { title: "Trigger", body: "Her child develops a rash and fever and she opens her health plan app, anxious and unsure about the ER." },
      { title: "Search and entry", body: "She finds SymptomCheckr and enters basic information. Privacy worries and skepticism call for clear controls and a guided entry." },
      { title: "Assessment", body: "She answers questions and uploads a photo of the rash. Adaptive questions and visual symptom selection keep her from guessing how much detail to give." },
      { title: "Results", body: "She reviews possible causes and recommended actions. Clear likelihood indicators help her decide." },
      { title: "Follow-up", body: "She books telehealth and saves the report. Tracking reminders and report sharing support what comes next." },
    ],
  },
  wireframes: {
    note: "Low-fidelity wireframes covered the main screens before the UI was polished: symptom input, saved reports and the mobile dashboard.",
    frames: [
      {
        file: "wireframes-home",
        label: "Desktop / Home",
        note: "Symptom input sits on the home page with the three-step How it Works explanation, so a first-time visitor can start without reading a manual.",
      },
      {
        file: "wireframes-reports-saved",
        label: "Desktop / My Reports - saved",
        note: "Each saved result keeps its likelihood, confidence and suggested action together, so a report can be reviewed or shown to a clinician later.",
      },
      {
        file: "wireframes-m-dashboard",
        label: "Mobile / Dashboard",
        note: "People often check symptoms on a phone in a stressful moment, so a mobile flow was planned alongside desktop.",
      },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "No structured usability sessions are documented for this concept, and the feature was shelved during a restructuring before any launch. The archive mentions prototype feedback in general terms only. The next step is a small formative study with the prototype, focused on whether people read confidence and sources correctly.",
    tasks: [
      "Enter a symptom with text and with a photo, then say what the tool considered.",
      "Open a result and explain the confidence level and where the guidance comes from.",
      "Save a report and find it again in My Reports.",
    ],
    measures: [
      "Confidence level explained correctly",
      "Next step chosen with the right urgency",
      "Unassisted task completion",
      "Reported anxiety before and after the result",
    ],
  },
  accessibility: [
    {
      title: "Plain language and visible limits",
      body: "Guidance is written in plain English, medical terms are explained, and the message that AI can make mistakes appears in the assessment flow.",
    },
    {
      title: "More than one way to give input",
      body: "Text and image input are both offered, and the symptom form uses labeled fields for duration, age and gender.",
    },
    {
      title: "Urgency not carried by color alone",
      body: "Color separates routine guidance from urgent escalation, and each result also states a confidence level and a suggested action in words. A formal contrast check has not been run.",
    },
  ],
  learned:
    "Restraint mattered more than polish. I wanted the tool to say what it did and did not know, even though confidence levels and sources made the results screen denser. I also learned to keep claims small. This is a concept that was shelved, and I would rather say that than invent results.",
  nextSteps: [
    {
      title: "Test how people read confidence",
      body: "Run the planned study to see whether likelihood and confidence labels lower worry or just add noise.",
    },
    {
      title: "Connect to telehealth",
      body: "Carry the report into a telehealth booking so users do not restart intake when they need clinical care.",
    },
    {
      title: "Evaluate across symptom presentations",
      body: "Check the guidance against more diverse presentations so the product works across populations.",
    },
  ],
};
