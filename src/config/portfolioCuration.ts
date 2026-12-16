import type { ProjectType } from "@/types/project";
import {
  motorflowBrief,
  motorflowImpact,
  motorflowJourney,
  motorflowNarrative,
  motorflowPresentation,
  motorflowTldr,
} from "./motorflowCaseStudy";

export type FeaturedProjectSlug =
  | "motorflow"
  | "health-at-home"
  | "litmus-ai"
  | "cllctve-platform";

export interface FeaturedProjectConfig {
  slug: FeaturedProjectSlug;
  featuredTitle: string;
  eyebrow: string;
  impactSummary: string;
  reviewerSignal: string;
}

export interface CaseStudyBrief {
  audience: string;
  constraint: string;
  coreDecision: string;
  evidence: string;
  artifacts: string[];
}

export interface CaseStudyTldr {
  role: string;
  problem: string;
  decision?: string;
  outcome: string;
  tools: string[];
  owned: string[];
  /** Quantified proof points. Only populate with real, verifiable numbers. */
  metrics?: CaseStudyMetric[];
}

export type CaseStudyProcessArtifactType =
  | "sitemap"
  | "user-flow"
  | "wireframe";

export interface CaseStudyProcessArtifact {
  type: CaseStudyProcessArtifactType;
  title: string;
  image: string;
  alt: string;
  insight: string;
  connectsPersonaNeedTo: string;
}

export type CaseStudyMetricKind =
  | "measured-outcome"
  | "delivery-fact"
  | "design-target"
  | "product-guardrail"
  | "future-measure";

export interface CaseStudyMetric {
  value: string;
  label: string;
  kind?: CaseStudyMetricKind;
  context?: string;
}

export type CaseStudyImpactFraming =
  | "measured-outcomes"
  | "mvp-proof"
  | "measurement-plan";

export interface CaseStudyImpact {
  title: string;
  summary: string;
  framing?: CaseStudyImpactFraming;
  metrics: CaseStudyMetric[];
  notes: string[];
}

export type CaseStudyChapterKey =
  | "glance"
  | "overview"
  | "audience"
  | "process"
  | "artifacts"
  | "evidence"
  | "impact";

export type CaseStudyPresentationVariant =
  | "outcome-led"
  | "assessment-led"
  | "service-led"
  | "trust-led";

export interface CaseStudyPresentation {
  variant: CaseStudyPresentationVariant;
  audienceEyebrow: string;
  audienceTitle: string;
  audienceDescription: string;
  evidenceBasis: string;
  teamContext: string;
  limitation: string;
  validationQuestions: string[];
  chapterOrder: CaseStudyChapterKey[];
  chapterLabels: Partial<Record<CaseStudyChapterKey, string>>;
}

export interface CaseStudyNarrative {
  hook: string;
  setup: string;
  research: string;
  constraint: string;
  decision: string;
  build: string;
  proof: string;
  reflection: string;
}

export type CaseStudyNarrativeSlug =
  | "motorflow"
  | "cllctve-platform"
  | "tutor-d"
  | "tech-noir"
  | "wristband"
  | "symptom-checkr"
  | "litmus-ai"
  | "staybooked"
  | "covelo-timecard-system"
  | "pretty-paws-grooming"
  | "helm"
  | "glam-house"
  | "scent-stack"
  | "health-at-home"
  | "chill-vibes-music-player"
  | "bobs-big-break";

export interface ProjectPersonaSnapshot {
  role: string;
  context: string;
  goal: string;
  friction: string;
  need: string;
}

export interface ProjectJourneyStep {
  label: string;
  description: string;
}

export interface ProjectPersonaJourney {
  persona: ProjectPersonaSnapshot;
  journey: ProjectJourneyStep[];
}

export type ProjectPersonaJourneySlug =
  | "motorflow"
  | "cllctve-platform"
  | "tutor-d"
  | "tech-noir"
  | "doggy-date"
  | "improv-learning"
  | "wristband"
  | "chill-vibes-music-player"
  | "bobs-big-break"
  | "symptom-checkr"
  | "litmus-ai"
  | "scent-stack"
  | "staybooked"
  | "covelo-timecard-system"
  | "pretty-paws-grooming"
  | "voc-copilot";

export interface ProjectPersonaProfileDetail {
  label: string;
  value: string;
}

export interface ProjectPersonaAttribute {
  label: string;
  score: number;
}

export interface ProjectPersonaTheme {
  background: string;
  panel: string;
  line: string;
  ink: string;
  muted: string;
  accent: string;
  shadow: string;
}

export interface ProjectPersonaProfile {
  name: string;
  title: string;
  image: string;
  imageAlt: string;
  theme: ProjectPersonaTheme;
  about: ProjectPersonaProfileDetail[];
  attributes: ProjectPersonaAttribute[];
}

export interface HomepageProofMetric {
  value: string;
  label: string;
  description: string;
  href: string;
}

export const featuredProjectConfig: FeaturedProjectConfig[] = [
  {
    slug: "motorflow",
    featuredTitle: "Motorflow",
    eyebrow: "AI services / live website",
    impactSummary:
      "A website and AI service experience that connects calls, bookings, and customer follow-up for independent auto repair shops.",
    reviewerSignal:
      "Shows one connected service path with clear AI roles, visible costs, and an explicit step before activation.",
  },
  {
    slug: "health-at-home",
    featuredTitle: "Health@Home",
    eyebrow: "Healthcare / care booking",
    impactSummary:
      "A care booking web app that leads with the next open visit times, so finding a doctor and booking happen in one move.",
    reviewerSignal:
      "Shows how one signature idea, availability first, can reorder search, booking, and a family's care hub.",
  },
  {
    slug: "litmus-ai",
    featuredTitle: "Litmus AI",
    eyebrow: "AI education / assessment",
    impactSummary:
      "An AI literacy product that starts with a short assessment, then routes people to the training, certification, or team view that fits the result.",
    reviewerSignal:
      "Shows how a short assessment can stay honest about what it measures while still leading to a clear next step.",
  },
  {
    slug: "cllctve-platform",
    featuredTitle: "CLLCTVE",
    eyebrow: "Creator platform / web app",
    impactSummary:
      "A creator portfolio platform with accounts, saved portfolios, and a portfolio creators can customize.",
    reviewerSignal:
      "Shows an audit turned into requirements, a brand kept intact, and a product that only says what is true about its state.",
  },
];

export const featuredProjectSlugs = featuredProjectConfig.map(
  (project) => project.slug,
);

export const caseStudyPresentations: Partial<
  Record<string, CaseStudyPresentation>
> = {
  motorflow: motorflowPresentation,
  "litmus-ai": {
    variant: "assessment-led",
    audienceEyebrow: "Validation plan",
    audienceTitle: "Assessment assumptions to test",
    audienceDescription:
      "The MVP proves the assessment path works as a product. User outcomes still need a measured study.",
    evidenceBasis:
      "The shipped product supports level selection, a 15-question assessment, five readiness domains, recommendations, training, certification, billing, and admin review.",
    teamContext:
      "I designed and built the MVP as a solo UX/UI and frontend project.",
    limitation:
      "No verified participant sample or completion-rate dataset is available, so the five-minute duration remains a design target rather than a measured outcome.",
    validationQuestions: [
      "How many learners finish the assessment after starting it?",
      "Do learners understand why the result leads to a specific training path?",
    ],
    chapterOrder: [
      "glance",
      "overview",
      "audience",
      "process",
      "artifacts",
      "evidence",
      "impact",
    ],
    chapterLabels: {
      glance: "Details",
      overview: "Assessment",
      audience: "Validation",
      process: "Decisions",
      artifacts: "Artifacts",
      evidence: "Interface",
      impact: "Next measures",
    },
  },
  staybooked: {
    variant: "trust-led",
    audienceEyebrow: "Working assumptions",
    audienceTitle: "Host needs to validate",
    audienceDescription:
      "The MVP starts with a host workflow hypothesis and makes the riskiest trust decisions inspectable.",
    evidenceBasis:
      "The product includes a marketing page, account entry, host dashboard, and room optimizer tied to real property photos and details.",
    teamContext:
      "I designed and built the MVP as a solo UX/UI and frontend project.",
    limitation:
      "No host interviews or external usability sessions are documented, so this section labels assumptions instead of presenting a fictional research participant.",
    validationQuestions: [
      "Can a host understand why the optimizer flagged a room?",
      "Will hosts accept, revise, or reject suggestions before updating a live listing?",
    ],
    chapterOrder: [
      "glance",
      "overview",
      "audience",
      "evidence",
      "process",
      "artifacts",
      "impact",
    ],
    chapterLabels: {
      glance: "Details",
      overview: "Trust problem",
      audience: "Assumptions",
      evidence: "Interface",
      process: "Decisions",
      artifacts: "Artifacts",
      impact: "Next measures",
    },
  },
};

export const homepageProofMetrics: HomepageProofMetric[] = [
  {
    value: "5 domains",
    label: "Readiness assessment",
    description:
      "Litmus AI connects a 15-question assessment to recommendations, certification, admin, and subscription plans.",
    href: "/project/litmus-ai",
  },
  {
    value: "3 layouts",
    label: "Customizable portfolio",
    description:
      "CLLCTVE gives creators guided control over layout, canvas, accent, and type instead of a freeform page builder.",
    href: "/project/cllctve-platform",
  },
  {
    value: "Audit to fix",
    label: "Grounded host workflow",
    description:
      "Staybooked keeps room suggestions tied to real property photos and details before a host updates a listing.",
    href: "/project/staybooked",
  },
];

export const caseStudyBriefs: Partial<
  Record<FeaturedProjectSlug | string, CaseStudyBrief>
> = {
  motorflow: motorflowBrief,
  "litmus-ai": {
    audience:
      "Students, professionals, and teams who need a credible AI literacy baseline before choosing training.",
    constraint:
      "The test had to stay short enough for busy users while still producing learning signals a team could trust.",
    coreDecision:
      "Start with a level-based assessment, then route people into the training, certification, or team view that matched what they missed.",
    evidence:
      "Shipped an MVP with assessment, role-aware recommendations, progress tracking, certification, billing, and admin visibility.",
    artifacts: [
      "Level-based assessment flow",
      "Results and recommendations",
      "Training, certificate, and billing paths",
    ],
  },
  "staybooked": {
    audience:
      "Independent Airbnb and short-term rental hosts tuning photos, copy, amenities, and trust cues before guests decide.",
    constraint:
      "The product needed to make AI output feel practical and believable without encouraging deceptive listing visuals.",
    coreDecision:
      "Build around first impressions: room photos, titles, opening copy, amenities, and audit cues.",
    evidence:
      "The MVP connects account entry, a saved host dashboard, and a room optimizer that keeps suggestions attached to real property evidence.",
    artifacts: [
      "Marketing homepage",
      "Room optimizer upload flow",
      "Dashboard and auth screens",
    ],
  },
  "symptom-checkr": {
    audience:
      "People checking symptoms online who need guidance that is clear, cautious, and easy to question.",
    constraint:
      "The product needed to explain uncertainty without making a stressful health flow harder to scan.",
    coreDecision:
      "Show confidence levels, source links, and plain-language reasoning instead of hiding the logic behind a simple answer.",
    evidence:
      "The concept maps how confidence, sources, and saved reports could make symptom guidance easier to evaluate.",
    artifacts: [
      "AI assessment UI",
      "Confidence and citation patterns",
      "Saved reports and follow-up flow",
    ],
  },
  "covelo-timecard-system": {
    audience:
      "Staff, approvers, and operations teams coordinating workforce time, assignments, exceptions, and exports across district-scoped environments.",
    constraint:
      "The product had to unify fragmented timekeeping and compliance workflows without weakening role boundaries, audit history, or tenant isolation.",
    coreDecision:
      "Anchor the MVP around three portals: staff submission, approver review, and operations exception management.",
    evidence:
      "Completed as a solo client project in March 2026 with a deployed demo, Figma-led product design, role-based workflows, invite-only access, and Postgres-oriented contracts.",
    artifacts: [
      "Staff dashboard and timesheet workflow",
      "Approver queue and review workflow",
      "Ops exception and export surfaces",
    ],
  },
  "pretty-paws-grooming": {
    audience:
      "Pet owners in Little Rock who need to compare grooming services, check business details, and request an appointment quickly.",
    constraint:
      "The website had to feel polished and trustworthy while keeping every claim tied to confirmed salon facts and every booking request clearly pending.",
    coreDecision:
      "Use service detail routes and a request-based booking flow instead of a generic brochure page or instant-confirmation promise.",
    evidence:
      "The source project includes a Vite/React app, service and booking routes, Supabase booking/contact submissions, local media, Netlify configuration, and a live Netlify deployment.",
    artifacts: [
      "Public salon homepage",
      "Services hub and booking flow",
      "Before-and-after page screenshots",
    ],
  },
};

export const caseStudyNarratives: Record<
  CaseStudyNarrativeSlug,
  CaseStudyNarrative
> = {
  motorflow: motorflowNarrative,
  "scent-stack": {
    hook:
      "ScentStack answers the question a perfume shopper actually types: what smells like this, for less?",
    setup:
      "It is a dupe finder with 1,691 original-to-dupe pairs covering 922 perfumes. The first version worked, but it looked like a template and buried the one thing people came for. I redesigned and rebuilt it as a showpiece that is still quick to use.",
    research:
      "The Figma file holds the research brief, an assumptions register, the sources, and a competitive review. The two personas, the dupe hunter and the curious hobbyist, are assumptions, and there is no analytics baseline yet.",
    constraint:
      "The data set the limits. Only about one pair in eight comes with scent notes, most pairs share the same similarity line, and I own no bottle photography. The interface could not lean on rich descriptions, so it had to lean on what every pair does have: two prices.",
    decision:
      "I made the price gap the loudest thing on the page and built everything else from one idea, the stack. A perfume is three layers, the product is called a stack, and what you save is your stack. Each scent family gets its own colour, and the badge with the saving sits on every comparison.",
    build:
      "I rebuilt the app in React with a search palette, A–Z browse, brand and fragrance pages, the pair comparison, the stack, a finder quiz, Dream Lab, and Layering Lab, in light and dark. The home page carries a three.js bottle made of three layers, and the two labs call open language and vision models.",
    proof:
      "The redesign is live. Across the 1,661 pairs with both prices, the median dupe costs 82% less than its original. There is no analytics yet, so how often visitors open a comparison is unmeasured.",
    reflection:
      "Thin data pushed the design toward honesty. When most rows cannot describe a scent, the page should say what it knows for certain, which is the price, and let the labs do the describing.",
  },
  helm: {
    hook:
      "Helm began with one discomfort: an AI agent that can send, spend, and publish needs a moment where a person says yes.",
    setup:
      "Helm is an AI workforce for solo operators. You describe an outcome, a Lead agent turns it into a plan and staffs specialists, and each specialist works on its own cloud computer. The interface had to make that much parallel activity readable and stoppable.",
    research:
      "The Figma file holds the research brief, an assumptions register, a source list, and a competitive review. There is no participant study yet, so the two personas are working assumptions, and the presentation ends with a slide on what is not proven.",
    constraint:
      "I wanted the product to feel like a 16-bit game, and it still had to be a tool someone trusts with their inbox and their budget. The game layer could not make the work harder to read, and it needed one switch to turn it off.",
    decision:
      "I built the product around the decision box. In a role-playing game the action stops and a dialog asks you to choose; Helm's approvals are that dialog. The shell stays quiet and dark, pixel treatment goes only to what is alive, and amber is reserved for things waiting on you.",
    build:
      "I designed and built the landing page and the cockpit in Next.js: the Board with its four quest states, HQ, Party, Loot, Patrols, billing, and settings. The public preview plays a scripted crew in the browser so the flow can be judged without live agents.",
    proof:
      "What exists today is a public preview, a pricing page with three plans, and a Figma file that runs from research through components to core screens. Helm has no paying customers yet, so activation and retention are unmeasured.",
    reflection:
      "Designing oversight first changed the order of everything else. Once the approval moment was fixed, levels, trust tiers, and the HQ view became ways to explain how much an agent can do without asking.",
  },
  "glam-house": {
    hook:
      "Danea Forte's clients had to book in one place, shop in another and find her through Instagram. Glam House of Forte needed one front door.",
    setup:
      "Danea is a licensed cosmetologist in Redondo Beach. She does silk presses, sew-ins, colour and custom wigs by appointment, and sells Raw Indian hair, custom wigs and accessories. I designed and built a custom Shopify theme that puts appointments, the store and memberships on one site she can run herself.",
    research:
      "I did desk research and a product audit: 13 sources, from shopper surveys and WCAG 2.2 to California's auto-renewal rules and Shopify and Acuity policy. Each of the 10 findings has a design response and a limit. Nobody was interviewed and no usability test has been run, so the returning client and the owner are working personas.",
    constraint:
      "Three systems sit behind the site. Shopify owns checkout, Acuity owns the calendar, deposits and memberships, and Danea edits everything else herself. The theme could not hide those hand-offs, and nothing could live in code that she needs to change.",
    decision:
      "Put the rule next to the action. The deposit and 48 hour rule sit above the calendar, the renewal terms sit above the plan buttons, and the wig builder shows the exact price as she chooses. Every price, plan link and policy lives in an editable section.",
    build:
      "I built the theme in Liquid, CSS and vanilla JS: home, collections, products, an eight-step custom wig builder, the bag, Book with Acuity embedded, Memberships and a member guide. Then I rebuilt every screen in Figma as a component library. After Danea's review on 2 Dec 2026, I built all five of her changes into the theme by 8 Dec.",
    proof:
      "The theme is live on Danea's Shopify store at glamhouseofforte.com. It passed Shopify theme-check on 29 Nov 2026, before the December update. Nothing is measured yet: no usability test, no analytics, no accessibility audit and no cost comparison.",
    reflection:
      "Her five review points did more for the site than any desk source. I kept them marked as untested anyway, because one owner's view is a question to put to her clients, not an answer.",
  },
  "cllctve-platform": {
    hook:
      "CLLCTVE is a creator portfolio platform for publishing work and finding people to make things with. An audit of the existing app showed that most of what looked finished was a simulation.",
    setup:
      "CLLCTVE helps creators publish work, find other creators, and receive collaboration requests. I worked on it as UX/UI designer and frontend engineer, and treated it as a real product: verified accounts, saved portfolios, and requests that actually arrive.",
    research:
      "I started with an audit of the existing app, 15 findings in all, then desk research: portfolio creation in Contra and Vimeo, project pages in Behance, Adobe Portfolio's documentation, and two Awwwards portfolio case studies. These are observations from published products, not interviews. The two personas in the Figma file are working assumptions.",
    constraint:
      "Two limits shaped the work. The brand had to stay recognisably CLLCTVE, so the pink, orange, and charcoal come from the original site's stylesheet. And nothing could claim more than it does: no old traction numbers as proof, no sample creators presented as real users, and no success message before something is saved.",
    decision:
      "I put the work first and kept the workspace quiet. The homepage leads with one statement and a stack of work. Inside, a creator gets guided control over their portfolio (three layouts, canvas, accent, type, image corners) instead of a freeform page builder that breaks on a phone.",
    build:
      "I built the foundation in React with Supabase behind it: the homepage, sign up, log in, email confirmation and recovery, then the private portfolio workspace with projects, images, ordering, and a draft preview. The customizable portfolio, work feed, and project detail with likes and comments run as an interactive demo with sample content.",
    proof:
      "The homepage and account screens are on a public preview. The portfolio workspace passes 233 database checks against staging, and the demo passes automated accessibility checks at 320 px with sorting by mouse, keyboard, and touch. It has not launched, so there are no usage numbers to report.",
    reflection:
      "This project showed me how much of a screen's honesty lives in its states. The most useful design decisions here were about what the interface says when something is empty, private, unsaved, or not built yet.",
  },
  "health-at-home": {
    hook:
      "Most care booking starts with a list of names and a phone call to find out who is free. Health@Home starts with the times.",
    setup:
      "Health@Home is a care booking web app: find a doctor, book an in-person or video visit, order an at-home test kit, and keep a family's care in one hub. I designed and built it in React.",
    research:
      "The design began with a screen-by-screen critique of an early build, not with interviews. It found no booking action above the fold, availability hidden inside each search result, and a homepage built from stock healthcare parts. Zocdoc's booking patterns (slots as chips, a sticky booking action, coverage beside the decision) were the main reference.",
    constraint:
      "This is a portfolio demo, so every doctor, price, rating, and family record is sample data, and nothing books real care. The design could not lean on real outcomes, so it had to make the flow itself convincing and say clearly what is simulated.",
    decision:
      "I made availability the signature. The homepage shows the next open video and in-person visits like a departures board, and tapping a time starts booking with that doctor and slot already chosen. The direction, House Call, keeps the page calm: warm paper, one blue used only for actions and bookable times, Bricolage Grotesque for display and Figtree for the rest.",
    build:
      "I designed every route: home, find care, booking with review and a calendar download, appointments, the My health hub with family members, virtual care, test kits, insurance, the health survey, and the Well Guide, plus a Care Concierge panel that gives guided answers. The Figma file holds 26 desktop and 6 mobile core screens with their states.",
    proof:
      "The app is live as a demo. Booking runs end to end with validation and a calendar event, keyboard and reduced-motion checks pass, and there is no horizontal overflow at 360 px. It has no real patients, so there is nothing to report about bookings or retention.",
    reflection:
      "One idea did most of the work. Once the time is the first thing a patient sees, search, booking, and the hub stop being separate pages and become ways to keep that choice intact.",
  },
  "chill-vibes-music-player": {
    hook:
      "Chill Vibes is a music player for people who want to press play once and not touch it again.",
    setup:
      "It is a browser music player for relaxed listening while studying, working, or unwinding. You pick something, it keeps going, and the tracks you save are there when you come back.",
    research:
      "I looked at how Spotify handles the queue and saving, and how newer music libraries lay out their tracks, using Mobbin. That shaped behavior, not the brand. There were no user interviews, so the audience is a working assumption.",
    constraint:
      "The catalog is a fixed set of 61 tracks with artwork from outside hosts, so the design could not lean on endless recommendations. It had to make a small library feel easy to move through.",
    decision:
      "I made Play the primary action and gave the player its own session queue. Playing a track starts a list and the next track follows on its own. Save became a separate action that never interrupts the music.",
    build:
      "I built it in React with a two-column listening workspace on wide screens and task sheets on phones, with the transport always visible. Shuffle, repeat, volume, speed, keyboard controls, and email, Google, or guest sign-in are all there.",
    proof:
      "The player is live and you can try it below without an account. Its tests and production build pass. It has no analytics yet, so time to first play is still a target, not a measured result.",
    reflection:
      "The quietest version of the player was the one that knew what to do next. Once the queue had its own state, most of the interface could get out of the way.",
  },
  "bobs-big-break": {
    hook:
      "Bob's Big Break is a game for the minute you are waiting on something and want to feel like you got somewhere.",
    setup:
      "It is an idle game about growing Bob's neighborhood hustle. You tap Bob for coins, hire a crew that earns while you are away, take on daily gigs, and unlock outfits as the business grows.",
    research:
      "Apple Games, Duolingo, Finch, and Structured, seen on Mobbin, shaped the reachable navigation, one-step guidance, a single clear reward, and the save status. There was no player research, so pacing is still a guess to test.",
    constraint:
      "People play in short, distracted bursts. The game had to make sense in a few seconds and never lose a run, even when someone closes it mid-tap.",
    decision:
      "I replaced the long dashboard with a portrait street scene: the wallet, income, Bob, and one next move on Hustle, with Crew, Journey, and Bag as fixed tabs. Every purchase shows its price and expected effect before you commit.",
    build:
      "I designed the economy, the character art, and the four screens, and built the game in Expo and React Native with saves on the device. The same build runs in the browser, which is what you can play below.",
    proof:
      "The game is playable now with no account or download, and the iOS and Android exports build. It has not been released to the stores, so there are no player numbers yet.",
    reflection:
      "Designing for low attention meant cutting statistics, not adding them. One clear next move kept people tapping better than any number on the screen.",
  },
  "tutor-d": {
    hook:
      "Tutor D began with a constraint most learning products treat as an edge case: some students could not rely on full web access at all.",
    setup:
      "During remote learning, teachers needed to reach students who were working through basic phones, unreliable internet, and fragmented support systems. The product had to help educators plan, send, and track lessons without assuming every student could log into a traditional classroom tool.",
    research:
      "Teacher feedback pointed the product toward clarity and speed. The dashboard needed to make the SMS workflow feel intentional, not like a stripped-down version of a richer platform.",
    constraint:
      "The design had to support low-tech student access while still giving teachers enough visibility to manage progress. That meant the educator interface carried the complexity so the student side could stay reachable.",
    decision:
      "I treated SMS as a product requirement. The dashboard centered lesson creation, progress visibility, engagement summaries, and messaging tools around the teacher's daily decision: who received the work, who responded, and who needs follow-up.",
    build:
      "I built the educator-facing dashboard in React with Ant Design, connecting lesson planning, progress cards, response tracking, weekly summaries, and responsive views through the product's backend data flow.",
    proof:
      "The finished work gave teachers a practical way to manage SMS-based learning from one web surface, with real-time updates and enough structure to keep remote follow-up from becoming manual guesswork.",
    reflection:
      "The lesson was that accessibility is not only a compliance layer. In this project, the access constraint defined the product, the interface hierarchy, and the parts of the workflow that had to stay quiet.",
  },
  wristband: {
    hook:
      "WRISTBAND was a prototype for a storytelling app that had to prove a different point: richer characters and creator input could matter as much as branching mechanics.",
    setup:
      "The client wanted an interactive narrative product in a market filled with fast content and familiar story loops. The product needed to feel commercial enough to evaluate while still making room for more specific characters, diverse writers, and a stronger sense of authorship.",
    research:
      "The early research focused on why people abandon story apps. The pattern was not only about interface friction; it was about thin stories, shallow characters, and choices that did not feel connected to a meaningful narrative.",
    constraint:
      "Because the product never launched, the work had to be honest about what the prototype proved. It could show a direction, a creator framework, and a mobile storytelling system, but it could not claim market traction.",
    decision:
      "I designed around story quality before content volume. The product model tied character depth, creator collaboration, branching choices, and creator compensation into the same experience strategy.",
    build:
      "I produced the UX strategy, mobile app design system, interactive prototype, content creator framework, and monetization model. The interface stayed focused on helping readers discover stories, assess characters, make choices, and follow creators.",
    proof:
      "The prototype demonstrated the full concept clearly enough for client evaluation: a mobile narrative system, creator-centered content model, and story flow designed around representation and character specificity.",
    reflection:
      "The strongest lesson was restraint. Representation works better when it shapes the content model and creator process from the beginning, not when it is added as a surface treatment after the product is already defined.",
  },
  "symptom-checkr": {
    hook:
      "SymptomCheckr was designed around a stressful moment: someone wants guidance, but a confident-looking answer can make them panic or over-trust the tool.",
    setup:
      "Most symptom products compress uncertainty into a result. For health guidance, that can be dangerous. The product needed to help users understand what the system considered, how confident it was, and when the next step should involve care outside the app.",
    research:
      "The research signal came from the way people read health information under pressure. They need plain language, visible reasoning, and a way to question the result without feeling abandoned.",
    constraint:
      "The interface had to stay calm without becoming casual about medical decisions. Adding confidence levels and source links made the results screen denser, but hiding those details would make the system harder to trust.",
    decision:
      "I made uncertainty visible. The flow uses confidence levels, source links, graduated certainty, photo-supported symptom input, and saved reports instead of presenting the product as a diagnostic authority.",
    build:
      "I designed the AI-assisted assessment flow, results screen, source and reasoning patterns, privacy-minded image handling, report states, and follow-up surfaces for a responsive health-tech concept.",
    proof:
      "The case study now shows a full product direction: calmer intake, confidence-aware results, citations, saved reports, and a visual language that treats uncertainty as part of the experience.",
    reflection:
      "The project clarified a design principle I keep coming back to: sensitive products should not pretend away uncertainty. They should make it readable enough for people to act with care.",
  },
  "litmus-ai": {
    hook:
      "Litmus AI started with a practical gap: people were buying AI training before they had a fast way to see what someone actually understood.",
    setup:
      "Courses and certificates can help, but they often ask for commitment before showing the learner where they stand. The product needed to give students, professionals, and teams a credible baseline in minutes, then point them toward training or certification only when it made sense.",
    research:
      "The product brief organized the experience around assessment, training, and certification. No verified participant study is available, so I treated fast completion and result clarity as hypotheses to test rather than research findings.",
    constraint:
      "The assessment had to stay short without becoming shallow. If the flow took too long, users would leave. If it was too light, the score would not justify the learning path, certificate, or team rollout.",
    decision:
      "I compressed the first session into a level-based assessment, then made the result actionable through recommendations, training modules, certification access, billing plans, and admin visibility.",
    build:
      "I shaped the quiz, results, recommendation logic, certificate flow, training surfaces, admin dashboard, auth paths, and Stripe-backed billing. The implementation connected assessment data, account state, and subscription rules into one MVP.",
    proof:
      "The MVP shipped with a 3-5 minute assessment target, 15 questions, five readiness domains, training modules, certification, dashboard visibility, and three subscription tiers. The delivery is verified; learner completion and comprehension still need measurement.",
    reflection:
      "The useful design move was keeping the product honest about time. A five-minute test cannot teach everything, but it can give people and teams a starting point they can act on.",
  },
  staybooked: {
    hook:
      "Staybooked helps hosts improve the listing details guests judge first while keeping every suggestion tied to the property they can deliver.",
    setup:
      "Independent short-term rental hosts often know a listing could perform better, but the problem is scattered across photos, titles, opening copy, amenities, and trust cues. A generic tool can polish one asset, but it rarely keeps the host's real property context intact.",
    research:
      "No host interviews or external usability sessions are documented for this MVP. I used the guest decision path as a working hypothesis, then organized rooms, images, copy, and improvement history around the listing assets that shape trust.",
    constraint:
      "The main constraint was trust. AI-generated room direction had to feel useful and believable, not like a fantasy renovation that would make the live listing misleading.",
    decision:
      "I framed AI as improvement direction inside a saved host workspace. The product keeps rooms, generated renders, listing copy, audit cues, and recent work connected to the property.",
    build:
      "I built the portfolio-facing product story across the marketing homepage, sign-in, dashboard, and room optimizer screens. The interface shows uploads, room context, realistic visual direction, and saved optimization work.",
    proof:
      "The product connects account entry, a saved host dashboard, and room optimization. The screens show what the AI reviews, why it flags a room, and where a host can accept, adjust, or reject a suggestion.",
    reflection:
      "The biggest product lesson was that AI tools need a point of view about responsibility. For Staybooked, the useful output is not spectacle; it is a believable next step a host can evaluate before changing a listing.",
  },
  "covelo-timecard-system": {
    hook:
      "Covelo needed a workforce portal where timecards, approvals, exceptions, and exports could move through one operating model instead of several disconnected workflows.",
    setup:
      "The product served staff, approvers, and operations users who each touched the same time record for different reasons. The design challenge was not only making screens; it was keeping role boundaries clear while the work moved toward payroll and billing handoffs.",
    research:
      "The workflow mapping started with what each role needed to know before touching a record. Staff needed shift and submission context, approvers needed review queues, and operations needed exception visibility before exports.",
    constraint:
      "Daily use had to stay simple while the product still respected heavier requirements: invite-only access, RBAC, district-scoped data, audit history, and typed API contracts.",
    decision:
      "I organized the MVP around three role-specific workspaces tied to one record model: Staff submission, Approver review, and Ops/Admin exception management.",
    build:
      "I designed and built the frontend for staff dashboards, clock and timesheet flows, approver inboxes, exception queues, assignment and member management, settings, and export-oriented operations work.",
    proof:
      "The client received a completed solo MVP and deployed demo with role-aware workflows, product screenshots, and technical framing for auth, RBAC, APIs, Postgres-oriented contracts, and exports.",
    reflection:
      "The strongest UX decision was keeping one operational record visible through different role views. That kept the product coherent without forcing every team to rebuild context from scratch.",
  },
  "pretty-paws-grooming": {
    hook:
      "Pretty Paws needed a site that felt polished, but the real product problem was trust: pet owners needed clear service information before sending an appointment request.",
    setup:
      "Local service websites succeed when the basic questions are easy to answer. Where is the business? What services are offered? What happens after I ask for an appointment? The project had to make those answers visible without inventing claims the source material could not support.",
    research:
      "The strongest signal came from the customer's path. A pet owner is likely to compare services, check business details, open the service that fits their pet, and then send a request from a phone or desktop.",
    constraint:
      "The site needed a premium pet-spa feel while keeping booking language honest. A submitted form is not a confirmed appointment, and merch could not be treated as live commerce before fulfillment details were ready.",
    decision:
      "I centered the experience on service browsing, service detail routes, request-based booking, contact clarity, policies, and real local media instead of a generic brochure page.",
    build:
      "I built the Vite and React site with public routes for the homepage, services, service details, booking, policies, store, product details, checkout states, and fallback handling, with Supabase-backed booking and contact submissions.",
    proof:
      "The portfolio includes before-and-after screenshots, local media, a live Netlify deployment, service and booking routes, contact capture, policies, and a paused merch surface with honest launch state.",
    reflection:
      "The project reinforced that small-business UX is often about restraint. Make the business feel real, keep the next action obvious, and avoid turning uncertainty into a promise.",
  },
  "tech-noir": {
    hook: "Make wearable technology feel like something you would choose to wear.",
    setup: "Tech Noir shipped as a mobile application for luxury fashion and wearable technology. The brief joined shopping, styling advice, and editorial discovery in one place.",
    research: "Shopper interviews and surveys pointed to a gap between knowing wearable tech exists and knowing how to wear it. The archived competitive study compared designer browsing, filtering, product details, and content across fashion retailers.",
    constraint: "Technical specifications alone could not explain how a connected accessory fits into an outfit. Education had to help the purchase decision without interrupting shopping.",
    decision: "Use a monochrome editorial system with designer collections, product-led imagery, and How to Wear guides. Keep the path clear: discover, learn, visualize, buy.",
    build: "Designed the mobile shopping flow, designer directory, product filters, styling content, and checkout. AR try-on was explored as a concept. A new native SwiftUI demonstration recreates those flows with local sample inventory and a simulated visual try-on.",
    proof: "The original mobile application shipped. Archived interface boards preserve the designer, filter, editorial, product, and checkout screens. The current native demonstration is a separate reconstruction for client presentations.",
    reflection: "Product education works best next to the choice it helps someone make. I would measure whether styling guidance improves product understanding before adding more personalization or live AR.",
  },
};

export const caseStudyTldrs: Partial<Record<string, CaseStudyTldr>> = {
  helm: {
    role: "UX/UI Designer and Developer",
    problem:
      "Operators cannot trust AI agents with sending, spending, and publishing when the only view of the work is a chat window.",
    decision:
      "Make approval the centre of the product: one decision box for every risky step, with pause-all and a hard spend cap behind it.",
    outcome:
      "A public preview of the landing page and cockpit, with the full design file from research to core screens.",
    tools: ["Next.js", "Tailwind CSS", "Supabase", "AI SDK", "E2B", "Polar", "Figma"],
    owned: ["Product strategy", "Cockpit UX", "Design system", "Frontend build"],
    metrics: [
      { value: "3", label: "Plans on the pricing page", kind: "delivery-fact" },
      { value: "4", label: "Quest states on the Board", kind: "delivery-fact" },
    ],
  },
  "glam-house": {
    role: "UX/UI Designer and Developer",
    problem:
      "Clients moved between a booking site, a store and Instagram, and the owner needed a site she could update without a developer.",
    decision:
      "One Shopify theme with the rule beside every action: the deposit before the calendar, the exact price in the builder, the terms before the join button.",
    outcome:
      "The custom theme is live on Danea's Shopify store. Clients can shop, book appointments and join a membership in one place.",
    tools: ["Shopify", "Liquid", "JavaScript", "Acuity Scheduling", "Figma"],
    owned: ["Research", "Information architecture", "Theme build", "Design system"],
    metrics: [
      { value: "8", label: "Steps in the custom wig builder", kind: "delivery-fact" },
      { value: "5", label: "Changes made after owner feedback", kind: "delivery-fact" },
    ],
  },
  motorflow: motorflowTldr,
  "staybooked": {
    role: "UX/UI Designer and Frontend Developer",
    problem:
      "Independent hosts needed a practical way to improve room photos, listing copy, and booking signals without making the AI output feel deceptive.",
    decision:
      "Frame AI as believable improvement direction inside a saved host workspace, not as a generic image generator.",
    outcome:
      "Built the product-facing portfolio flow across marketing, auth, dashboard, and room optimization screens.",
    tools: ["Next.js", "Supabase", "AI UX", "Responsive UI"],
    owned: ["Product framing", "Host workflow", "Room optimizer UI", "Portfolio presentation"],
  },
  "litmus-ai": {
    role: "UX/UI Designer and Frontend Developer",
    problem:
      "Teams and learners needed a fast AI readiness baseline before committing to training, certification, or paid rollout plans.",
    decision:
      "Compress assessment into a five-minute flow, then connect the result to recommendations, training, certification, billing, and admin visibility.",
    outcome:
      "Shipped an MVP around Assess, Activate, and Certify: assessment, recommendations, training modules, certification, dashboard, auth, and billing.",
    tools: ["React", "Vite", "Tailwind CSS", "Supabase", "Stripe"],
    owned: ["Assessment UX", "Results logic", "Training path", "Certification and billing UI"],
    metrics: [
      { value: "15", label: "Assessment questions", kind: "delivery-fact" },
      { value: "5", label: "Readiness domains", kind: "delivery-fact" },
      { value: "3", label: "Subscription tiers", kind: "delivery-fact" },
    ],
  },
  "cllctve-platform": {
    role: "UX/UI Designer and Developer",
    problem:
      "The old CLLCTVE app looked finished, but login, signup, and connection requests were simulations and the creators were mock data.",
    decision:
      "Make it a real product on the original brand: work first, a quiet workspace, and guided portfolio customization.",
    outcome:
      "A public preview of the homepage and account flows, a tested portfolio workspace, and an interactive portfolio and feed demo. Not launched yet.",
    tools: ["Figma", "React", "Supabase", "TanStack Query", "dnd-kit"],
    owned: ["Product audit", "Requirements and screen map", "Visual direction", "Frontend and backend build"],
    metrics: [
      { value: "24", label: "Must-have acceptance criteria", kind: "delivery-fact" },
      { value: "3", label: "Portfolio layouts to choose from", kind: "delivery-fact" },
      { value: "233", label: "Database checks passing on staging", kind: "delivery-fact" },
    ],
  },
  "symptom-checkr": {
    role: "UX/UI Designer",
    problem:
      "Symptom guidance can make people more anxious when it does not show confidence, sources, or limits.",
    outcome:
      "Designed a calmer AI-assisted flow with confidence levels, citations, and saved reports for follow-up care.",
    tools: ["Figma", "AI guidance", "Journey mapping", "Health UX"],
    owned: ["Guidance model", "Assessment UI", "Citation patterns", "Saved report flow"],
  },
  "voc-copilot": {
    role: "AI Product Designer and Builder",
    problem:
      "PMs read scattered app reviews by hand or trust sentiment dashboards that give no evidence for a prioritization call.",
    decision:
      "Let the model tag and name, but have code do every count and string-match every quote to its source.",
    outcome:
      "Shipped the case-study landing, sign-in and source connectors; 98.1% citation accuracy on 500 real reviews, demo held until theme quality passes.",
    tools: ["TanStack Start", "Cloudflare Workers AI", "D1 + Drizzle", "three.js"],
    owned: ["Product brief and PRD", "Eval design", "Guardrails", "UI and landing"],
  },
  "scent-stack": {
    role: "UX/UI Designer and Developer",
    problem:
      "Finding a cheaper bottle that smells like a perfume you love means piecing answers together from videos, forums, and spreadsheets.",
    decision:
      "Lead every screen with the two prices, and build the product around one idea: the stack.",
    outcome:
      "A redesigned live app with search, comparison, a saved stack, a finder quiz, and two AI labs, in light and dark.",
    tools: ["React", "TypeScript", "Tailwind CSS", "three.js", "Supabase", "Qwen models (Hugging Face)"],
    owned: ["Product audit", "Visual direction", "Design system", "Frontend build"],
    metrics: [
      { value: "1,691", label: "Dupe pairs", kind: "delivery-fact" },
      { value: "922", label: "Perfumes covered", kind: "delivery-fact" },
      { value: "82%", label: "Median saving at listed prices", kind: "delivery-fact" },
    ],
  },
  "health-at-home": {
    role: "UX/UI Designer and Developer",
    problem:
      "Booking care usually means searching names, opening profiles, and calling to learn who is actually free.",
    decision:
      "Lead with bookable times: a next-available board on the homepage that hands the chosen doctor and slot straight to booking.",
    outcome:
      "A live demo covering search, booking, appointments, a family health hub, test kits, insurance, and a guided concierge.",
    tools: ["Figma", "React", "React Router", "Sass", "React Hook Form"],
    owned: ["Product critique", "Visual direction", "Design system", "Frontend build"],
    metrics: [
      { value: "26", label: "Desktop screens and states in Figma", kind: "delivery-fact" },
      { value: "6", label: "Mobile screens in Figma", kind: "delivery-fact" },
      { value: "10", label: "Product routes designed", kind: "delivery-fact" },
    ],
  },
  "tutor-d": {
    role: "UX/UI Designer and Frontend Developer",
    problem:
      "Teachers needed to reach students who lacked reliable internet or smart devices during remote learning.",
    outcome:
      "Built the educator-facing dashboard for SMS-based assignments, progress tracking, and communication.",
    decision:
      "Treat SMS as the product requirement, and let the teacher's dashboard carry the complexity so students only need a basic phone.",
    tools: ["Figma", "React", "Redux", "Node.js", "Express", "Ant Design"],
    owned: ["Teacher dashboard", "Responsive UI", "Progress views", "Frontend integration"],
  },
  "tech-noir": {
    role: "UX/UI and Visual Designer",
    problem:
      "Shoppers were interested in wearable tech but struggled to understand fit, styling, and everyday use.",
    outcome:
      "Shipped a mobile application for luxury wearable-tech shopping, with designer collections, styling guides, and editorial discovery. The new native client demo reconstructs the experience with sample inventory.",
    tools: ["Figma", "Adobe XD", "Illustrator", "Miro", "UserZoom"],
    owned: ["Research synthesis", "Mobile commerce flow", "Luxury visual system", "Prototype testing"],
  },
  "doggy-date": {
    role: "UX/UI and Visual Designer",
    problem:
      "A dating-style product for dog owners needed a reason to feel more useful than another swipe app.",
    outcome:
      "Created a community-focused app concept around local connections, profiles, and shared dog-friendly places.",
    tools: ["Adobe XD", "Photoshop", "Illustrator", "User interviews"],
    owned: ["Concept strategy", "Audience model", "Wireframes", "Visual design"],
  },
  "improv-learning": {
    role: "UI Designer",
    problem:
      "Traffic-school visitors needed quick reassurance that the course was legitimate, simple, and worth starting on mobile.",
    outcome:
      "Delivered the landing page design in time for the GEICO campaign rollout with clearer trust and signup paths.",
    tools: ["Figma", "Photoshop", "HTML/CSS", "Conversion UX"],
    owned: ["Landing page UI", "Trust hierarchy", "Mobile layout", "Campaign-ready design"],
  },
  "wristband": {
    role: "Lead UX/UI Designer and Strategist",
    problem:
      "Interactive storytelling apps often felt repetitive and thin, especially around diverse character depth.",
    outcome:
      "Validated a prototype direction centered on authentic narrative, creator collaboration, and richer mobile engagement.",
    tools: ["Figma", "Photoshop", "Principle", "React Native"],
    owned: ["Product strategy", "Narrative UX", "Prototype design", "Creator-centered framing"],
  },
  "chill-vibes-music-player": {
    role: "UX/UI Designer and Frontend Developer",
    problem:
      "Music apps bury playback under feeds and recommendations, and make you manage the player after every track.",
    decision:
      "Make Play the main action, give the queue its own state so the session keeps going, and keep the transport in reach everywhere.",
    outcome:
      "A live browser player with browse, library, an up-next queue, and a guest mode anyone can try.",
    tools: ["Figma", "React", "Firebase Auth", "Sass", "React Bootstrap"],
    owned: ["Interaction design", "Visual direction", "Frontend build", "Accessibility"],
  },

  "bobs-big-break": {
    role: "UX/UI Designer and Developer",
    problem:
      "Idle games tend to become dashboards of numbers, which is the opposite of what someone wants in a one-minute break.",
    decision:
      "One next move on the main screen, four tabs for everything else, and saves on the device so a run is always waiting.",
    outcome:
      "A playable mobile game with tapping, a crew, daily gigs, style unlocks, and on-device saves, running in the browser and exportable to iOS and Android.",
    tools: ["Figma", "Expo", "React Native", "TypeScript", "SQLite"],
    owned: ["Game design", "Economy", "Character art", "Mobile build"],
  },

  "covelo-timecard-system": {
    role: "UX/UI Designer and Frontend Developer",
    problem:
      "Covelo needed one portal for staff timecards, approver review, compliance exceptions, assignments, and export prep.",
    decision:
      "Design the product around three role-specific workspaces tied to one operating model instead of treating each team as a separate workflow.",
    outcome:
      "Delivered a solo client MVP with a deployed demo, product screenshots, and bounded technical framing for auth, RBAC, APIs, and exports.",
    tools: ["Next.js", "TypeScript", "Postgres", "Figma", "REST APIs"],
    owned: ["Product design", "Frontend build", "Role workflows", "Client demo"],
    metrics: [
      { value: "Solo", label: "Client build" },
      { value: "3", label: "Role-specific workspaces" },
      { value: "March 2026", label: "Deployed demo" },
    ],
  },
  "pretty-paws-grooming": {
    role: "UX/UI Designer & Frontend Developer",
    problem:
      "A local grooming salon needed a web experience that made services, booking, contact details, and policies easy to trust from mobile or desktop.",
    decision:
      "Build around the real appointment path: service browsing, service detail pages, a preselected booking request, and clear follow-up language.",
    outcome:
      "Created a live Netlify site with service routes, booking and contact submissions, policy coverage, and local media assets.",
    tools: ["Vite", "React", "TypeScript", "Tailwind CSS", "Supabase", "Netlify"],
    owned: ["Public routes", "Booking flow", "Before/after visuals"],
  },
};

export const caseStudyProcessArtifacts: Partial<
  Record<string, CaseStudyProcessArtifact[]>
> = {
  "litmus-ai": [
    {
      type: "sitemap",
      title: "Assess, Activate, Certify product map",
      image: "/images/litmus-ai/process/litmus-ai-sitemap.svg",
      alt:
        "Litmus AI sitemap connecting home, assessment, results, training, certification, billing, dashboard, profile, login, and registration routes.",
      insight:
        "The map keeps the free readiness check close to the paid learning and certification paths instead of treating assessment as a dead end.",
      connectsPersonaNeedTo:
        "Learners need a quick baseline; the product needs that baseline to create a clear path into training, certification, or team rollout.",
    },
    {
      type: "user-flow",
      title: "Readiness assessment to learning path",
      image: "/images/litmus-ai/process/litmus-ai-assessment-flow.svg",
      alt:
        "Litmus AI user flow from starting the assessment through level selection, 15 questions, score review, recommendations, training, certification, and billing.",
      insight:
        "The core loop makes the score useful immediately by pairing readiness gaps with the next action instead of ending at a percentage.",
      connectsPersonaNeedTo:
        "Learners need to know what to do after the score; teams need progress and subscription signals tied to the same path.",
    },
    {
      type: "wireframe",
      title: "Assessment setup wireframe",
      image: "/images/litmus-ai/process/litmus-ai-wireframe-assessment.svg",
      alt:
        "Low-fidelity Litmus AI assessment setup wireframe based on the assessment screenshot, with calibration panel, level cards, timing cues, and start action.",
      insight:
        "The setup screen gives users enough context to choose a starting level without making the assessment feel heavy.",
      connectsPersonaNeedTo:
        "Learners need confidence that the test is credible; the product needs completion momentum before recommending training.",
    },
    {
      type: "wireframe",
      title: "Training path wireframe",
      image: "/images/litmus-ai/process/litmus-ai-wireframe-training-path.svg",
      alt:
        "Low-fidelity Litmus AI training path wireframe based on the training hub screenshot, with filter chips, module cards, learning bullets, and module actions.",
      insight:
        "The training screen turns the assessment promise into concrete role-based modules that show what to do after the score.",
      connectsPersonaNeedTo:
        "Learners need a next step they can act on; the business needs the free assessment to lead naturally into learning and certification.",
    },
  ],
};

export const caseStudyImpacts: Partial<Record<string, CaseStudyImpact>> = {
  motorflow: motorflowImpact,
  "litmus-ai": {
    title: "What the MVP made testable",
    summary:
      "Litmus AI shipped the full assessment path: choose a level, answer 15 questions, review five readiness domains, and continue into training or certification. Completion and comprehension still need measurement.",
    framing: "mvp-proof",
    metrics: [
      {
        value: "15",
        label: "Assessment questions",
        kind: "delivery-fact",
      },
      {
        value: "5 min",
        label: "Assessment target",
        kind: "design-target",
        context: "Target duration, not a measured completion time.",
      },
      {
        value: "5",
        label: "Readiness domains",
        kind: "delivery-fact",
      },
    ],
    notes: [
      "The first study should measure start-to-completion rate and the time learners spend on each question.",
      "Result comprehension matters as much as speed: learners should understand why a domain score leads to a specific training path.",
      "Team buyers need a separate check for whether the five-domain view supports a real training decision.",
    ],
  },
  staybooked: {
    title: "What the MVP made judgeable",
    summary:
      "Staybooked turns listing optimization into a short loop: audit the listing, show what guests judge first, fix one room, and re-check the work against the real property.",
    framing: "measurement-plan",
    metrics: [
      {
        value: "1 loop",
        label: "Audit, fix, re-check",
        kind: "delivery-fact",
      },
      {
        value: "4",
        label: "Connected product surfaces",
        kind: "delivery-fact",
      },
      {
        value: "0",
        label: "Fabrications allowed",
        kind: "product-guardrail",
        context: "A product requirement, not a measured user outcome.",
      },
    ],
    notes: [
      "The audit gives hosts a starting point before they change a room photo or rewrite listing copy.",
      "The room optimizer keeps each suggestion attached to the source photo and property details so a host can accept, revise, or reject it with context.",
      "The next study should track audit-to-fix completion, photo updates, and whether optimized listings convert more visitors into bookings.",
    ],
  },
};

export const projectPersonaJourneys: Record<
  ProjectPersonaJourneySlug,
  ProjectPersonaJourney
> = {
  motorflow: motorflowJourney,
  "cllctve-platform": {
    persona: {
      role: "Emerging creative with work spread across several places.",
      context:
        "Their projects live in social posts, folders, and links, and they want to be found by people who might work with them. This is a working persona, not a research participant.",
      goal:
        "Publish a portfolio that looks like them and makes it easy for someone to start a conversation.",
      friction:
        "Page builders take too long and break on a phone, while fixed templates make every portfolio look the same.",
      need:
        "A fast way to add work, a few meaningful style choices, and a clear line between a private draft and what is public.",
    },
    journey: [
      {
        label: "Create an account",
        description:
          "Sign up, confirm the email, and set a name, handle, and discipline.",
      },
      {
        label: "Add the work",
        description:
          "Create projects with images and descriptions, then put them in order by drag, keyboard, or touch.",
      },
      {
        label: "Make it yours",
        description:
          "Pick a layout, canvas, accent, and heading style, and see each change on the real portfolio.",
      },
      {
        label: "Preview and publish",
        description:
          "Check the private draft exactly as others will see it before anything goes public.",
      },
      {
        label: "Be found",
        description:
          "Appear in the work feed, where another creator can open a project and send a collaboration request.",
      },
    ],
  },
  "tutor-d": {
    persona: {
      role: "Teacher supporting students who do not always have reliable internet or smart devices.",
      context:
        "Remote learning is happening through a mix of SMS, basic phones, informal messages, and manual progress tracking.",
      goal:
        "Send assignments, see who responded, and know which students need follow-up without rebuilding the class workflow each day.",
      friction:
        "Most online learning tools assume stable internet, full browsers, and student devices that this audience may not have.",
      need:
        "An educator dashboard that treats SMS constraints as a product requirement, not a fallback channel.",
    },
    journey: [
      {
        label: "Prepare the lesson",
        description:
          "Choose the assignment and translate it into a format students can receive on basic phones.",
      },
      {
        label: "Send by SMS",
        description:
          "Deliver the work through the channel students can actually access instead of forcing a full web session.",
      },
      {
        label: "Track responses",
        description:
          "Review completion, gaps, and student replies from one teacher-facing view.",
      },
      {
        label: "Follow up",
        description:
          "Use progress signals to decide who needs reminders, support, or a different path through the material.",
      },
    ],
  },
  "tech-noir": {
    persona: {
      role: "Style-conscious shopper curious about wearable technology.",
      context:
        "They understand fashion cues faster than technical specs and want to know how connected accessories fit into daily style.",
      goal:
        "Explore wearable tech without feeling like the product belongs only to gadget enthusiasts.",
      friction:
        "The category can feel unclear, overly technical, and hard to picture with real outfits.",
      need:
        "Editorial guidance, styling context, and try-on moments that make the product feel wearable before purchase.",
    },
    journey: [
      {
        label: "Enter through style",
        description:
          "Browse collections and editorial cues before digging into the technology underneath.",
      },
      {
        label: "Learn the fit",
        description:
          "Compare product details with styling guidance so the accessory feels understandable.",
      },
      {
        label: "Preview the look",
        description:
          "Use try-on and visual concepts to imagine the wearable in a real outfit.",
      },
      {
        label: "Decide with confidence",
        description:
          "Move toward purchase with enough context to trust both the tech and the aesthetic.",
      },
    ],
  },
  "doggy-date": {
    persona: {
      role: "Dog owner looking for local connection beyond another swipe app.",
      context:
        "They want their dog to be part of their social life, from walks and meetups to shared dog-friendly places.",
      goal:
        "Find nearby people and dogs with compatible interests, routines, and community habits.",
      friction:
        "A dating-style interface can feel shallow if it does not give users a reason to keep engaging after the first match.",
      need:
        "Profiles, messaging, and local discovery that make the product feel like a dog-centered community rather than a novelty.",
    },
    journey: [
      {
        label: "Create the pair profile",
        description:
          "Set up identity for both owner and dog so matches have more context than a single photo.",
      },
      {
        label: "Browse nearby matches",
        description:
          "Scan local people, dogs, and interests through a familiar discovery pattern.",
      },
      {
        label: "Start a conversation",
        description:
          "Use free messaging to turn a match into a practical meetup or shared dog activity.",
      },
      {
        label: "Build local habit",
        description:
          "Return for parks, places, and community connections that keep the app useful after matching.",
      },
    ],
  },
  "improv-learning": {
    persona: {
      role: "GEICO referral visitor deciding whether an online traffic school is legitimate.",
      context:
        "They arrive on mobile with limited patience and need to understand the course, credibility, and next step quickly.",
      goal:
        "Confirm the course is trustworthy, relevant, and easy enough to start without reading a long sales page.",
      friction:
        "Online traffic school pages can feel cluttered, generic, or uncertain about what the user gets after signing up.",
      need:
        "A co-branded landing page with clear trust signals, short benefit hierarchy, and visible enrollment path.",
    },
    journey: [
      {
        label: "Land from referral",
        description:
          "Arrive from the GEICO partnership path and immediately check whether the page feels legitimate.",
      },
      {
        label: "Scan the promise",
        description:
          "Understand the course value, requirements, and credibility without digging through dense copy.",
      },
      {
        label: "Compare effort",
        description:
          "Look for reassurance that the course is simple enough to complete from the current device.",
      },
      {
        label: "Start enrollment",
        description:
          "Move into signup through a prominent call to action that does not compete with extra content.",
      },
    ],
  },
  wristband: {
    persona: {
      role: "Mobile reader who wants interactive stories with stronger character depth.",
      context:
        "They are open to choice-driven stories, but they notice when narratives feel repetitive or representation feels shallow.",
      goal:
        "Find stories where choices matter and characters feel specific enough to care about.",
      friction:
        "Interactive storytelling can drift toward quantity, thin branching, and character templates that do not hold attention.",
      need:
        "A narrative product that puts authentic creator input, meaningful choices, and richer character development into the core flow.",
    },
    journey: [
      {
        label: "Discover a story",
        description:
          "Browse a mobile story library organized around character, genre, and creator signals.",
      },
      {
        label: "Assess the cast",
        description:
          "Look for enough character and representation detail to trust the story before starting.",
      },
      {
        label: "Make choices",
        description:
          "Move through branching moments that give the reader agency without breaking the narrative.",
      },
      {
        label: "Follow the creator",
        description:
          "Return for new stories, creator updates, and community discovery around the work.",
      },
    ],
  },
  "chill-vibes-music-player": {
    persona: {
      role: "Listener who wants a calm player focused on the music itself.",
      context:
        "They are tired of music apps that turn listening into another busy social or recommendation surface.",
      goal:
        "Start a listening session quickly, stay oriented, and avoid extra interface noise.",
      friction:
        "Large streaming products often bury playback behind feeds, menus, social layers, and competing actions.",
      need:
        "A player that keeps going on its own once a session starts, with saving that never interrupts it.",
    },
    journey: [
      {
        label: "Open the player",
        description:
          "Arrive at a focused interface where playback is the main task, not a secondary action.",
      },
      {
        label: "Choose music",
        description:
          "Browse enough content to start listening without navigating through a heavy media library.",
      },
      {
        label: "Control playback",
        description:
          "Use clear controls and responsive layout to keep the session comfortable across devices.",
      },
      {
        label: "Return to listen",
        description:
          "Come back for a simple listening experience that does not ask for social engagement first.",
      },
    ],
  },
  "bobs-big-break": {
    persona: {
      role: "Casual player looking for quick progress in short sessions.",
      context:
        "They want a low-friction game loop that rewards a few clicks now and passive progress later.",
      goal:
        "Help Bob earn, upgrade, and feel momentum without learning a complex system.",
      friction:
        "Idle games can become overwhelming when the economy, upgrades, and feedback are introduced too fast.",
      need:
        "A readable loop where clicking, passive income, and upgrades make sense within the first minute.",
    },
    journey: [
      {
        label: "Learn the loop",
        description:
          "Click to earn coins and understand the core action without a long tutorial.",
      },
      {
        label: "Buy upgrades",
        description:
          "Turn early earnings into clearer progress through hustles and passive income.",
      },
      {
        label: "Watch momentum build",
        description:
          "See the economy respond so short play sessions still feel productive.",
      },
      {
        label: "Return for growth",
        description:
          "Come back to spend earnings, unlock more progress, and keep Bob moving.",
      },
    ],
  },
  "symptom-checkr": {
    persona: {
      role: "Person checking symptoms who needs clarity without a fake diagnosis.",
      context:
        "They may be anxious, overloaded, or trying to decide whether their next step should be self-care, telehealth, or urgent support.",
      goal:
        "Understand what the system considered, how confident it is, and what practical action to take next.",
      friction:
        "Health guidance can create more anxiety when it hides uncertainty or presents a single answer without context.",
      need:
        "A cautious AI-assisted flow with confidence levels, sources, and saved reports for follow-up care.",
    },
    journey: [
      {
        label: "Describe symptoms",
        description:
          "Enter the current concern in a guided flow that keeps the language plain and calm.",
      },
      {
        label: "Review confidence",
        description:
          "See the likely direction and uncertainty instead of a sealed black-box answer.",
      },
      {
        label: "Check sources",
        description:
          "Use citations and reasoning cues to decide how much weight to give the guidance.",
      },
      {
        label: "Save next steps",
        description:
          "Keep the report and follow-up path available if clinical care or telehealth is needed.",
      },
    ],
  },
  "litmus-ai": {
    persona: {
      role: "Learner or team lead trying to make AI training practical.",
      context:
        "They need to understand practical AI literacy before choosing training, buying seats, or claiming that a team is ready.",
      goal:
        "Get a credible readiness signal in minutes and know which learning path should come next.",
      friction:
        "Traditional certifications and courses ask for too much time before users learn whether the content fits their level.",
      need:
        "A short assessment, readable results, recommendations, and credentials that make the score useful after the session.",
    },
    journey: [
      {
        label: "Calibrate level",
        description:
          "Pick a starting level so the first question set feels relevant instead of generic.",
      },
      {
        label: "Answer the test",
        description:
          "Move through 15 practical questions across AI concepts, communication, ethics, and workplace judgment.",
      },
      {
        label: "Read the result",
        description:
          "See the readiness score, domain gaps, and plain-language recommendations before committing to training.",
      },
      {
        label: "Choose a path",
        description:
          "Continue into training, certification, billing, or dashboard review only when the score gives a reason.",
      },
    ],
  },
  "scent-stack": {
    persona: {
      role: "Fragrance shopper translating taste into affordable or layerable options.",
      context:
        "They know what they like, but luxury pricing, scattered dupe knowledge, and fragrance vocabulary make discovery harder than it should be.",
      goal:
        "Find credible alternatives, compare value, and turn scent ideas into products or combinations.",
      friction:
        "Dupe research lives across forums and reviews, while layering advice assumes insider knowledge.",
      need:
        "A searchable dupe database, natural-language scent matching, and photo-based layering guidance.",
    },
    journey: [
      {
        label: "Search the scent",
        description:
          "Look up a fragrance, brand, note, or desired mood without needing expert vocabulary.",
      },
      {
        label: "Compare alternatives",
        description:
          "See affordable options next to luxury originals so the value tradeoff is visible.",
      },
      {
        label: "Describe the dream",
        description:
          "Use natural language to translate an imagined scent profile into recommendations.",
      },
      {
        label: "Try a layer",
        description:
          "Use existing collection context to explore combinations that feel personal and practical.",
      },
    ],
  },
  staybooked: {
    persona: {
      role: "Independent host tightening up a short-term rental listing before guests book.",
      context:
        "They manage real rooms and need better photos, copy, amenities, and trust cues without overselling the property.",
      goal:
        "Find the weak spots in a listing, turn them into practical fixes, and save the work for the next update.",
      friction:
        "Most AI image tools make the room look better than it is, which creates the wrong expectation for guests.",
      need:
        "A workspace that keeps AI suggestions tied to the real room, property details, and booking context.",
    },
    journey: [
      {
        label: "Find the listing gap",
        description:
          "Start with the photo, title, copy, amenity, or trust cue that could make a guest hesitate.",
      },
      {
        label: "Upload room context",
        description:
          "Add real room and property details so the suggestions stay grounded.",
      },
      {
        label: "Review direction",
        description:
          "Check recommendations as listing improvements, not fantasy renovation claims.",
      },
      {
        label: "Save the work",
        description:
          "Keep the property context, outputs, and next actions in one workspace.",
      },
    ],
  },
  "covelo-timecard-system": {
    persona: {
      role: "Operations lead coordinating timecards, approvals, exceptions, and exports.",
      context:
        "Staff, approvers, and operations teams need one district-scoped operating model without weakening role boundaries.",
      goal:
        "Reduce fragmented timekeeping work while preserving review, compliance, and export readiness.",
      friction:
        "Separate workflows create manual reconciliation, unclear ownership, and risk around exceptions or approvals.",
      need:
        "Role-specific portals tied to the same timecard system, audit history, and exception-management flow.",
    },
    journey: [
      {
        label: "Submit time",
        description:
          "Staff enter time and assignment details through a focused submission workflow.",
      },
      {
        label: "Review approvals",
        description:
          "Approvers work through a queue with enough context to approve, reject, or ask for correction.",
      },
      {
        label: "Resolve exceptions",
        description:
          "Operations users identify compliance issues and fix blockers before export prep.",
      },
      {
        label: "Prepare export",
        description:
          "Move approved records toward downstream reporting without losing tenant or role boundaries.",
      },
    ],
  },
  "pretty-paws-grooming": {
    persona: {
      role: "Local pet owner comparing grooming services and requesting an appointment.",
      context:
        "They need to understand services, policies, location details, and appointment expectations from mobile or desktop.",
      goal:
        "Choose the right service and send a request with confidence that the salon will follow up.",
      friction:
        "Small-business websites often blur service details, contact paths, and whether booking is confirmed or only requested.",
      need:
        "A polished service path with clear details, request-based booking language, and local trust cues.",
    },
    journey: [
      {
        label: "Compare services",
        description:
          "Scan grooming options, policies, and business details before deciding what fits the pet.",
      },
      {
        label: "Pick a service",
        description:
          "Open a service detail page and understand what the appointment request will include.",
      },
      {
        label: "Request booking",
        description:
          "Send contact and appointment details through a form that keeps confirmation language honest.",
      },
      {
        label: "Wait for follow-up",
        description:
          "Leave the site knowing the request was submitted and the salon still needs to confirm availability.",
      },
    ],
  },
  "voc-copilot": {
    persona: {
      role: "PM on a consumer app team who has to defend a prioritization call.",
      context:
        "Feedback is spread across the App Store, Reddit and support tickets, and reading it by hand takes hours.",
      goal:
        "Turn a pile of reviews into ranked themes with counts and quotes they can show the team.",
      friction:
        "Sentiment dashboards say users are unhappy but give no counts, no date window and no source to check.",
      need:
        "Themes counted in code, quotes verified against their source, and a way to correct the AI's grouping.",
    },
    journey: [
      {
        label: "Connect a source",
        description:
          "Paste an App Store link or a CSV; repeats are dropped before anything is counted.",
      },
      {
        label: "Run the analysis",
        description:
          "The model tags each review and matching tags become named themes with N of M counts.",
      },
      {
        label: "Check the evidence",
        description:
          "Open a theme to read quotes that are exact matches to the stored review, each linked to its source.",
      },
      {
        label: "Make the call",
        description:
          "Merge or split themes, accept or reject a recommendation with a reason, and ask follow-up questions.",
      },
    ],
  },
};

export const projectPersonaProfiles: Partial<Record<
  ProjectPersonaJourneySlug,
  ProjectPersonaProfile
>> = {
  "tutor-d": {
    name: "Ms. Carter",
    title: "SMS-first teacher",
    image: "/images/personas/tutor-d.webp",
    imageAlt:
      "Generated portrait of Ms. Carter, an SMS-first teacher persona for the Tutor D case study.",
    theme: {
      background: "linear-gradient(135deg, #0e6d68 0%, #24a98c 58%, #f0a94c 100%)",
      panel: "rgba(255, 255, 255, 0.14)",
      line: "rgba(255, 255, 255, 0.38)",
      ink: "#f8fffb",
      muted: "rgba(248, 255, 251, 0.78)",
      accent: "#ffe6a6",
      shadow: "rgba(14, 109, 104, 0.32)",
    },
    about: [
      { label: "Role", value: "Remote learning teacher" },
      { label: "Constraint", value: "Unreliable student access" },
      { label: "Workflow", value: "Assign, track, follow up" },
    ],
    attributes: [
      { label: "Access equity", score: 94 },
      { label: "Lesson clarity", score: 82 },
      { label: "Response tracking", score: 88 },
      { label: "Teacher speed", score: 79 },
      { label: "Device tolerance", score: 96 },
    ],
  },
  "tech-noir": {
    name: "Ari",
    title: "Wearable tech shopper",
    image: "/images/personas/tech-noir.jpg",
    imageAlt:
      "Generated portrait of Ari, a wearable tech shopper persona for the Tech Noir case study.",
    theme: {
      background: "linear-gradient(135deg, #12121d 0%, #512872 52%, #00a6c8 100%)",
      panel: "rgba(255, 255, 255, 0.12)",
      line: "rgba(255, 255, 255, 0.34)",
      ink: "#fbfbff",
      muted: "rgba(251, 251, 255, 0.74)",
      accent: "#7ff3ff",
      shadow: "rgba(0, 166, 200, 0.3)",
    },
    about: [
      { label: "Role", value: "Style-led explorer" },
      { label: "Entry point", value: "Fashion before specs" },
      { label: "Decision mode", value: "Picture it in daily wear" },
    ],
    attributes: [
      { label: "Style confidence", score: 91 },
      { label: "Spec clarity", score: 72 },
      { label: "Try-on value", score: 86 },
      { label: "Editorial trust", score: 78 },
      { label: "Purchase intent", score: 74 },
    ],
  },
  "doggy-date": {
    name: "Nina",
    title: "Dog-centered connector",
    image: "/images/personas/doggy-date.webp",
    imageAlt:
      "Generated portrait of Nina, a dog-centered connector persona for the Doggy Date case study.",
    theme: {
      background: "linear-gradient(135deg, #247ba0 0%, #62b67f 54%, #f5b84b 100%)",
      panel: "rgba(255, 255, 255, 0.14)",
      line: "rgba(255, 255, 255, 0.4)",
      ink: "#fbfffd",
      muted: "rgba(251, 255, 253, 0.78)",
      accent: "#fff1ba",
      shadow: "rgba(36, 123, 160, 0.3)",
    },
    about: [
      { label: "Role", value: "Local dog owner" },
      { label: "Social goal", value: "Meet people through routines" },
      { label: "Retention cue", value: "Places, parks, and plans" },
    ],
    attributes: [
      { label: "Local relevance", score: 89 },
      { label: "Profile depth", score: 76 },
      { label: "Message comfort", score: 81 },
      { label: "Community habit", score: 85 },
      { label: "Novelty control", score: 69 },
    ],
  },
  "improv-learning": {
    name: "Jordan",
    title: "Referral course visitor",
    image: "/images/personas/improv-learning.webp",
    imageAlt:
      "Generated portrait of Jordan, a referral course visitor persona for the Improv Learning case study.",
    theme: {
      background: "linear-gradient(135deg, #0f4c81 0%, #3b7dd8 48%, #ff8b45 100%)",
      panel: "rgba(255, 255, 255, 0.14)",
      line: "rgba(255, 255, 255, 0.38)",
      ink: "#f8fbff",
      muted: "rgba(248, 251, 255, 0.78)",
      accent: "#ffe3b0",
      shadow: "rgba(15, 76, 129, 0.3)",
    },
    about: [
      { label: "Role", value: "Mobile referral visitor" },
      { label: "Trust check", value: "Co-brand and course proof" },
      { label: "Decision mode", value: "Scan quickly, then enroll" },
    ],
    attributes: [
      { label: "Referral trust", score: 88 },
      { label: "Copy clarity", score: 84 },
      { label: "Enrollment speed", score: 82 },
      { label: "Mobile scanning", score: 90 },
      { label: "Effort confidence", score: 75 },
    ],
  },
  wristband: {
    name: "Leah",
    title: "Interactive story reader",
    image: "/images/personas/wristband.webp",
    imageAlt:
      "Generated portrait of Leah, an interactive story reader persona for the Wristband case study.",
    theme: {
      background: "linear-gradient(135deg, #4b2a73 0%, #9b4a9d 52%, #f07893 100%)",
      panel: "rgba(255, 255, 255, 0.14)",
      line: "rgba(255, 255, 255, 0.38)",
      ink: "#fff9ff",
      muted: "rgba(255, 249, 255, 0.78)",
      accent: "#ffd4f1",
      shadow: "rgba(75, 42, 115, 0.34)",
    },
    about: [
      { label: "Role", value: "Mobile fiction reader" },
      { label: "Taste signal", value: "Characters with depth" },
      { label: "Decision mode", value: "Start when choices feel real" },
    ],
    attributes: [
      { label: "Character depth", score: 94 },
      { label: "Choice meaning", score: 88 },
      { label: "Creator trust", score: 82 },
      { label: "Mobile rhythm", score: 86 },
      { label: "Representation", score: 91 },
    ],
  },
  "chill-vibes-music-player": {
    name: "Eli",
    title: "Focused listener",
    image: "/images/personas/chill-vibes-music-player.jpg",
    imageAlt:
      "Generated portrait of Eli, a focused listener persona for the Chill Vibes Music Player case study.",
    theme: {
      background: "linear-gradient(135deg, #0e7478 0%, #59b6a6 56%, #f1d9a7 100%)",
      panel: "rgba(255, 255, 255, 0.15)",
      line: "rgba(255, 255, 255, 0.4)",
      ink: "#f7fffd",
      muted: "rgba(247, 255, 253, 0.78)",
      accent: "#fff1c9",
      shadow: "rgba(14, 116, 120, 0.3)",
    },
    about: [
      { label: "Role", value: "Calm music listener" },
      { label: "Primary task", value: "Start playback without noise" },
      { label: "Session mode", value: "Browse lightly, listen longer" },
    ],
    attributes: [
      { label: "Control clarity", score: 88 },
      { label: "Visual calm", score: 92 },
      { label: "Browse effort", score: 72 },
      { label: "Responsive comfort", score: 84 },
      { label: "Hands-off listening", score: 86 },
    ],
  },
  "bobs-big-break": {
    name: "Drew",
    title: "Short-session player",
    image: "/images/personas/bobs-big-break.jpg",
    imageAlt:
      "Generated portrait of Drew, a short-session player persona for the Bob's Big Break case study.",
    theme: {
      background: "linear-gradient(135deg, #1f5fc4 0%, #5e8cf2 52%, #f6be3f 100%)",
      panel: "rgba(255, 255, 255, 0.15)",
      line: "rgba(255, 255, 255, 0.4)",
      ink: "#fbfdff",
      muted: "rgba(251, 253, 255, 0.78)",
      accent: "#fff1a8",
      shadow: "rgba(31, 95, 196, 0.3)",
    },
    about: [
      { label: "Role", value: "Casual progress seeker" },
      { label: "Time window", value: "Tiny sessions, visible gains" },
      { label: "Decision mode", value: "Click, upgrade, return" },
    ],
    attributes: [
      { label: "Loop clarity", score: 91 },
      { label: "Upgrade pull", score: 86 },
      { label: "Economy pacing", score: 79 },
      { label: "First-minute read", score: 88 },
      { label: "Return habit", score: 76 },
    ],
  },
  "symptom-checkr": {
    name: "Sam",
    title: "Cautious health checker",
    image: "/images/personas/symptom-checkr.webp",
    imageAlt:
      "Generated portrait of Sam, a cautious health checker persona for the Symptom Checkr case study.",
    theme: {
      background: "linear-gradient(135deg, #2f6f9f 0%, #6aa9ce 52%, #f1a38e 100%)",
      panel: "rgba(255, 255, 255, 0.16)",
      line: "rgba(255, 255, 255, 0.42)",
      ink: "#fbfdff",
      muted: "rgba(251, 253, 255, 0.8)",
      accent: "#ffe4d8",
      shadow: "rgba(47, 111, 159, 0.28)",
    },
    about: [
      { label: "Role", value: "Anxious symptom checker" },
      { label: "Trust need", value: "Uncertainty made visible" },
      { label: "Decision mode", value: "Understand before acting" },
    ],
    attributes: [
      { label: "Calm language", score: 91 },
      { label: "Confidence cues", score: 88 },
      { label: "Source visibility", score: 84 },
      { label: "Next-step clarity", score: 86 },
      { label: "Safety framing", score: 94 },
    ],
  },
  "scent-stack": {
    name: "Noor",
    title: "Fragrance explorer",
    image: "/images/personas/scent-stack.jpg",
    imageAlt:
      "Generated portrait of Noor, a fragrance explorer persona for the Scent Stack case study.",
    theme: {
      background: "linear-gradient(135deg, #7b3551 0%, #bd6b7c 52%, #85a978 100%)",
      panel: "rgba(255, 255, 255, 0.15)",
      line: "rgba(255, 255, 255, 0.4)",
      ink: "#fffafb",
      muted: "rgba(255, 250, 251, 0.78)",
      accent: "#f9e0a6",
      shadow: "rgba(123, 53, 81, 0.32)",
    },
    about: [
      { label: "Role", value: "Taste-led fragrance shopper" },
      { label: "Search style", value: "Notes, moods, and dupes" },
      { label: "Decision mode", value: "Compare value and layer" },
    ],
    attributes: [
      { label: "Dupe confidence", score: 88 },
      { label: "Scent translation", score: 91 },
      { label: "Value compare", score: 84 },
      { label: "Layering help", score: 80 },
      { label: "Vocabulary bridge", score: 86 },
    ],
  },
  "covelo-timecard-system": {
    name: "Dana",
    title: "Operations approver",
    image: "/images/personas/covelo-timecard-system.webp",
    imageAlt:
      "Generated portrait of Dana, an operations approver persona for the Covelo Timecard System case study.",
    theme: {
      background: "linear-gradient(135deg, #202a35 0%, #2d6f73 52%, #ef7b42 100%)",
      panel: "rgba(255, 255, 255, 0.13)",
      line: "rgba(255, 255, 255, 0.36)",
      ink: "#f9fcfb",
      muted: "rgba(249, 252, 251, 0.76)",
      accent: "#ffd2a6",
      shadow: "rgba(32, 42, 53, 0.36)",
    },
    about: [
      { label: "Role", value: "District operations lead" },
      { label: "Control surface", value: "Time, approvals, exports" },
      { label: "Decision mode", value: "Resolve before payroll risk" },
    ],
    attributes: [
      { label: "Role clarity", score: 91 },
      { label: "Exception handling", score: 88 },
      { label: "Audit history", score: 86 },
      { label: "Export readiness", score: 83 },
      { label: "Tenant boundaries", score: 89 },
    ],
  },
  "pretty-paws-grooming": {
    name: "Tanya",
    title: "Mobile booking pet owner",
    image: "/images/personas/pretty-paws-grooming.webp",
    imageAlt:
      "Generated portrait of Tanya, a mobile booking pet owner persona for the Pretty Paws Grooming case study.",
    theme: {
      background: "linear-gradient(135deg, #c45e75 0%, #f09aa0 48%, #3f9b98 100%)",
      panel: "rgba(255, 255, 255, 0.16)",
      line: "rgba(255, 255, 255, 0.42)",
      ink: "#fffaf9",
      muted: "rgba(255, 250, 249, 0.8)",
      accent: "#fff0c7",
      shadow: "rgba(196, 94, 117, 0.32)",
    },
    about: [
      { label: "Role", value: "Local grooming customer" },
      { label: "Booking path", value: "Service detail to request" },
      { label: "Decision mode", value: "Trust first, then schedule" },
    ],
    attributes: [
      { label: "Service clarity", score: 89 },
      { label: "Mobile comfort", score: 92 },
      { label: "Local trust", score: 86 },
      { label: "Policy visibility", score: 78 },
      { label: "Follow-up clarity", score: 84 },
    ],
  },
};

const hiddenFromPrimaryWorksIds = new Set([4, 5, 7, 8, 12, 17, 20]);

export const getFeaturedConfig = (slug?: string) =>
  featuredProjectConfig.find((project) => project.slug === slug);

export const getCaseStudyPresentation = (slug?: string) =>
  slug ? caseStudyPresentations[slug] : undefined;

export const hasCaseStudyAtGlance = (slug?: string) =>
  Boolean(
    slug &&
      (caseStudyTldrs[slug] ||
        caseStudyBriefs[slug] ||
        getFeaturedConfig(slug)),
  );

export const getCaseStudyBrief = (slug?: string) =>
  slug ? caseStudyBriefs[slug] : undefined;

export const getCaseStudyTldr = (slug?: string) =>
  slug ? caseStudyTldrs[slug] : undefined;

export const getCaseStudyProcessArtifacts = (slug?: string) =>
  slug ? caseStudyProcessArtifacts[slug] : undefined;

export const getCaseStudyImpact = (slug?: string) =>
  slug ? caseStudyImpacts[slug] : undefined;

export const getCaseStudyNarrative = (slug?: string) => {
  if (!slug || !(slug in caseStudyNarratives)) return undefined;

  return caseStudyNarratives[slug as CaseStudyNarrativeSlug];
};

export const getProjectPersonaJourney = (slug?: string) => {
  if (!slug || !(slug in projectPersonaJourneys)) return undefined;

  return projectPersonaJourneys[slug as ProjectPersonaJourneySlug];
};

export const getProjectPersonaProfile = (slug?: string) => {
  if (!slug || !(slug in projectPersonaProfiles)) return undefined;

  return projectPersonaProfiles[slug as ProjectPersonaJourneySlug];
};

export const isFeaturedProject = (project: Pick<ProjectType, "slug">) =>
  Boolean(getFeaturedConfig(project.slug));

export const isPrimaryWorksProject = (project: ProjectType) =>
  !hiddenFromPrimaryWorksIds.has(project.id);

export const orderFeaturedProjects = (projects: ProjectType[] = []) =>
  featuredProjectConfig
    .map((config) => {
      const project = projects.find((item) => item.slug === config.slug);
      return project ? { ...project, curation: config } : null;
    })
    .filter((project): project is ProjectType & { curation: FeaturedProjectConfig } =>
      Boolean(project),
    );

export const sortProjectsNewestFirst = (projects: ProjectType[]) =>
  [...projects].sort((a, b) => {
    const yearA = a.year ? Number.parseInt(a.year.toString(), 10) : 0;
    const yearB = b.year ? Number.parseInt(b.year.toString(), 10) : 0;
    return yearB - yearA;
  });
