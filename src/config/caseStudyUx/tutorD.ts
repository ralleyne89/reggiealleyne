import type { CaseStudyUx } from "./types";

// Sources: Tutor D project archive (src/services/api/projects/tutorD.ts),
// existing case study copy in portfolioCuration.ts, and the SMS-first
// "TutorD Scholars" Figma file (personas, core flow, wireframes). Tutor D is SMS-first: students receive and
// answer lessons by text; teachers plan, send and track from a web dashboard.
export const tutorDUx: CaseStudyUx = {
  evidence: "project-archive",
  duration: "Feb 2021 – Nov 2021",
  goal: "Let a teacher plan a lesson, send it to students by SMS and see who responded, so students on basic phones or unreliable internet can keep up without logging into a classroom tool.",
  responsibilities: [
    "MVP scoping with the product lead",
    "Teacher persona and journey",
    "Dashboard information architecture",
    "Wireframes and UI",
    "Responsive frontend build",
  ],
  research: {
    summary:
      "I worked with the product lead to define the MVP from teacher feedback gathered during remote learning. Going in, I expected the web dashboard to be the product. The feedback turned that around: many students only had a basic phone or patchy internet, so the lesson itself had to travel by text. The dashboard's job became carrying the complexity for the teacher, so the student side could stay as simple as an SMS thread.",
    method:
      "Teacher feedback during remote learning, shared through the product lead. The project archive doesn't keep interview notes or participant counts, so the personas below are working personas.",
  },
  painPoints: [
    {
      title: "Students without reliable internet",
      body: "Most online learning tools assume a stable connection, a full browser and a student device. SMS became the product requirement, not a fallback channel.",
    },
    {
      title: "No view of who actually responded",
      body: "Teachers were tracking replies by hand across texts and informal messages. The dashboard puts sent work, responses and gaps in one view.",
    },
    {
      title: "Follow-up turns into guesswork",
      body: "Without a clear list of who still needs help, remote follow-up depends on memory. Weekly summaries and progress cards point the teacher to the students to contact next.",
    },
    {
      title: "Too little time between classes",
      body: "Teachers checked in during short breaks. Speed and clarity came first, and the same numbers stack into one column on a phone.",
    },
  ],
  personas: [
    {
      name: "Ms. Carter",
      descriptor: "Remote learning teacher · SMS-first classroom",
      image: {
        file: "02-01-persona-ms-carter-the-remote-learning-teacher",
        label: "Ms. Carter / Working persona",
        note: "The teacher who plans, sends and tracks lessons from one dashboard.",
      },
      goals: [
        "Send assignments students can receive on a basic phone",
        "See who received the work and who replied",
        "Know which students need follow-up today",
      ],
      frustrations: [
        "Classroom tools that assume every student has stable internet",
        "Rebuilding the class workflow by hand each day",
      ],
      problemStatement:
        "Ms. Carter is a remote learning teacher with students on basic phones who needs to send lessons by text and see who responded in one place because the tools her school uses assume a connection many of her students don't have.",
    },
    {
      name: "Maya",
      descriptor: "Ninth-grade student · Basic phone, patchy internet",
      image: {
        file: "02-02-persona-maya-the-ninth-grade-student",
        label: "Maya / Working persona",
        note: "The student who gets lessons and replies by text.",
      },
      goals: [
        "Get the week's work without logging into a website",
        "Reply to her teacher from the phone she has",
      ],
      frustrations: [
        "Learning apps that need a smartphone or a steady connection",
        "Missing work because it only lived in a portal",
      ],
      problemStatement:
        "Maya is a ninth-grade student with a basic phone and unreliable internet who needs her assignments to arrive as text messages because a web portal she can't open means falling behind.",
    },
  ],
  journey: {
    note: "The teacher's loop runs from planning to follow-up. The student only ever sees the SMS step and replies the same way.",
    image: {
      file: "02-05-core-user-flow",
      label: "TutorD / Core user flow",
      note: "Plan → Preview → Send → Reply → Track → Follow up.",
    },
    steps: [
      { title: "Prepare the lesson", body: "Choose the assignment and shape it into a format students can receive on basic phones." },
      { title: "Send by SMS", body: "Deliver the work through the channel students can actually access instead of a full web session." },
      { title: "Track responses", body: "Review completion, gaps and student replies from one teacher-facing view." },
      { title: "Follow up", body: "Use weekly summaries and progress cards to see who still needs a nudge." },
    ],
  },
  wireframes: {
    note: "Wireframes focused on the teacher's side, since that's where the complexity lives. Students never needed a screen beyond their messages.",
    frames: [
      {
        file: "03-03-w02-lesson-planner-create-lesson-desktop",
        label: "W02 / Lesson Planner",
        note: "One form for the whole lesson, with a Send by SMS card that previews the text students will get.",
      },
      {
        file: "03-07-w05-teacher-dashboard-desktop",
        label: "W05 / Teacher Dashboard",
        note: "The SMS responses panel shows who received the lesson, who replied and who needs follow-up.",
      },
      {
        file: "03-13-w07-5-student-dashboard-mobile-390",
        label: "W07.5 / Student Dashboard, 390 px",
        note: "For students with web access, the same lesson thread they already get by text.",
      },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "The MVP was shaped by teacher feedback, but no formal usability study was recorded. If the product continued, I'd run moderated sessions with teachers who teach remotely, plus a short SMS test with students on their own phones.",
    tasks: [
      "Teacher: plan a lesson and send it to one class by SMS.",
      "Teacher: find the three students who haven't replied this week.",
      "Student: receive an assignment by text and send an answer back.",
    ],
    measures: [
      "Time to send a lesson",
      "Correctly identifying who needs follow-up",
      "SMS replies received",
      "Task completion without help",
    ],
  },
  accessibility: [
    {
      title: "Works on the phone students already have",
      body: "SMS removes the need for a smartphone, an app or a steady connection, which is the biggest barrier for this audience.",
    },
    {
      title: "Mobile-friendly teacher view",
      body: "The dashboard stacks into a single column so a teacher can check progress between classes on a phone.",
    },
    {
      title: "Next: contrast and plain-language messages",
      body: "Next I'd check button text against the 4.5:1 contrast minimum (SC 1.4.3) and keep SMS lessons short and plain for students reading on small screens.",
    },
  ],
  learned:
    "Designing for a constraint changed the product. Once SMS was treated as the requirement, the hard part moved to the teacher's dashboard, and the student experience could stay as simple as a text thread. I also learned to scope an MVP around one daily question: who got the work, who replied, and who needs help.",
  nextSteps: [
    {
      title: "Log offline use",
      body: "Record when and how students respond by text so teachers see engagement even without web access.",
    },
    {
      title: "Simple analytics for teachers",
      body: "Turn response data into a short weekly view of who is keeping up and who is slipping.",
    },
    {
      title: "Run a formal study",
      body: "Test the send-and-track loop with remote teachers and students to confirm the dashboard answers their daily questions.",
    },
  ],
};
