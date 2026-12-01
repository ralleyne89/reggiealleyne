import type { CaseStudyUx } from "./types";

// Source: project archive (portfolioCuration.ts, services/api/projects/prettyPawsGrooming.ts).
export const prettyPawsGroomingUx: CaseStudyUx = {
  evidence: "project-archive",
  duration: "May 2025 – Jul 2025",
  goal: "Help pet owners compare grooming services, check business details and send an appointment request they can trust, from a phone or a desktop.",
  responsibilities: [
    "Public routes",
    "Booking flow",
    "Before and after visuals",
    "Frontend build in Vite and React",
  ],
  research: {
    summary:
      "I started with the details a customer looks for first: where the salon is, how to reach it, when it is open and which services it offers. The strongest signal was the customer path. An owner compares services, checks business details, opens the service that fits their pet and then sends a request. I built the site around that path.",
    method:
      "A review of the salon's original site and the customer path. The project archive does not keep interview notes or study data, so the persona is a design hypothesis, not a measured persona.",
  },
  painPoints: [
    {
      title: "Basic questions are hard to answer",
      body: "Owners want to know what services cost, where the salon is and when it is open. Service categories, detail routes, phone and location access and a policies page answer these.",
    },
    {
      title: "Unclear service details",
      body: "A generic brochure page blurs what each service includes. Each service has its own route that leads into booking with that service preselected.",
    },
    {
      title: "Booking that sounds confirmed",
      body: "A submitted form is not a confirmed appointment. The flow says the request is saved for follow-up and the salon still needs to confirm availability.",
    },
    {
      title: "Claims the source cannot support",
      body: "Merch could not be treated as live commerce before fulfillment was ready. The store surface is paused with an honest launch state.",
    },
  ],
  personas: [
    {
      name: "Tanya",
      descriptor: "Pet owner · Mobile booking",
      image: {
        src: "/images/personas/pretty-paws-grooming.webp",
        label: "Tanya / Design hypothesis persona",
        note: "A generated portrait for a local pet owner comparing groomers.",
      },
      goals: [
        "Choose the right service for the pet",
        "Send a request with confidence that the salon will follow up",
      ],
      frustrations: [
        "Small-business sites blur service details and contact paths",
        "Unclear whether booking is confirmed or only requested",
      ],
      problemStatement:
        "Tanya is a local pet owner comparing grooming services on a phone who needs clear service details and request-based booking language because small-business sites often blur whether an appointment is confirmed or only requested.",
    },
  ],
  journey: {
    note: "The path follows how an owner would actually browse, ending on honest follow-up language.",
    steps: [
      { title: "Compare services", body: "Scan grooming options, policies, and business details before deciding what fits the pet." },
      { title: "Pick a service", body: "Open a service detail page and understand what the appointment request will include." },
      { title: "Request booking", body: "Send contact and appointment details through a form that keeps confirmation language honest." },
      { title: "Wait for follow-up", body: "Leave the site knowing the request was submitted and the salon still needs to confirm availability." },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "No usability sessions have been run on the new site. The next step is a short test with pet owners on their own phones.",
    tasks: [
      "Find the grooming service that fits a given pet and say what it includes.",
      "Send a booking request with that service preselected.",
      "After submitting, say what happens next.",
      "Find the salon's hours and location.",
    ],
    measures: [
      "Task completion",
      "Errors, such as a missed required field",
      "Time to send a request",
      "Confidence about what happens after submitting",
    ],
  },
  accessibility: [
    {
      title: "Next: labelled booking and contact fields",
      body: "Form fields should have visible labels and clear validation messages (SC 3.3.2). The site code is not in this archive, so this is a design commitment and not a verified feature.",
    },
    {
      title: "Next: text over media",
      body: "The site uses local photos and a video poster. Next I would check text over imagery against 4.5:1 contrast (SC 1.4.3) and add text alternatives for the images.",
    },
    {
      title: "Next: motion and keyboard",
      body: "The site uses Framer Motion and GSAP. Next I would confirm reduced-motion settings are respected and that the booking path works by keyboard.",
    },
  ],
  learned:
    "Small-business UX is often about restraint. Make the business feel real, keep the next action obvious, and avoid turning uncertainty into a promise. A request is not a booking, and the interface should say so.",
  nextSteps: [
    {
      title: "Get client approval on copy",
      body: "Confirm service copy and policies with the salon before wider launch.",
    },
    {
      title: "Handle new submissions",
      body: "Add notification handling so new booking and contact requests reach the salon quickly.",
    },
    {
      title: "Test and audit",
      body: "Run the owner test and an accessibility pass, and keep merch quiet until fulfillment is ready.",
    },
  ],
};
