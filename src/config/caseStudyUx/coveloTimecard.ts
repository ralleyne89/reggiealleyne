import type { CaseStudyUx } from "./types";

// Source: project archive (portfolioCuration.ts, services/api/projects/coveloTimecard.ts).
export const coveloTimecardUx: CaseStudyUx = {
  evidence: "project-archive",
  duration: "Completed March 2026",
  goal: "Let staff, approvers and operations users work on the same time record in one portal, each with the context and permissions they need.",
  responsibilities: [
    "Product design",
    "Frontend build",
    "Role workflows",
    "Client demo",
  ],
  research: {
    summary:
      "I started with the real operating roles and mapped what each person needs to see before touching a time record. Staff need shift and submission context. Approvers need a review queue. Operations need exception visibility before exports. That mapping led to three role-specific workspaces tied to one record model.",
    method:
      "Workflow mapping from the client engagement. The project archive does not keep interview notes or study data, so the persona is a design hypothesis, not a measured persona.",
  },
  painPoints: [
    {
      title: "Fragmented timekeeping",
      body: "Timecards, exceptions and exports can split across spreadsheets, email and separate tools. One portal keeps submission, review, exceptions and export prep on the same record.",
    },
    {
      title: "Different roles need different context",
      body: "Staff, approvers and operations touch the same record for different reasons. Each role gets its own workspace, with role boundaries kept clear.",
    },
    {
      title: "Unclear ownership of exceptions",
      body: "Separate workflows leave it unclear who owns an approval or exception. The Ops/Admin workspace has an exception queue to resolve blockers before export prep.",
    },
    {
      title: "Daily use must stay simple",
      body: "The product also carries invite-only access, RBAC, district-scoped data and audit history. The daily screens stay focused: today's assignment, clock status and weekly timesheets for staff, a submitted queue for approvers.",
    },
  ],
  personas: [
    {
      name: "Dana",
      descriptor: "Operations lead · District approver",
      image: {
        src: "/images/personas/covelo-timecard-system.webp",
        label: "Dana / Design hypothesis persona",
        note: "A generated portrait for an operations lead coordinating timecards and exports.",
      },
      goals: [
        "Reduce fragmented timekeeping work",
        "Keep review, compliance and export readiness intact",
      ],
      frustrations: [
        "Separate workflows create manual reconciliation",
        "Unclear ownership and risk around exceptions or approvals",
      ],
      problemStatement:
        "Dana is an operations lead coordinating timecards, approvals, exceptions and exports who needs role-specific portals tied to one timecard system and audit history because separate workflows create manual reconciliation and risk.",
    },
  ],
  journey: {
    note: "The record moves from staff submission to approval, exception handling and export prep, with role boundaries kept at each step.",
    steps: [
      { title: "Submit time", body: "Staff enter time and assignment details through a focused submission workflow." },
      { title: "Review approvals", body: "Approvers work through a queue with enough context to approve, reject, or ask for correction." },
      { title: "Resolve exceptions", body: "Operations users identify compliance issues and fix blockers before export prep." },
      { title: "Prepare export", body: "Move approved records toward downstream reporting without losing tenant or role boundaries." },
    ],
  },
  validation: {
    status: "planned",
    intro:
      "I delivered a demo to the client, but the archive has no usability study. The next step is a task-based session with a few staff members, approvers and operations users.",
    tasks: [
      "Staff: enter a week of time and submit it.",
      "Approver: review a submitted week and ask for a correction.",
      "Operations: find an exception, resolve it and see the record ready for export.",
    ],
    measures: [
      "Task completion",
      "Errors, such as acting on the wrong record",
      "Time to complete",
      "Confidence that the record is correct",
    ],
  },
  accessibility: [
    {
      title: "Next: labelled time-entry fields",
      body: "Timesheet and attestation inputs should have visible labels and clear errors (SC 3.3.2). This is a design commitment. The app code is not in this archive, so it has not been verified here.",
    },
    {
      title: "Next: dense tables that work by keyboard",
      body: "Approver and exception queues are table-like. Next I would test keyboard navigation and row action labels.",
    },
    {
      title: "Next: status beyond color",
      body: "Statuses such as submitted, rejected and exception should be readable as text. Not yet audited.",
    },
  ],
  learned:
    "The strongest UX decision was keeping one operational record visible through different role views. That kept the product coherent without making each team rebuild context. Working solo on a client project also taught me to say clearly what a demo does and does not cover.",
  nextSteps: [
    {
      title: "Test each role",
      body: "Run the three task flows with real staff, approvers and operations users.",
    },
    {
      title: "QA roles and exports",
      body: "Add testing around RBAC, exports and exception edge cases before production data.",
    },
    {
      title: "Audit accessibility",
      body: "Check labels, keyboard use of tables and status cues across the three workspaces.",
    },
  ],
};
