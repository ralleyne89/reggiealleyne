import type { ReactNode } from "react";
import {
  Accessibility,
  ArrowUpRight,
  CircleAlert,
  Compass,
  Frame,
  Layers,
  Lightbulb,
  PenTool,
  Target,
  TriangleAlert,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import MarkIcon from "@/components/ui/MarkIcon";
import type { CaseStudyUx, UxImage, UxPersona, UxPoint } from "@/config/caseStudyUx/types";
import SelectionFrame from "./SelectionFrame";
import { uxImageSrc } from "@/config/caseStudyUx/imageSrc";

/**
 * Sections that give each case study the Google UX case study structure:
 * Overview → Understanding the user → Starting the design → Refining the
 * design → Takeaways. Content lives in src/config/caseStudyUx.
 */

/** Chapter icons, in the order of the Google UX case study structure. */
const CHAPTER_ICONS: LucideIcon[] = [Compass, Users, PenTool, Layers, Lightbulb];


type ChapterProps = {
  index: number;
  label: string;
  title: string;
  id: string;
  children: ReactNode;
  tone?: "light" | "dark";
};

/** Big chapter divider. An outlined icon marks each chapter (no numerals). */
export const UxChapter = ({ index, label, title, id, children, tone = "light" }: ChapterProps) => (
  <section
    className={tone === "dark" ? "ux-chapter ux-chapter--dark" : "ux-chapter"}
    aria-labelledby={`${id}-title`}
    data-layer={label}
    id={id}
  >
    <div className="cs-shell ux-chapter__head">
      <MarkIcon
        icon={CHAPTER_ICONS[index] ?? Frame}
        size={96}
        className="ux-chapter__num"
      />
      <div>
        <p className={tone === "dark" ? "cs-eyebrow cs-eyebrow--on-dark" : "cs-eyebrow"}>{label}</p>
        <h2
          id={`${id}-title`}
          className={tone === "dark" ? "cs-h2 cs-h2--on-dark" : "cs-h2"}
          data-cs-reveal
        >
          {title}
        </h2>
      </div>
    </div>
    <span className="ux-chapter__rule" data-ux-rule aria-hidden="true" />
    {children}
  </section>
);

const SubHead = ({ children }: { children: ReactNode }) => (
  <h3 className="ux-subhead" data-cs-reveal>
    {children}
  </h3>
);

const PointGrid = ({ points, icon = Frame }: { points: UxPoint[]; icon?: LucideIcon }) => (
  <ul className="ux-points">
    {points.map((point) => (
      <li key={point.title} className="ux-point" data-cs-reveal>
        <MarkIcon icon={icon} size={18} className="cs-index" />
        <h4 className="ux-point__title">{point.title}</h4>
        <p className="ux-point__body">{point.body}</p>
      </li>
    ))}
  </ul>
);

const Figure = ({
  slug,
  image,
  variant,
}: {
  slug: string;
  image: UxImage;
  variant: "persona" | "wide" | "tall";
}) => {
  const src = uxImageSrc(slug, image);
  if (!src) return null;
  return (
    <figure className={`ux-figure ux-figure--${variant}`} data-cs-reveal>
      <SelectionFrame label={image.label}>
        <a href={src} target="_blank" rel="noopener noreferrer" className="ux-figure__frame">
          <img src={src} alt={`${image.label}: ${image.note}`} loading="lazy" decoding="async" />
          <span className="sr-only">Open full size image (opens in a new tab)</span>
        </a>
      </SelectionFrame>
      <figcaption>{image.note}</figcaption>
    </figure>
  );
};

/* ---------------------------------------------------------------- */
/* 01 Overview                                                       */
/* ---------------------------------------------------------------- */

export const UxOverview = ({
  ux,
  problem,
  role,
  index,
}: {
  ux: CaseStudyUx;
  problem?: string;
  role?: string;
  index: number;
}) => (
  <UxChapter index={index} id="ux-overview" label="Project overview" title="The problem, the goal, my part.">
    <div className="cs-shell ux-overview">
      {problem ? (
        <div className="cs-brief__item" data-cs-reveal>
          <MarkIcon icon={CircleAlert} className="cs-index" />
          <h3 className="cs-brief__label">The problem</h3>
          <p className="cs-brief__body">{problem}</p>
        </div>
      ) : null}
      <div className="cs-brief__item" data-cs-reveal>
        <MarkIcon icon={Target} className="cs-index" />
        <h3 className="cs-brief__label">The goal</h3>
        <p className="cs-brief__body">{ux.goal}</p>
      </div>
      <div className="cs-brief__item" data-cs-reveal>
        <MarkIcon icon={UserRound} className="cs-index" />
        <h3 className="cs-brief__label">My role</h3>
        {role ? <p className="cs-brief__body">{role}</p> : null}
        <ul className="ux-tags" aria-label="Responsibilities">
          {ux.responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  </UxChapter>
);

/* ---------------------------------------------------------------- */
/* 02 Understanding the user                                         */
/* ---------------------------------------------------------------- */

const PersonaCard = ({ slug, persona }: { slug: string; persona: UxPersona }) => {
  const src = persona.image ? uxImageSrc(slug, persona.image) : "";
  const isPortrait = Boolean(persona.image?.src && !persona.image.file);
  return (
    <article className="ux-persona" data-cs-reveal>
      {src ? (
        <div className={isPortrait ? "ux-persona__portrait" : "ux-persona__board"}>
          <SelectionFrame label={persona.image?.label || persona.name}>
            <img
              src={src}
              alt={persona.image ? `${persona.image.label}: ${persona.image.note}` : ""}
              loading="lazy"
              decoding="async"
            />
          </SelectionFrame>
        </div>
      ) : null}
      <div className="ux-persona__body">
        <p className="cs-eyebrow">Persona</p>
        <h4 className="ux-persona__name">{persona.name}</h4>
        <p className="ux-persona__descriptor">{persona.descriptor}</p>
        <div className="ux-persona__lists">
          <div>
            <h5>Goals</h5>
            <ul>
              {persona.goals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Frustrations</h5>
            <ul>
              {persona.frustrations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <blockquote className="ux-problem">
          <p className="ux-problem__label">Problem statement</p>
          <p>{persona.problemStatement}</p>
        </blockquote>
      </div>
    </article>
  );
};

export const UxUnderstanding = ({
  slug,
  ux,
  index,
}: {
  slug: string;
  ux: CaseStudyUx;
  index: number;
}) => (
  <UxChapter index={index} id="ux-research" label="Understanding the user" title="Who it's for, and what gets in their way.">
    <div className="cs-shell ux-block">
      <SubHead>User research</SubHead>
      <div className="ux-research" data-cs-reveal>
        <p className="ux-lede">{ux.research.summary}</p>
        <p className="ux-method">
          <span>Method</span>
          {ux.research.method}
        </p>
      </div>
    </div>

    <div className="cs-shell ux-block">
      <SubHead>Pain points</SubHead>
      <PointGrid points={ux.painPoints} icon={TriangleAlert} />
    </div>

    <div className="cs-shell ux-block">
      <SubHead>{ux.personas.length > 1 ? "Personas" : "Persona"}</SubHead>
      <div className="ux-personas">
        {ux.personas.map((persona) => (
          <PersonaCard key={persona.name} slug={slug} persona={persona} />
        ))}
      </div>
    </div>

    <div className="cs-shell cs-shell--wide ux-block">
      <SubHead>User journey map</SubHead>
      <p className="ux-note" data-cs-reveal>
        {ux.journey.note}
      </p>
      <ol className="ux-journey" data-ux-journey>
        <span className="ux-journey__line" data-ux-line aria-hidden="true" />
        {ux.journey.steps.map((step, stepIndex) => (
          <li key={step.title} className="ux-journey__step" data-cs-reveal>
            <span className="ux-journey__dot" aria-hidden="true">
              {stepIndex + 1}
            </span>
            <h4>{step.title}</h4>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
      {ux.journey.image ? <Figure slug={slug} image={ux.journey.image} variant="wide" /> : null}
    </div>
  </UxChapter>
);

/* ---------------------------------------------------------------- */
/* 03 Starting the design                                            */
/* ---------------------------------------------------------------- */

export const UxStarting = ({ slug, ux, index }: { slug: string; ux: CaseStudyUx; index: number }) => (
  <UxChapter index={index} id="ux-starting" label="Starting the design" title="Wireframes first, then a plan to test them.">
    {ux.wireframes?.frames.length ? (
      <div className="cs-shell cs-shell--wide ux-block">
        <SubHead>Wireframes</SubHead>
        <p className="ux-note" data-cs-reveal>
          {ux.wireframes.note}
        </p>
        <div className="ux-wireframes">
          {ux.wireframes.frames.map((frame) => (
            <Figure key={frame.label} slug={slug} image={frame} variant="tall" />
          ))}
        </div>
      </div>
    ) : null}

    <div className="cs-shell ux-block">
      <SubHead>{ux.validation.status === "completed" ? "Usability study" : "Validation plan"}</SubHead>
      <div className="ux-validation" data-cs-reveal>
        <p className="ux-validation__status">
          {ux.validation.status === "completed" ? "Study completed" : "Planned · not yet run"}
        </p>
        <p className="ux-lede">{ux.validation.intro}</p>
        <div className="ux-validation__cols">
          <div>
            <h4>Tasks to observe</h4>
            <ol>
              {ux.validation.tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ol>
          </div>
          <div>
            <h4>What we'll measure</h4>
            <ul>
              {ux.validation.measures.map((measure) => (
                <li key={measure}>{measure}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </UxChapter>
);

/* ---------------------------------------------------------------- */
/* 04 Refining the design: accessibility (mockups + prototype are    */
/* rendered by the page between the chapter head and this block)     */
/* ---------------------------------------------------------------- */

export const UxAccessibility = ({ ux }: { ux: CaseStudyUx }) => (
  <div className="cs-shell ux-block">
    <SubHead>Accessibility considerations</SubHead>
    <PointGrid points={ux.accessibility} icon={Accessibility} />
  </div>
);

export const UxPrototypeLink = ({ href, label }: { href: string; label: string }) => (
  <div className="cs-shell ux-block">
    <SubHead>High-fidelity prototype</SubHead>
    <p className="ux-note" data-cs-reveal>
      The coded product is the high-fidelity prototype. Open it and try the flows above.
    </p>
    <a href={href} target="_blank" rel="noopener noreferrer" className="ux-button" data-cs-reveal>
      {label}
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </a>
  </div>
);

/* ---------------------------------------------------------------- */
/* 05 Takeaways (rendered inside the dark proof band)                */
/* ---------------------------------------------------------------- */

export const UxNextSteps = ({ ux }: { ux: CaseStudyUx }) => (
  <div className="ux-next" data-cs-reveal>
    <h3 className="ux-next__title">Next steps</h3>
    <ul className="ux-next__list">
      {ux.nextSteps.map((step) => (
        <li key={step.title}>
          <MarkIcon icon={ArrowUpRight} size={18} className="cs-index" />
          <h4>{step.title}</h4>
          <p>{step.body}</p>
        </li>
      ))}
    </ul>
  </div>
);
