import {
  Code,
  Bot,
  MessageSquareQuote,
  Gamepad2,
  Music,
  type LucideIcon,
} from "lucide-react";

export type Experiment = {
  title: string;
  description: string;
  proofSignal: string;
  tags: string[];
  icon: LucideIcon;
  previewImage?: string;
  detailPath?: string;
  liveUrl?: string;
  status: string;
};

export const experiments: Experiment[] = [
  {
    title: "VoC Copilot",
    description:
      "Turns messy app reviews or a CSV into counted pain-point themes, verified quotes, churn flags and roadmap calls. Demo dataset: DoorDash App Store reviews.",
    proofSignal:
      "98.1% citation accuracy on 500 real reviews: every quote is string-matched to its source and every count comes from SQL.",
    tags: ["AI", "Evals", "Cloudflare"],
    icon: MessageSquareQuote,
    previewImage: "/images/voc-copilot-hero.jpg",
    detailPath: "/project/voc-copilot",
    liveUrl: "https://voc-copilot.apps.alleynelabs.com/case-study",
    status: "In progress",
  },
  {
    title: "Helm",
    description:
      "An AI workforce cockpit with a 16-bit game layer. A Lead agent staffs specialists, and you approve anything that sends, spends, or publishes.",
    proofSignal:
      "Shows agent oversight UX: one approval pattern, a pause-all control, and a game layer that never hides the work.",
    tags: ["Next.js", "AI agents", "Game UI"],
    icon: Bot,
    previewImage: "/images/helm/home.webp",
    detailPath: "/project/helm",
    liveUrl: "https://helm-crew.netlify.app/",
    status: "Preview",
  },
  {
    title: "ScentStack",
    description:
      "A fragrance dupe finder. Type the perfume you love and see the cheaper bottles that smell like it, side by side with the price.",
    proofSignal:
      "Shows a full redesign of a live product: one concept carried through search, comparison, saving, and two AI labs.",
    tags: ["React", "three.js", "AI"],
    icon: Code,
    previewImage: "/images/scentstack/home.webp",
    detailPath: "/project/scent-stack",
    liveUrl: "https://scentstack.netlify.app",
    status: "Live",
  },
  {
    title: "Chill Vibes Music Player",
    description:
      "A browser music player built like a listening desk. Press play and the session keeps going on its own.",
    proofSignal:
      "Shows a focused audio surface with clear hierarchy and restrained interaction design.",
    tags: ["React", "Firebase", "UX/UI"],
    icon: Music,
    previewImage: "/images/chill-vibes/v2/desktop.webp",
    detailPath: "/project/chill-vibes-music-player",
    liveUrl: "https://chill-vibes.web.app/",
    status: "Live",
  },
  {
    title: "Bob's Big Break",
    description:
      "An idle mobile game about Bob's neighborhood hustle: tap, hire a crew, and finish daily gigs.",
    proofSignal:
      "Shows systems thinking and game mechanics beyond static interface work.",
    tags: ["React Native", "Expo", "Game design"],
    icon: Gamepad2,
    previewImage: "/images/bobs-big-break/v2/desktop.webp",
    detailPath: "/project/bobs-big-break",
    liveUrl: "https://bobs-big-break-demo.web.app/",
    status: "Live",
  },
];
