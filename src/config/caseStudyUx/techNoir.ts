import type { CaseStudyUx } from "./types";

// Source: project archive (portfolioCuration.ts, services/api/projects/techNoir.ts, src/projects/tech-noir).
// Team project (3 people): Reggie was one of the UX/UI designers who took it from 0 to 1.
export const techNoirUx: CaseStudyUx = {
  evidence: "project-archive",
  duration: "Nov 2016 – Dec 2016",
  goal: "Help style-minded shoppers understand how wearable technology fits into an outfit, so they can discover, learn and buy in one mobile flow without it feeling like a gadget store.",
  responsibilities: [
    "Research synthesis",
    "Mobile commerce flow",
    "Luxury visual system",
    "Prototype testing",
    "Part of a 3-person team from first concept to a shipped app",
  ],
  research: {
    summary:
      "We were a 3-person team, and we started from a simple observation. People knew smartwatches and fitness trackers existed, but many did not know how to wear them with real outfits. The project record describes shopper interviews and surveys on that gap, plus a competitive review of Net-A-Porter, Nordstrom and Farfetch. From that I took one direction: product education had to sit next to the shopping, not in front of it.",
    method:
      "The project archive does not keep interview notes or study data, so I am not reporting findings from them. The persona below is a design hypothesis built from the archived brief and competitive review, not a measured persona.",
  },
  painPoints: [
    {
      title: "Styling uncertainty",
      body: "Shoppers had heard of wearable tech but could not picture it with an outfit. We added How to Wear guides with video and photo examples next to each product.",
    },
    {
      title: "Specs do not explain fit",
      body: "Technical details alone could not show how a connected accessory fits into daily style. Product pages pair details with styling context instead of leading with specifications.",
    },
    {
      title: "Online shopping felt risky",
      body: "The project record says many people preferred to see wearable tech in person first. High-resolution lookbooks, designer pages and a try-on concept gave more to judge before buying.",
    },
    {
      title: "No go-to style reference",
      body: "Fashion has places to look for ideas and wearable tech did not. Editorial content and designer collections gave shoppers a way to browse by style first.",
    },
  ],
  personas: [
    {
      name: "Ari",
      descriptor: "Wearable tech shopper · Style-led explorer",
      image: {
        src: "/images/personas/tech-noir.jpg",
        label: "Ari / Design hypothesis persona",
        note: "A generated portrait for a style-conscious shopper curious about wearable technology.",
      },
      goals: [
        "Explore wearable tech without feeling it belongs only to gadget enthusiasts",
        "See how a connected accessory fits into daily style",
      ],
      frustrations: [
        "The category feels unclear and overly technical",
        "Hard to picture with real outfits",
      ],
      problemStatement:
        "Ari is a style-conscious shopper curious about wearable technology who needs editorial guidance and a way to picture the product in an outfit because fashion cues make sense faster than technical specs.",
    },
  ],
  journey: {
    note: "The path we designed runs from style to purchase: discover, learn, visualize, buy. Education appears at each step without blocking the next one.",
    steps: [
      { title: "Enter through style", body: "Browse collections and editorial cues before digging into the technology underneath." },
      { title: "Learn the fit", body: "Compare product details with styling guidance so the accessory feels understandable." },
      { title: "Preview the look", body: "Use try-on and visual concepts to imagine the wearable in a real outfit." },
      { title: "Decide with confidence", body: "Move toward purchase with enough context to trust both the tech and the aesthetic." },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "The archive does not hold usable study data, so I am not claiming results. The next step is a small moderated test on the current prototype with shoppers who have not bought wearable tech before.",
    tasks: [
      "Find a wearable that suits a given outfit and explain why it fits.",
      "Open a How to Wear guide from a product page and return to the product.",
      "Filter by designer, add a product to the bag and reach checkout.",
    ],
    measures: [
      "Task completion",
      "Errors and wrong turns",
      "Time to complete",
      "Confidence in the choice, rated after each task",
    ],
  },
  accessibility: [
    {
      title: "Next: contrast on the dark interface",
      body: "The monochrome editorial system is dark. Next I would check body text, prices and filter labels against the 4.5:1 contrast minimum (SC 1.4.3).",
    },
    {
      title: "Next: captions and text alternatives for styling video",
      body: "How to Wear relies on video and imagery. Next I would add captions and text descriptions so the guidance does not depend on sight or sound.",
    },
    {
      title: "Next: touch targets and screen reader labels",
      body: "Filters, the try-on control and the bag are mobile controls. Next I would review target size and labels in a screen reader pass. This has not been audited yet.",
    },
  ],
  learned:
    "Product education works best next to the choice it helps someone make. Working as part of a team on a first full product brief taught me to keep one clear path (discover, learn, visualize, buy) while the three of us shaped the screens. I also want to measure whether styling guidance improves understanding before adding personalization or live AR.",
  nextSteps: [
    {
      title: "Run the moderated test",
      body: "Test the discover, learn, buy path with first-time wearable shoppers and record where they hesitate.",
    },
    {
      title: "Measure the styling guidance",
      body: "Compare product understanding with and without How to Wear guides before building more personalization.",
    },
    {
      title: "Audit accessibility",
      body: "Check contrast, video captions, target sizes and labels, then fix what the audit finds.",
    },
  ],
};
