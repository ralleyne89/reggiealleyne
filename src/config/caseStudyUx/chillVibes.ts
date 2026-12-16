import type { CaseStudyUx } from "./types";

// Source: project archive (portfolioCuration.ts, services/api/projects/chillVibes.ts, src/projects/chill-vibes).
export const chillVibesUx: CaseStudyUx = {
  evidence: "project-archive",
  duration: "Jul 2020 – Sep 2020",
  goal: "Let someone start calm music in a couple of taps and keep it going without touching the player again, with saving that never interrupts playback.",
  responsibilities: [
    "Interaction design",
    "Visual direction",
    "Frontend build",
    "Accessibility",
  ],
  research: {
    summary:
      "I looked at how Spotify handles the queue and saving, and at how newer music libraries lay out their tracks, using Mobbin. That shaped behavior, not brand. The main finding for me was a design choice: make Play the main action and give the session its own queue, so the player knows what comes next.",
    method:
      "Reference review on Mobbin only. The project archive does not keep interview notes or study data, so the persona is a design hypothesis, not a measured persona.",
  },
  painPoints: [
    {
      title: "Playback buried under feeds",
      body: "Large music apps put feeds and recommendations ahead of playing. Play is the primary action and the transport stays in reach on every screen.",
    },
    {
      title: "Managing the player after every track",
      body: "Someone studying or unwinding does not want to pick the next track each time. Playing a track starts a session queue and the next track follows on its own.",
    },
    {
      title: "Saving interrupts listening",
      body: "Save is a separate action from Play, so adding to the library never stops the music.",
    },
    {
      title: "A small catalog has to feel easy",
      body: "The catalog is a fixed set of 61 tracks. Search across title, artist, genre and mood, plus two filters, makes it quick to move through.",
    },
  ],
  personas: [
    {
      name: "Eli",
      descriptor: "Focused listener · Studying, working or unwinding",
      image: {
        src: "/images/personas/chill-vibes-music-player.jpg",
        label: "Eli / Design hypothesis persona",
        note: "A generated portrait for a listener who wants a calm player.",
      },
      goals: [
        "Start a listening session quickly and stay oriented",
        "Avoid extra interface noise",
      ],
      frustrations: [
        "Streaming products bury playback behind feeds, menus and social layers",
        "Competing actions on the screen",
      ],
      problemStatement:
        "Eli is a listener who wants a calm player focused on the music who needs a session that keeps going on its own, with saving that never interrupts it, because large streaming apps turn listening into another busy surface.",
    },
  ],
  journey: {
    note: "The path is short on purpose: open, choose, listen, come back. The transport stays visible the whole way.",
    steps: [
      { title: "Open the player", body: "Arrive at a focused interface where playback is the main task, not a secondary action." },
      { title: "Choose music", body: "Browse enough content to start listening without navigating through a heavy media library." },
      { title: "Control playback", body: "Use clear controls and responsive layout to keep the session comfortable across devices." },
      { title: "Return to listen", body: "Come back for a simple listening experience that does not ask for social engagement first." },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "The player has no analytics yet and no tested sessions, so time to first play is a target, not a result. The next step is a timed session with first-time listeners, using the live guest mode.",
    tasks: [
      "Start music you like without signing in.",
      "Save a track while something else plays, then find it in the library.",
      "Reorder what plays next using the queue, and change repeat.",
      "On a phone, pause, change volume and skip using only the transport.",
    ],
    measures: [
      "Task completion",
      "Errors, such as stopping the music by accident",
      "Time to first audible playback (target: 30 seconds)",
      "Confidence that the session will keep going",
    ],
  },
  accessibility: [
    {
      title: "Labelled keyboard controls",
      body: "The project record lists labelled keyboard controls for playback. Next I would confirm every control has an accessible name in a screen reader pass.",
    },
    {
      title: "Visible focus and managed sheets",
      body: "The record also lists visible focus and focus-managed task sheets on narrow screens. The app code is not in this archive, so Next: verify focus order and returning focus when a sheet closes.",
    },
    {
      title: "Next: contrast on the true-black stage",
      body: "The design uses a true-black stage with one blue for actions. Next I would check text and control contrast against 4.5:1 (SC 1.4.3), and text size on phones.",
    },
  ],
  learned:
    "The quietest version of the player was the one that knew what to do next. Once the queue had its own state, most of the interface could get out of the way. I also learned to leave a number off the page when there is no data behind it.",
  nextSteps: [
    {
      title: "Run a timed first-play test",
      body: "See whether first-time listeners reach audible playback within 30 seconds.",
    },
    {
      title: "Add basic analytics",
      body: "Measure time to first play and how often the queue runs without intervention.",
    },
    {
      title: "Confirm rights and accessibility",
      body: "Confirm rights for every track in the catalog and complete a screen reader and contrast audit.",
    },
  ],
};
