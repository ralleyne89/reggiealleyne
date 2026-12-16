import {
  Eye,
  LayoutDashboard,
  PanelsTopLeft,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ProjectType } from "@/types/project";
import {
  EditorialSection,
  ProjectLightboxModal,
} from "./EditorialProjectLayout";

interface ProjectInterfaceEvidenceProps {
  project: ProjectType;
}

interface ScreenCopy {
  label: string;
  note: string;
  orientation?: "wide" | "tall";
}

interface PlatformScreen {
  src: string;
  label: string;
  note: string;
  orientation: "wide" | "tall";
}

interface InterfaceEvidenceStep {
  icon: LucideIcon;
  label: string;
  body: string;
}

interface InterfaceEvidenceCopy {
  title: string;
  description: string;
  steps: InterfaceEvidenceStep[];
}

const cllctveScreenOrder = [
  "/images/cllctve-profile-rebuilt.jpg",
  "/images/009d9393-dfb9-453e-8811-1f52d78bf7f1.webp",
  "/images/fbb376a0-30ad-4530-8445-159e6767e748.webp",
];

const litmusScreenOrder = [
  "/images/litmus-live-home.webp",
  "/images/litmus-live-assessment.webp",
  "/images/litmus-live-training.webp",
  "/images/litmus-live-certification.webp",
  "/images/litmus-live-pricing.webp",
];

const staybookedScreenOrder = [
  "/images/staybooked/room-optimizer-upload-desktop.png",
  "/images/staybooked/dashboard-overview-desktop.webp",
  "/images/staybooked/auth-sign-in-desktop.png",
];

const screenCopyBySlug: Record<string, Record<string, ScreenCopy>> = {
  "cllctve-platform": {
    "/images/cllctve-profile-rebuilt.jpg": {
      label: "Rebuilt creator profile study",
      note: "This source-project rebuild shows how identity, skills, and recent work could scan for brands. It is an interface study, not a historical production capture.",
    },
    "/images/009d9393-dfb9-453e-8811-1f52d78bf7f1.webp": {
      label: "Creator dashboard",
      note: "The dashboard turns views, connections, activity, and brand opportunities into a reason to return after publishing.",
    },
    "/images/fbb376a0-30ad-4530-8445-159e6767e748.webp": {
      label: "Platform landing page",
      note: "The public page frames CLLCTVE as a creator-to-brand bridge, not just another place to park a portfolio.",
      orientation: "tall",
    },
  },
  "litmus-ai": {
    "/images/litmus-live-home.webp": {
      label: "Homepage",
      note:
        "The homepage positions the assessment as the first step and previews the readiness dashboard users unlock after answering.",
    },
    "/images/litmus-live-assessment.webp": {
      label: "Assessment calibration",
      note:
        "The start screen asks users to choose a level before the test, matching the calibration console and three-option setup.",
    },
    "/images/litmus-live-training.webp": {
      label: "Training hub",
      note:
        "The training hub organizes modules by role, access state, duration, and learning outcomes so recommendations lead somewhere concrete.",
    },
    "/images/litmus-live-certification.webp": {
      label: "Certification catalog",
      note:
        "The catalog shows requirements, skills validated, readiness warnings, and apply states before payment or sign-in.",
    },
    "/images/litmus-live-pricing.webp": {
      label: "Pricing",
      note:
        "The pricing page explains the free, premium, and team paths around training, practice, and certification value.",
    },
  },
  staybooked: {
    "/images/staybooked/room-optimizer-upload-desktop.png": {
      label: "Room optimizer flow",
      note: "Suggestions stay attached to the actual room photos and details, with audit cues that show why something was flagged: the anti-misrepresentation decision in practice.",
    },
    "/images/staybooked/dashboard-overview-desktop.webp": {
      label: "Host workspace",
      note: "The dashboard leads with property readiness and the next highest-leverage fix, so hosts act on one room at a time instead of facing a wall of AI suggestions.",
    },
    "/images/staybooked/auth-sign-in-desktop.png": {
      label: "Account entry",
      note: "Account entry makes the saved-workspace promise clear before a host uploads private property media or returns to recent work.",
    },
  },
  "voc-copilot": {
    "/images/voc-copilot-hero.jpg": {
      label: "Case-study landing",
      note: "The landing opens on the promise in plain words: real reviews in, counted themes out, each one linked to the exact words. The robot guide changes pose as each chapter scrolls in.",
    },
    "/images/voc-copilot-ingest.jpg": {
      label: "Ingest chapter",
      note: "Reviews from the App Store, a CSV or the support inbox land in one pile, and repeats are dropped before anything is counted: 22 in, 2 duplicates, 20 counted.",
    },
    "/images/voc-copilot-themes.jpg": {
      label: "Themes chapter",
      note: "The model tags each review and matching tags become one named theme. Every theme shows its count as N of 20 and the tagged quotes behind it.",
    },
    "/images/voc-copilot-counts.jpg": {
      label: "Counted and cited chapter",
      note: "The guardrail in one line: code computes every number and the model never writes one. A quote only renders when its exact words appear in the stored review.",
    },
  },
};

const excludedScreenSourcesBySlug: Record<string, string[]> = {
  "cllctve-platform": ["/images/cllctve-gen-z-card.webp"],
  "litmus-ai": ["/images/litmus-ai-literacy-card.webp"],
  staybooked: [
    "/images/staybooked/staybooked-ai-optimizer-light-featured-card.webp",
  ],
};

const processSteps = [
  {
    icon: Workflow,
    label: "Prototype the path",
    body:
      "After the strategy was set, the next UX/UI step was turning the creator journey into screens people could react to.",
  },
  {
    icon: PanelsTopLeft,
    label: "Design the real states",
    body:
      "The interface had to cover profile setup, content browsing, community feedback, and brand moments without becoming a copy of older portfolio tools.",
  },
  {
    icon: LayoutDashboard,
    label: "Show the product proof",
    body:
      "The screenshots below make the platform easier to judge: the profile surface, dashboard, and public landing page.",
  },
];

const interfaceEvidenceCopyBySlug: Record<string, InterfaceEvidenceCopy> = {
  motorflow: {
    title: "The service path, on screen.",
    description:
      "Live captures show how Motorflow introduces its offer, guides the AI experience, explains service scope, and carries the owner’s choice into setup.",
    steps: [
      {
        icon: Workflow,
        label: "Start with the shop’s work",
        body: "The homepage connects the offer to calls, inquiries, and follow-up. Owners can explore the service before choosing a plan.",
      },
      {
        icon: PanelsTopLeft,
        label: "Make the AI roles clear",
        body: "Mary introduces a fictional repair-shop intake; Jamie explains Motorflow. The guide makes the conversation change and native call controls visible.",
      },
      {
        icon: Eye,
        label: "Carry the next step forward",
        body: "Plan selection opens the chosen service with its inclusions, costs, and setup steps. Payment and activation are explained separately.",
      },
    ],
  },
  "tech-noir": {
    title: "From discovery to a considered purchase.",
    description:
      "The original mobile screens and the new native reconstruction show how product discovery, styling guidance, and checkout connect. AR try-on remained a concept; the reconstruction simulates that step.",
    steps: [
      {
        icon: Workflow,
        label: "Discover through style",
        body:
          "Designer collections, filters, and editorial stories help shoppers find wearable technology in a fashion context.",
      },
      {
        icon: PanelsTopLeft,
        label: "Learn and visualize",
        body:
          "Product details and How to Wear guides explain the piece before purchase. The new native demonstration includes a labeled visual try-on simulation.",
      },
      {
        icon: Eye,
        label: "Complete the journey",
        body:
          "The archived flow connects product selection to the bag and checkout. The reconstruction completes that path with sample inventory and a locally saved demo order.",
      },
    ],
  },
  "litmus-ai": {
    title: "How the Litmus AI path shows up on screen.",
    description:
      "These screens show the product decisions reviewers should inspect: assessment entry, role-based training, certification readiness, and pricing.",
    steps: [
      {
        icon: Workflow,
        label: "Frame the promise",
        body:
          "The home and pricing pages explain assessment, training, certification, and plan value before sign-in.",
      },
      {
        icon: PanelsTopLeft,
        label: "Reduce test friction",
        body:
          "The assessment start screen keeps level choice, timing, and user expectations clear before the test begins.",
      },
      {
        icon: LayoutDashboard,
        label: "Carry the next step",
        body:
          "Training and certification screens turn the readiness signal into modules, requirements, and account paths.",
      },
    ],
  },
  staybooked: {
    title: "How trust stays visible in the host workflow.",
    description:
      "These screens show the product decisions reviewers should inspect: what the AI flags first, how suggestions stay tied to the real room, and where hosts stay in control.",
    steps: [
      {
        icon: Workflow,
        label: "Prototype the path",
        body:
          "After the strategy was set, the next step was turning the host workflow into screens: connect a listing, see what guests judge first, and act on one fix at a time.",
      },
      {
        icon: PanelsTopLeft,
        label: "Design the real states",
        body:
          "The interface had to cover listing audits, photo review, copy suggestions, and readiness states without letting AI output drift from what the property actually offers.",
      },
      {
        icon: LayoutDashboard,
        label: "Show the product proof",
        body:
          "The screenshots below make the product easier to judge: the room optimizer, the host workspace, and account entry.",
      },
    ],
  },
  "voc-copilot": {
    title: "How the evidence rule shows up on screen.",
    description:
      "These captures come from the live case-study landing. Each chapter walks one step of the pipeline, so reviewers can see where the model works and where code takes over.",
    steps: [
      {
        icon: Workflow,
        label: "Collect before counting",
        body: "Reviews from every source go into one pile, and duplicate reviews are dropped first, so the same review can't inflate a theme twice.",
      },
      {
        icon: PanelsTopLeft,
        label: "Let the model name, not count",
        body: "The model tags each review and names the themes. SQL computes every N of M, so the numbers on screen are never written by the model.",
      },
      {
        icon: Eye,
        label: "Show the words behind each claim",
        body: "Every quote is an exact passage from its stored review, or it is dropped. A PM can open any theme and read the evidence before making a call.",
      },
    ],
  },
};

const compactItems = (items?: string[] | null) =>
  items?.filter(Boolean).map((item) => item.trim()).filter(Boolean) || [];

const unique = (items: string[]) =>
  items.filter((item, index, self) => self.indexOf(item) === index);

const orderScreens = (slug: string | undefined, images: string[]) => {
  if (slug === "cllctve-platform") {
    const ordered = cllctveScreenOrder.filter((image) => images.includes(image));
    return [...ordered, ...images.filter((image) => !ordered.includes(image))];
  }

  if (slug === "litmus-ai") {
    const ordered = litmusScreenOrder.filter((image) => images.includes(image));
    return [...ordered, ...images.filter((image) => !ordered.includes(image))];
  }

  if (slug === "staybooked") {
    const ordered = staybookedScreenOrder.filter((image) =>
      images.includes(image),
    );
    return [...ordered, ...images.filter((image) => !ordered.includes(image))];
  }

  return images;
};

const getScreenCopy = (
  slug: string | undefined,
  src: string,
  index: number,
): ScreenCopy => {
  const projectCopy = slug ? screenCopyBySlug[slug]?.[src] : undefined;

  if (projectCopy) return projectCopy;

  return {
    label: `Interface view ${index + 1}`,
    note: "This product view keeps the interface evidence next to the case-study decisions it supports.",
  };
};

export const getPlatformScreens = (project: ProjectType): PlatformScreen[] => {
  const visualImages =
    project.visuals?.map((visual) => visual.src).filter(Boolean) || [];
  const excludedScreens = project.slug
    ? excludedScreenSourcesBySlug[project.slug] || []
    : [];
  const imageList = unique([
    ...visualImages,
    ...compactItems(project.images),
    project.image,
  ].filter(Boolean)).filter((image) => !excludedScreens.includes(image));

  return orderScreens(project.slug, imageList)
    .slice(0, 6)
    .map((src, index) => {
      const visual = project.visuals?.find((item) => item.src === src);
      const fallbackCopy = getScreenCopy(project.slug, src, index);
      const copy = visual
        ? {
            label: visual.label,
            note: visual.note || fallbackCopy.note,
          }
        : fallbackCopy;

      return {
        src,
        label: copy.label,
        note: copy.note,
        orientation: visual?.orientation || copy.orientation || "wide",
      };
    });
};

const ProjectInterfaceEvidence = ({
  project,
}: ProjectInterfaceEvidenceProps) => {
  const [selectedScreen, setSelectedScreen] = useState<PlatformScreen | null>(
    null,
  );
  const screens = getPlatformScreens(project);
  const copy = project.slug ? interfaceEvidenceCopyBySlug[project.slug] : null;
  const steps = copy?.steps || processSteps;

  if (!screens.length) return null;

  return (
    <EditorialSection
      className="project-interface-evidence border-b border-gray-200"
      contentClassName="max-w-[82rem] px-4 sm:px-6 lg:px-0"
      tone="soft"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(18rem,0.35fr)_minmax(0,1fr)] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.22em] text-primary">
            Interface evidence
          </p>
          <h2 className="font-display text-3xl leading-tight text-gray-950 [text-wrap:balance] sm:text-heading-xl">
            {copy?.title || "How the UX rationale shows up on screen."}
          </h2>
          <p className="mt-5 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            {copy?.description ||
              "These screens show the product decisions reviewers should inspect: profile credibility, return loops, and opportunity discovery."}
          </p>

          <ol className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <li key={step.label} className="grid gap-3 py-5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 bg-white text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="text-sm font-semibold leading-5 text-primary">
                      {step.label}
                    </p>
                  </div>
                  <p className="text-base leading-7 text-gray-700">
                    {step.body}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {screens.map((screen, index) => (
            <button
              key={screen.src}
              type="button"
              data-cursor-label="Inspect"
              className={cn(
                "group min-w-0 overflow-hidden rounded-lg border border-gray-200 bg-white text-left shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                index === 0 && "md:col-span-2",
                index > 0 && index % 2 === 0 && "md:translate-y-8",
              )}
              onClick={() => setSelectedScreen(screen)}
            >
              <span
                className={cn(
                  "relative block overflow-hidden",
                  project.slug === "litmus-ai"
                    ? "bg-slate-100 p-3 sm:p-4"
                    : "bg-gray-950",
                  screen.orientation === "tall"
                    ? "aspect-[3/4]"
                    : "aspect-[16/10]",
                )}
              >
                <img
                  src={screen.src}
                  alt={`${screen.label} interface`}
                  className={cn(
                    "h-full w-full object-contain object-top transition-transform duration-500 group-hover:scale-[1.015]",
                    project.slug === "litmus-ai" &&
                      "rounded-md border border-slate-300 bg-slate-950 shadow-sm",
                  )}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  fetchpriority={index === 0 ? "high" : "auto"}
                  sizes={
                    index === 0
                      ? "(min-width: 1024px) 56rem, 100vw"
                      : "(min-width: 1024px) 28rem, (min-width: 768px) 50vw, 100vw"
                  }
                  onError={(event) => {
                    event.currentTarget.src = "/placeholder.svg";
                  }}
                />
                <span className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-xs font-semibold text-gray-950 opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  View full size
                </span>
              </span>
              <span className="grid gap-2 border-t border-gray-200 p-4">
                <span className="text-base font-semibold leading-6 text-gray-950">
                  {screen.label}
                </span>
                <span className="text-sm leading-6 text-gray-600">
                  {screen.note}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <ProjectLightboxModal
        imageSrc={selectedScreen?.src || null}
        alt={
          selectedScreen
            ? `${selectedScreen.label}, full-size interface view`
            : ""
        }
        onClose={() => setSelectedScreen(null)}
        imageClassName="bg-gray-950"
      />
    </EditorialSection>
  );
};

export default ProjectInterfaceEvidence;
