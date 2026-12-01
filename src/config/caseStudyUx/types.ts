/**
 * Case study content that follows the Google UX Design Certificate case
 * study structure: overview, understanding the user, starting the design,
 * refining the design, takeaways.
 *
 * Every line must trace to a source: the project's Figma case file, its
 * repo, or the existing case study copy. Research that was not run is not
 * reported as findings — a study that has only been planned uses
 * validation.status = "planned".
 */

/** An image from the project's Figma export or its existing screens. */
export interface UxImage {
  /** File stem under /images/figma-canvas/<slug>/ (Figma-backed projects). */
  file?: string;
  /** Direct public path, e.g. an existing project screen. Used when `file` is absent. */
  src?: string;
  label: string;
  note: string;
}

export interface UxPersona {
  name: string;
  /** e.g. "Owner-manager · Independent auto repair shop" */
  descriptor: string;
  image?: UxImage;
  goals: string[];
  frustrations: string[];
  /** "[Name] is a [characteristics] who needs [need] because [insight]." */
  problemStatement: string;
}

export interface UxPoint {
  title: string;
  body: string;
}

export interface CaseStudyUx {
  /** Where the content came from. */
  evidence: "figma-case-file" | "project-archive";
  /** e.g. "Oct 2026 – Nov 2026". Omit when unknown; the year is shown instead. */
  duration?: string;
  goal: string;
  responsibilities: string[];
  research: {
    /** What kind of research was done and what it found, in a short paragraph. */
    summary: string;
    /** One honest line on method and limits. */
    method: string;
  };
  /** 3–4 pain points, each tied to a design response. */
  painPoints: UxPoint[];
  /** 1–2 personas. */
  personas: UxPersona[];
  journey: {
    note: string;
    image?: UxImage;
    steps: UxPoint[];
  };
  /** 2–3 wireframes with the thinking behind them. */
  wireframes?: {
    note: string;
    frames: UxImage[];
  };
  validation: {
    status: "planned" | "completed";
    intro: string;
    tasks: string[];
    measures: string[];
  };
  /** 3 accessibility considerations. */
  accessibility: UxPoint[];
  learned: string;
  /** 3 next steps. */
  nextSteps: UxPoint[];
}
