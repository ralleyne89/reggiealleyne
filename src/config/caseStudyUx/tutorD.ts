import type { CaseStudyUx } from "./types";

// Source: "TutorD Scholars" Figma case file (pages 01, 02, 03, 07).
export const tutorDUx: CaseStudyUx = {
  evidence: "figma-case-file",
  goal: "Help a teacher plan a whole lesson on one screen and find it again, and help a student see what is due and how each subject is going, with a clear way back at every step.",
  responsibilities: [
    "Desk research and source review",
    "Working personas and core flow",
    "Sitemap and screen plan",
    "Wireframes, desktop and 390 px",
    "UI and component system",
    "Frontend build",
  ],
  research: {
    summary:
      "I started with a dated capture of the deployed demo and a read of its code, then added eight outside sources: three studies, two comparable products, one regulation and one standard. Going in, I assumed the work was mostly layout. The sources pointed at what to be careful about. Teachers already work long weeks, so the planner had to stay on one screen. The evidence for matching teaching to learning styles is weak, so the homepage should not promise it. And the demo said \"saved\" when nothing was stored. Each of these became a design response on the file's findings page.",
    method:
      "Desk research on a snapshot taken on 14 Nov 2026. No teachers, students or schools were interviewed, so the personas below are working personas to validate. All eight assumptions in the file are still open.",
  },
  painPoints: [
    {
      title: "Teachers have little time to plan",
      body: "US teachers reported working 49 hours a week on average in a 2025 RAND survey. That figure is total hours, not planning time. The Lesson Planner is one form with labelled fields and helper text, and saved lessons sit one tab away.",
    },
    {
      title: "A learning-style promise the evidence does not support",
      body: "The homepage says TutorD adapts to your unique learning style. A major review found no adequate evidence for matching teaching to learning styles. I proposed reframing the section as student choice of format, without promising better grades.",
    },
    {
      title: "\"Saved\" that is not saved",
      body: "In the demo, Save Lesson Plan shows a browser alert and nothing is stored. The file flags it in its states and handoff page and proposes either real storage or labelling the planner as a preview.",
    },
    {
      title: "Button text that is hard to read",
      body: "White on the brand purple measures 4.46:1 and white on coral 2.31:1, against a 4.5:1 minimum for body text. I proposed a darker purple (6.74:1) for text buttons and dark text on coral.",
    },
  ],
  personas: [
    {
      name: "Jordan",
      descriptor: "Middle-school teacher · Three sections of science",
      image: {
        file: "02-01-persona-jordan-the-middle-school-teacher",
        label: "Jordan / Working persona",
        note: "The teacher who plans lessons in short bursts at night.",
      },
      goals: [
        "Write a complete 45-minute lesson with objectives, materials and an assessment",
        "Find last week's lesson and reuse it",
        "See which students have work waiting to be graded",
      ],
      frustrations: [
        "Plans spread across documents and old slides",
        "Losing track of which version a class actually saw",
      ],
      problemStatement:
        "Jordan is a middle-school teacher who plans most lessons at night in short bursts and needs to write a whole lesson on one screen and find it again later because plans scattered across documents and slides make it hard to know which version a class saw.",
    },
    {
      name: "Maya",
      descriptor: "Ninth-grade student · Checks on her phone",
      image: {
        file: "02-02-persona-maya-the-ninth-grade-student",
        label: "Maya / Working persona",
        note: "The student who checks grades and deadlines between classes.",
      },
      goals: [
        "See what is due this week",
        "Find her weakest subject",
        "Read a teacher's feedback on an essay",
      ],
      frustrations: [
        "Having to ask each teacher how she is doing",
        "Urgent items buried below the fold on a phone",
      ],
      problemStatement:
        "Maya is a ninth-grade student who checks the dashboard on her phone between classes and needs to see what is due next and how each subject is going at a glance because she does not want to ask each teacher and the most urgent item has to be visible without scrolling far.",
    },
  ],
  journey: {
    note: "The core flow follows a teacher from the homepage to a saved lesson. Students take the same first two steps, then land on their own dashboard. The flow also records two gaps in the deployed build: on desktop the planner and dashboards are reachable only by URL, and the homepage buttons have no action yet.",
    image: {
      file: "02-05-core-user-flow",
      label: "TutorD / Core user flow",
      note: "Arrive → Choose → Open → Write → Save → Find.",
    },
    steps: [
      { title: "Arrive", body: "The homepage explains what TutorD is for." },
      { title: "Choose", body: "Pick the student or teacher dashboard from the role selector." },
      { title: "Open and write", body: "Go to the Lesson Planner and fill in title, subject, grade, duration, date, objectives and content." },
      { title: "Save", body: "Save Lesson Plan. Today this shows an alert only, which the file flags." },
      { title: "Find", body: "Return to the Saved Lessons tab to reuse the plan." },
    ],
  },
  wireframes: {
    note: "Wireframes covered every route at desktop width and the six screens at 390 px. These three show the main decisions: one form for a lesson, an explicit role choice, and a phone view that leads with what is due.",
    frames: [
      {
        file: "03-03-w02-lesson-planner-create-lesson-desktop",
        label: "W02 / Lesson Planner, Create Lesson",
        note: "A whole lesson fits on one screen, with Saved Lessons one tab away.",
      },
      {
        file: "03-05-w03-dashboard-selector-desktop",
        label: "W03 / Dashboard selector",
        note: "Two role cards and Return to Home, so each person reaches the right dashboard first time.",
      },
      {
        file: "03-13-w07-5-student-dashboard-mobile-390",
        label: "W07.5 / Student Dashboard, 390 px",
        note: "Upcoming assignments and priority labels sit near the top for a student on a phone.",
      },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "No usability sessions have been run. The file proposes moderated sessions with 5 to 6 people per working persona: K-12 teachers who plan their own lessons weekly, and students aged 13 or older with a teacher present. The demo has no analytics, so every number would be a first baseline.",
    tasks: [
      "Jordan: \"Plan Friday's 45-minute lesson on the water cycle, then find it again.\"",
      "Maya: \"Find out what you need to hand in first this week.\" Success is naming Mathematics Quiz and its priority within a minute on a phone.",
      "Both: reach the right dashboard first time and say what happened to their work.",
    ],
    measures: [
      "Time to a saved lesson",
      "Re-find success",
      "Wrong-page rate between dashboards",
      "Form errors",
    ],
  },
  accessibility: [
    {
      title: "Contrast on text buttons",
      body: "Button text is checked against the W3C 4.5:1 minimum for body text (SC 1.4.3). The brand purple and coral both fall short, so the file proposes a darker purple and dark text on coral.",
    },
    {
      title: "Always a way back",
      body: "The 404 page, the dashboard selector and the phone menu each keep a route home. The file also notes that the deployed desktop header has no link to the planner or dashboards.",
    },
    {
      title: "Children's data and open checks",
      body: "Students may be under 13, so the plan includes no student sign-up until consent and data rules are designed. Keyboard focus order, screen-reader output and reduced-motion support still need testing.",
    },
  ],
  learned:
    "I learned to separate what a source shows from what I hope a design does. A statistic about teacher hours is not a statistic about planning time, and a study about tutoring is not evidence for software. Keeping each finding next to its limit made the proposals easier to trust, and it showed me which questions only real teachers and students can answer.",
  nextSteps: [
    {
      title: "Run the participant study",
      body: "Write a screener from the buyer and teacher-time assumptions, get school and parental consent where students take part, and use clearly fictional test data.",
    },
    {
      title: "Make saving real",
      body: "Store lessons or label the planner as a preview, and give the dashboard filters a real behaviour or remove them.",
    },
    {
      title: "Decide the product's scope",
      body: "Write down whether TutorD is a planning tool, a tutoring service or both, and what the learning-preference section promises, before the next build.",
    },
  ],
};
