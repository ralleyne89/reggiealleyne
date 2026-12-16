import { ProjectType } from "../../../types/project";

// Sources: ~/Projects/doordash-voc-copilot (brief.md, docs/prd.md, README.md,
// PROGRESS.md). Every number below was measured in that project's own runs;
// nothing is estimated. The public demo board is not published yet, so the
// live link goes to the case-study landing.
export const getVocCopilotProject = (): ProjectType => {
  return {
    id: 20,
    slug: "voc-copilot",
    title: "VoC Copilot – Counted, Cited Themes from Customer Feedback",
    description:
      "An AI copilot that turns messy app reviews or a CSV into counted pain-point themes, verified quotes, churn flags and roadmap calls. The demo dataset is DoorDash's App Store reviews.",
    role: "AI Product Designer & Builder",
    year: "2026",
    duration: "Dec 2026, in progress",
    teamSize: "Solo, with AI agents",
    tags: [
      "AI Product",
      "LLM Evals",
      "TanStack Start",
      "Cloudflare Workers AI",
      "D1 + Drizzle",
      "three.js",
      "Product Strategy",
    ],
    image: "/images/voc-copilot-hero.jpg",
    summary:
      "VoC Copilot is a voice-of-customer tool for any consumer app. A PM connects App Store reviews or pastes a CSV and gets back ranked themes like \"6 of 20 reviews\", each backed by quotes that are string-matched to their source. The model tags and names; code does all the counting. It is project 1 of a four-part AI product portfolio series.",
    problem:
      "Feedback for a consumer app is scattered across app stores, Reddit, Trustpilot and support tickets. PMs and CX leads either read it by hand or skim a sentiment dashboard that says \"users are unhappy\" with no evidence. Many of the loudest complaints are about resolution (refund denials, credit-only outcomes, billing surprises), not features, and they need a different owner.",
    solution:
      "An ingest → tag → cluster → synthesize pipeline with guardrails at every step. Reviews are normalized and deduped, a Workers AI model tags each one (theme, sub-issue, feature vs resolution, churn signal, severity), tags are clustered into named themes, and SQL computes every count. Each quote shown is an exact substring of its stored review, or it is dropped. The PM can merge or split themes, reject a tag, and accept or reject a recommendation, and every edit is logged. Ask VoC answers questions in plain words, but numbers only come from tool results and every claim cites a verified quote.",
    methodologies: [
      "Proto-personas and problem statements",
      "PRD with acceptance criteria per feature",
      "Eval design with a hand-labelled golden set",
      "Failure-mode analysis and guardrails",
      "Model bake-off with an independent judge",
    ],
    process: [
      "Framed the brief around seven signals an AI product should prove: a real user problem, the AI workflow, evals, failure modes, guardrails, a metric and a proof package.",
      "Wrote the PRD (15 P0 features, each with one acceptance criterion), the system architecture and a screen map with every state defined.",
      "Built a reference board and three visual directions, then moved to a warm-paper base with a three.js robot guide for the case-study landing.",
      "Replatformed from Next.js + Netlify to TanStack Start on one Cloudflare Worker (D1, Queues, Workers AI, Gateway sign-in), which removed every API key and secret.",
      "Ran the pipeline on 500 real DoorDash App Store reviews and measured citation accuracy, theme specificity and traceability against the targets.",
      "Ran a model bake-off between Llama 4 Scout and GPT-OSS 120B with an independent judge. Neither met the theme-quality bar yet, so the demo stays unpublished until one does.",
    ],
    deliverables: [
      "Live case-study landing with a scroll-driven three.js robot",
      "Theme board, evidence drawer and recommendations",
      "Human review: merge, split, reject tag, with a review log",
      "Eval page spec: citation, count, specificity, churn precision/recall, traceability",
      "Ask VoC assistant with tool-backed numbers and citations",
      "Connect a source: App Store (any iOS app) and CSV / paste",
      "First-login setup guide for new members",
    ],
    images: [
      "/images/voc-copilot-hero.jpg",
      "/images/voc-copilot-ingest.jpg",
      "/images/voc-copilot-themes.jpg",
      "/images/voc-copilot-counts.jpg",
    ],
    videoUrl: null,
    githubUrl: null,
    liveUrl: "https://voc-copilot.apps.alleynelabs.com/case-study",
    prototypeUrl: null,
    keyAchievements: [
      "Citation accuracy of 98.1% (307 of 313 quotes verified) on a run over 500 real App Store reviews",
      "Every number on the board is computed in SQL; the model never writes a count",
      "Found and fixed live bugs with a regression test for each, including a clustering failure that dumped 412 of 490 reviews into \"Other\"",
      "Held the demo back when theme specificity measured 45% against a 90% target, rather than publishing weak output",
    ],
    technicalHighlights: [
      "TanStack Start (React 19) on one Cloudflare Worker, D1 (SQLite) with Drizzle ORM and Cloudflare Queues",
      "Workers AI: Llama 4 Scout for tagging and synthesis, GPT-OSS 120B as challenger",
      "Quote guardrail: exact substring match against stored source text, unverified quotes never render",
      "Retry-then-keyword fallback when the model fails or returns bad JSON, labelled in the UI",
      "App Store ingest falls back to the browser when Apple blocks Worker requests",
      "three.js robot that changes pose per chapter, with a poster fallback for reduced motion and no-GPU devices",
    ],
  };
};
