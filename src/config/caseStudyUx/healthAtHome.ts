import type { CaseStudyUx } from "./types";

// Source: "Health@Home - Care Booking Web App - Brand Design" Figma case file (pages 01, 02, 07)
// plus the existing project copy. No external statistics are used.
export const healthAtHomeUx: CaseStudyUx = {
  evidence: "figma-case-file",
  duration: "Apr 2022 – Nov 2022",
  goal: "Help an adult find the right kind of care, see who has a time soon, and book it in one sitting, for themselves or for someone in their family.",
  responsibilities: [
    "Product critique and working personas",
    "Information architecture and core flow",
    "Wireframes, desktop and mobile",
    "Visual direction and design system",
    "States and handoff notes",
    "Frontend build in React",
  ],
  research: {
    summary:
      "I started by reviewing the product's own material: its routes, its copy and its features. The family member switcher and the copy about kids and parents told me who the product was built for, so I shaped two working personas from that. Going in, I assumed search was the main problem. The review pointed at something narrower. Availability was buried inside each result, the care types were easy to confuse, and a few lines on screen promised more than the product did. The design had to put real times in front first and be honest about what happens next.",
    method:
      "Review of the product's own routes, copy and states, plus a look at two public booking products. No interviews or usability sessions have been run, so the personas below are working personas to validate.",
  },
  painPoints: [
    {
      title: "A card without a time is a dead end",
      body: "When availability sits inside a profile, people have to open each doctor to learn who is free. Provider cards and the homepage Next available board show real times as chips you can press.",
    },
    {
      title: "Some people want to call",
      body: "Not everyone wants to book online, and a booking screen that hides the office number pushes them away. Provider cards and profiles keep the phone number visible beside the times.",
    },
    {
      title: "Which kind of care is this?",
      body: "Find a doctor, virtual care and at-home kits can look alike to someone with a rash and no regular doctor. The homepage names five routes with cost and next time, and the Care Concierge suggests a route without diagnosing.",
    },
    {
      title: "Screens that promise too much",
      body: "The booked screen says a confirmation was sent when nothing is sent, and sample reviews read like real ones. These are flagged in the handoff notes with replacement copy so the product only says what it does.",
    },
  ],
  personas: [
    {
      name: "Priya",
      descriptor: "Household organiser · Books care for herself, her son and her father",
      image: {
        file: "02-01-persona-priya-the-household-organiser",
        label: "Priya / Working persona",
        note: "Keeps the family's appointments in her head and her phone's notes.",
      },
      goals: [
        "See who in the household is due for what without phoning three offices",
        "Book the soonest checkup that fits school hours",
        "Cancel and rebook in one clear step when plans change",
      ],
      frustrations: [
        "Appointments scattered across notes, calls and reminders",
        "Rows that do not say whose visit it is",
      ],
      problemStatement:
        "Priya is a parent who books care for herself, her child and her father and who needs one place that shows each person's next step and carries them into booking because she keeps the whole family's care in her head and a missed lab or checkup is hard to spot.",
    },
    {
      name: "Sam",
      descriptor: "Fast-fix adult · Works full time, rarely sees a doctor",
      image: {
        file: "02-02-persona-sam-the-fast-fix-adult",
        label: "Sam / Working persona",
        note: "Has a problem that will not go away and wants it handled today.",
      },
      goals: [
        "Know whether a video visit will do",
        "See the cost and the soonest time before committing",
        "Get a confirmed time in a few taps, without a phone call",
      ],
      frustrations: [
        "No regular doctor to ask",
        "Unclear which care route fits the problem",
      ],
      problemStatement:
        "Sam is a busy adult with no regular doctor who needs to compare a video visit with an in-person one on cost and next time because he wants the problem handled today and will not spend an afternoon working out where to start.",
    },
  ],
  journey: {
    note: "The core flow runs from a search to a visit that can be managed afterward. Real times appear at the compare step, and the Next available board can send someone straight to the details form.",
    image: {
      file: "02-05-core-user-flow",
      label: "Health@Home / Core user flow",
      note: "Search → Compare → Choose → Fill in → Confirm → Manage.",
    },
    steps: [
      { title: "Search", body: "Use the hero search or Find care, with suggestions as you type." },
      { title: "Compare", body: "Read provider cards with rating, distance, price and open times." },
      { title: "Choose", body: "Press a time chip, or open more times for that doctor." },
      { title: "Fill in", body: "Enter name, email and phone. Errors appear per field and nothing typed is lost." },
      { title: "Confirm and manage", body: "See the booked visit, then add it to a calendar or cancel from My appointments." },
    ],
  },
  wireframes: {
    note: "Wireframes followed the core flow: one screen per decision, with the chosen doctor and time carried forward. A mobile frame checks that the same decision still works on a phone.",
    frames: [
      {
        file: "03-03-w02-find-care-desktop",
        label: "W02 / Find care",
        note: "Each result shows price, distance and open times together, so choosing a doctor and a time is one decision.",
      },
      {
        file: "03-04-w03-book-an-appointment-desktop",
        label: "W03 / Book an appointment",
        note: "The doctor's details stay on screen while the patient picks a time and fills in a short, forgiving form.",
      },
      {
        file: "03-18-w15-3-book-an-appointment-mobile-390",
        label: "W15 / Book an appointment, 390 px",
        note: "Profile and form stack on a phone, with time chips wrapping onto more rows.",
      },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "No usability sessions have been run yet. The plan is moderated sessions with five or six people per working persona, including people who book for a child or parent, using the prototype.",
    tasks: [
      "Priya: your father's A1C result came back, find it and book his follow-up for next week.",
      "Sam: you have a rash that has not cleared up, get it looked at as soon as you can.",
      "Both: cancel an appointment, or switch to a family member's record.",
    ],
    measures: [
      "Task completion",
      "Time to a booked slot",
      "Wrong-route rate (picked a care type, then backed out)",
      "Errors on the booking form",
    ],
  },
  accessibility: [
    {
      title: "Labeled fields with their own errors",
      body: "Booking fields have visible labels and per-field error messages that appear after Book is pressed, with a skip link to main content and native checkboxes and radios.",
    },
    {
      title: "Component edges and text contrast",
      body: "Body, muted and link text pass 4.5:1 on their real backgrounds. The input border at 1.47:1 falls short of the 3:1 in WCAG 1.4.11, so the handoff proposes darkening it to #868F95 (3.29:1).",
    },
    {
      title: "Focus and reduced motion",
      body: "Buttons and fields show focus rings and the whole product respects reduced-motion settings. Time chips and cards still need a keyboard check for a visible focus stop.",
    },
  ],
  learned:
    "Putting availability first changed the order of the whole product. Once the time is the first thing a patient sees, search, booking and the hub all become ways to keep that choice intact. I also learned to keep screens honest. A confirmation line or a rating that the product cannot back up is a design problem, not just a copy problem.",
  nextSteps: [
    {
      title: "Run the planned sessions",
      body: "Test the Next available board against a plain search with people booking sample care, and watch where they drop out between choosing a care type and picking a time.",
    },
    {
      title: "Fix the honesty gaps",
      body: "Replace the confirmation line, label or remove the sample reviews and darken the field borders before anything ships to real patients.",
    },
    {
      title: "Decide what the concierge answers",
      body: "Agree what the Care Concierge should and should not say, how it hands off to a person, and who owns that decision.",
    },
  ],
};
