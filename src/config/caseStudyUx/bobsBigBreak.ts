import type { CaseStudyUx } from "./types";

// Source: project archive (portfolioCuration.ts, services/api/projects/bobsBigBreak.ts, src/projects/bobs-big-break).
export const bobsBigBreakUx: CaseStudyUx = {
  evidence: "project-archive",
  duration: "Oct 2020 – Dec 2020",
  goal: "Give someone a game they can open for a minute, make one good move in, and leave without losing progress.",
  responsibilities: [
    "Game design",
    "Economy design",
    "Character art",
    "Mobile build in Expo and React Native",
  ],
  research: {
    summary:
      "Apple Games, Duolingo, Finch and Structured, seen on Mobbin, shaped four things: reachable navigation, one-step guidance, a single clear reward and a visible save status. From that I set one rule for the game. People play in short, distracted bursts, so the main screen shows one next move and everything else lives on another tab.",
    method:
      "Reference review on Mobbin only. The project archive does not keep interview notes or study data, so the persona is a design hypothesis and pacing is still a guess to test.",
  },
  painPoints: [
    {
      title: "Idle games turn into dashboards",
      body: "Too many numbers fight for attention in a one-minute break. The Hustle screen shows the wallet, income, Bob and one next move, with Crew, Journey and Bag as fixed tabs.",
    },
    {
      title: "The economy arrives too fast",
      body: "Upgrades and feedback can overwhelm a new player. Every purchase shows its price and expected effect before you commit.",
    },
    {
      title: "Lost runs",
      body: "People close the game mid-tap. Saves live on the device, and away earnings are collected when you come back.",
    },
    {
      title: "No reason to return",
      body: "Daily gigs give each session a short goal with a progress bar and a clear reward, and style unlocks show progress on Bob himself.",
    },
  ],
  personas: [
    {
      name: "Drew",
      descriptor: "Short-session player · Casual progress seeker",
      image: {
        src: "/images/personas/bobs-big-break.jpg",
        label: "Drew / Design hypothesis persona",
        note: "A generated portrait for a casual player who wants quick progress.",
      },
      goals: [
        "Help Bob earn, upgrade and feel momentum",
        "Get it without learning a complex system",
      ],
      frustrations: [
        "Idle games feel overwhelming when the economy and upgrades arrive too fast",
        "Feedback that is hard to read in a short session",
      ],
      problemStatement:
        "Drew is a casual player who plays in short sessions who needs a readable loop where tapping, passive income and upgrades make sense in the first minute because short sessions leave only a few seconds of attention.",
    },
  ],
  journey: {
    note: "The loop is built for a minute of play: learn it, spend, watch it grow, come back.",
    steps: [
      { title: "Learn the loop", body: "Click to earn coins and understand the core action without a long tutorial." },
      { title: "Buy upgrades", body: "Turn early earnings into clearer progress through hustles and passive income." },
      { title: "Watch momentum build", body: "See the economy respond so short play sessions still feel productive." },
      { title: "Return for growth", body: "Come back to spend earnings, unlock more progress, and keep Bob moving." },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "The game has not been released to the stores and has no player research, so there are no player numbers. The next step is a short test of pacing with casual players, using the browser build.",
    tasks: [
      "Earn your first coins and say what to do next, without instructions.",
      "Buy one upgrade and explain what it changed.",
      "Close the game mid-session, reopen it and find your progress.",
      "Find today's gig and say what the reward is.",
    ],
    measures: [
      "Task completion",
      "Errors, such as buying the wrong item",
      "Time to first purchase",
      "Confidence that progress was saved",
    ],
  },
  accessibility: [
    {
      title: "Next: readable prices and effects",
      body: "Price and effect text on every row matters most. Next I would check contrast against 4.5:1 (SC 1.4.3) on the warm pale surfaces.",
    },
    {
      title: "Next: do not rely on color alone",
      body: "Affordable and unaffordable upgrades should differ by more than color. This is a design commitment and has not been audited.",
    },
    {
      title: "Next: reachable targets and reduced motion",
      body: "Tabs and the tap target should be easy to hit one-handed, and tap effects should respect reduced-motion settings. Not yet verified in code.",
    },
  ],
  learned:
    "Designing for low attention meant cutting statistics, not adding them. One clear next move kept people tapping better than any number on the screen. I also learned to keep the claims small: it plays, but it has not met real players yet.",
  nextSteps: [
    {
      title: "Test pacing with casual players",
      body: "Watch where first-time players stall or ignore the next move.",
    },
    {
      title: "Add cloud backup",
      body: "Let accounts keep a run across devices, beyond on-device saves.",
    },
    {
      title: "Prepare the store release",
      body: "Run an accessibility pass and finish the store requirements before release.",
    },
  ],
};
