import type { CaseStudyUx } from "./types";

// Source: "CLLCTVE - Web App + Brand Design" Figma case file (pages 01, 02, 03, 07).
export const cllctveUx: CaseStudyUx = {
  evidence: "figma-case-file",
  duration: "May 2020 – Feb 2022",
  goal: "Help an emerging creative go from scattered files to a published portfolio, and help someone looking for a collaborator find that work and reach out, without hitting a dead end.",
  responsibilities: [
    "Review of existing CLLCTVE material",
    "Working personas and core flow",
    "Sitemap and wireframes",
    "UI and brand system",
    "Error, empty and unavailable states",
    "Frontend build",
  ],
  research: {
    summary:
      "I reviewed what already existed for CLLCTVE: the product brief, the original site and the screens that worked, along with two adjacent portfolio products read from their public pages. From the brief I worked out who the product is for. Emerging creatives create and browse on a phone and edit on a laptop. People looking for collaborators judge quickly from the work itself. That gave me two working personas and a core loop: account, profile, project, publish, discovery, request, response. Several screens could not be walked end to end, so the design had to say plainly what was ready and what was not.",
    method:
      "Review of existing CLLCTVE material and two adjacent products. No interviews, surveys or usability sessions were run, so the personas below are working personas to validate.",
  },
  painPoints: [
    {
      title: "Work scattered across places",
      body: "Creatives keep projects in a camera roll, a drive folder and a few social posts, and they work alone. Forms are short, each screen asks for one thing, and the first project is the natural next step after confirming an account.",
    },
    {
      title: "Unsure what others can see",
      body: "A creator who is not ready to share still needs a place to build. Draft and published states are explicit on every screen, and the copy says work stays private until the creator publishes it.",
    },
    {
      title: "Screens that promise more than they do",
      body: "Discovery, publishing and requests were unfinished in the product. Explore creators shows an honest unavailable state with Try again and Go to home, and no screen shows sample creators as real people.",
    },
    {
      title: "Brand color that hurts legibility",
      body: "The pink, orange and charcoal had to stay. Near-white text on orange measured 2.79:1, so orange buttons always carry charcoal text, which measures 6.42:1.",
    },
  ],
  personas: [
    {
      name: "The emerging creative",
      descriptor: "Designer, photographer or filmmaker · Early in their career",
      image: {
        file: "02-01-persona-the-emerging-creative",
        label: "The emerging creative / Working persona",
        note: "The day-to-day user who wants one place that looks like them.",
      },
      goals: [
        "Turn scattered files into one published portfolio",
        "Keep a project private until it is ready",
        "Hear from people who want to work together",
      ],
      frustrations: [
        "Work spread across a camera roll, a drive folder and social posts",
        "Unclear what is visible to others and what is still a draft",
      ],
      problemStatement:
        "The emerging creative is an early-career designer, photographer or filmmaker who needs one place that looks like them and keeps work private until it is ready because their projects are scattered and they will not share anything they are unsure about.",
    },
    {
      name: "The collaborator seeker",
      descriptor: "Another creator or a brand · Looking for someone to work with",
      image: {
        file: "02-02-persona-the-collaborator-seeker",
        label: "The collaborator seeker / Working persona",
        note: "The person who judges from the work and wants to know their request was read.",
      },
      goals: [
        "Find a creator whose work fits a project",
        "Send a short brief",
        "See whether it was answered and find the thread intact later",
      ],
      frustrations: [
        "Discovery screens that lead with bios instead of work",
        "No sign of whether a request was seen or answered",
      ],
      problemStatement:
        "The collaborator seeker is a creator or brand with a project and a point of view who needs to judge fit from the work and see where a response will appear because a short brief that disappears gives them no reason to try again.",
    },
  ],
  journey: {
    note: "The core flow is the loop from the brief: join, confirm, set up, publish, get found, respond. Log in and Reset password return an existing user to setup, and a collaborator enters at discovery from Explore creators.",
    image: {
      file: "02-05-core-user-flow",
      label: "CLLCTVE / Core user flow",
      note: "Join → Confirm → Set up → Publish → Get found → Respond.",
    },
    steps: [
      { title: "Join and confirm", body: "Create an account with an email and a 12 to 128 character password, then confirm the email." },
      { title: "Set up", body: "Save a name, discipline and avatar, then add a project with images, story and alt text." },
      { title: "Publish", body: "Preview the draft in private, then put the project out when it is ready." },
      { title: "Get found", body: "Appear in Explore creators, where work comes first and visitors can search and filter." },
      { title: "Respond", body: "Answer a collaboration request and return later to find the thread intact." },
    ],
  },
  wireframes: {
    note: "Wireframes followed the journey and covered the states where something goes wrong or is not ready, not only the happy path.",
    frames: [
      {
        file: "03-05-w04-sign-up-validation-error-desktop",
        label: "W04 / Sign up, validation error",
        note: "A Check these details summary lists every problem at the top and links to the field. Each field repeats its own message, and what was typed stays.",
      },
      {
        file: "03-17-w14-private-draft-preview-desktop",
        label: "W14 / Private draft preview",
        note: "A creator sees the project as a visitor would, clearly marked private, before deciding to publish.",
      },
      {
        file: "03-30-responsive-onboarding-390-px",
        label: "Responsive / Onboarding, 390 px",
        note: "Creation is planned for a phone first, so forms stack to a single column at 390 px.",
      },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "No usability sessions have been run. The file proposes moderated sessions with five emerging creatives and three collaborator seekers, on their own phones and laptops, using work they actually want to publish.",
    tasks: [
      "Emerging creative: put one of your projects online so a stranger could see it, but keep it private until you are happy.",
      "Collaborator seeker: find a photographer whose work fits a project you have, and ask them to work with you.",
    ],
    measures: [
      "Creates an account without help",
      "Understands the confirmation step",
      "Finds where to keep work private, then publishes once",
      "Judges from the work, sends a brief and can say where the response will appear",
    ],
  },
  accessibility: [
    {
      title: "Contrast on brand colors",
      body: "Body text is held to the 4.5:1 minimum (SC 1.4.3). Orange actions always use charcoal text, since near-white on orange fails at 2.79:1.",
    },
    {
      title: "Clear form errors",
      body: "Errors are identified in text and a fix is suggested (SC 3.3.1 and 3.3.3). A summary at the top links to each field, and the field repeats the message.",
    },
    {
      title: "Reflow and type at small sizes",
      body: "The two-column auth layout stacks at 390 px. Display type is used only for headings and Open Sans for every control. Focus order, hover states and reduced motion still need a manual check.",
    },
  ],
  learned:
    "I learned how much of a screen's honesty lives in its states. The most useful decisions were about what the interface says when something is empty, private, unsaved or not built yet. I also learned to keep the evidence bounded. Working personas and desk review give me questions to test with real creatives, not findings to claim.",
  nextSteps: [
    {
      title: "Run the eight-person study",
      body: "Test with five emerging creatives and three collaborator seekers, then replace the working personas with what I observe.",
    },
    {
      title: "Check what is still manual",
      body: "Review focus order, hover states, reduced motion and readability of display type at 200% zoom on small phones.",
    },
    {
      title: "Design the request and response",
      body: "Collaboration requests and request detail have no screens yet. Test whether one short brief is enough to start real work and how a creator sees its status.",
    },
  ],
};
