import type { CaseStudyUx } from "./types";

// Source: project archive (portfolioCuration.ts, services/api/projects/wristband.ts, src/projects/wristband).
export const wristbandUx: CaseStudyUx = {
  evidence: "project-archive",
  duration: "Feb 2020 – Jun 2020",
  goal: "Give mobile readers a story app where characters feel specific and choices feel connected to the story, and give creators a clear place in the product.",
  responsibilities: [
    "Product strategy",
    "Narrative UX",
    "Prototype design",
    "Creator-centered framing",
    "Mobile app design system",
  ],
  research: {
    summary:
      "I started from the question of why people leave story apps. The archived framing says the problem was not only interface friction. It was thin stories, shallow characters and choices that did not connect to a meaningful narrative. That pushed me to design for story quality before content volume. The product also never launched, so I kept the claims to what a prototype can show.",
    method:
      "The project archive does not keep interview notes or study data, so the persona is a design hypothesis, not a measured persona. The archive also lists client stakeholder conversations and a review of eight existing platforms, but not their raw material.",
  },
  painPoints: [
    {
      title: "Thin stories",
      body: "Story apps lean on quantity. The product model puts story quality ahead of content volume.",
    },
    {
      title: "Choices without weight",
      body: "Branching that does not connect to the narrative feels like busywork. Choice moments are built into the story flow so they give agency without breaking it.",
    },
    {
      title: "Shallow characters",
      body: "Character templates do not hold attention. Readers can assess the cast, with character and representation detail, before they start a story.",
    },
    {
      title: "Creators have little place",
      body: "Authorship is hard to see in most story apps. Creator profiles, following and a compensation model sit inside the same experience strategy.",
    },
  ],
  personas: [
    {
      name: "Leah",
      descriptor: "Interactive story reader · Mobile fiction fan",
      image: {
        src: "/images/personas/wristband.webp",
        label: "Leah / Design hypothesis persona",
        note: "A generated portrait for a mobile reader who wants stronger character depth.",
      },
      goals: [
        "Find stories where choices matter",
        "Meet characters specific enough to care about",
      ],
      frustrations: [
        "Interactive stories drift toward quantity and thin branching",
        "Character templates that do not hold attention",
      ],
      problemStatement:
        "Leah is a mobile reader open to choice-driven stories who needs authentic creator input, meaningful choices and richer characters in the core flow because readers notice quickly when a narrative feels repetitive or representation feels shallow.",
    },
  ],
  journey: {
    note: "The reader path runs from finding a story to following its creator, with character and choice at the center.",
    steps: [
      { title: "Discover a story", body: "Browse a mobile story library organized around character, genre, and creator signals." },
      { title: "Assess the cast", body: "Look for enough character and representation detail to trust the story before starting." },
      { title: "Make choices", body: "Move through branching moments that give the reader agency without breaking the narrative." },
      { title: "Follow the creator", body: "Return for new stories, creator updates, and community discovery around the work." },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "WRISTBAND never launched and the archive has no study data, so I am not claiming that the prototype proved demand. A small test on the prototype is the next step.",
    tasks: [
      "Pick a story from the library and explain why you chose it.",
      "Read the cast details, then say whether you would start the story.",
      "Make two choices in a branch and describe what changed.",
      "Find a creator and follow them.",
    ],
    measures: [
      "Task completion",
      "Errors and wrong turns",
      "Time to start a story",
      "Confidence that choices mattered, rated after the branch task",
    ],
  },
  accessibility: [
    {
      title: "Next: readable story text",
      body: "Long reading on a phone needs comfortable size and spacing. Next I would check text scaling and the 4.5:1 contrast minimum (SC 1.4.3) on story screens.",
    },
    {
      title: "Next: choices that work without color or gesture",
      body: "Choice moments should have clear text labels and large targets. This is a design commitment and has not been audited.",
    },
    {
      title: "Next: respectful motion",
      body: "Transitions between story beats should respect reduced-motion settings. This is still a commitment, not a verified feature.",
    },
  ],
  learned:
    "Restraint was the strongest lesson. Representation works better when it shapes the content model and the creator process from the start, not when it is added as a surface treatment later. I also learned to say plainly what a prototype that never shipped can and cannot show.",
  nextSteps: [
    {
      title: "Test the prototype with readers",
      body: "Check that readers can tell why a story is worth starting and feel their choices matter.",
    },
    {
      title: "Check the creator model with writers",
      body: "Talk to writers about the framework and compensation idea before treating it as workable.",
    },
    {
      title: "Run an accessibility pass",
      body: "Review contrast, text scaling, targets and motion on the story screens.",
    },
  ],
};
