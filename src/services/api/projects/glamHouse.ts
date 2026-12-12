import { ProjectType } from "../../../types/project";

// Source: "Glam House of Forte" Figma case file (29 Nov 2026, updated 8 Dec 2026).
// The new theme is an unpublished preview. liveUrl opens her current site,
// which still runs the old theme, so no copy here says the new theme is live.
export const getGlamHouseProject = (): ProjectType => {
  return {
    id: 19,
    slug: "glam-house",
    title: "Glam House of Forte – Salon Shopify Theme",
    description:
      "A custom Shopify theme for a Redondo Beach hair business, so a returning client can book a service, build a custom wig and join a membership on one site.",
    category: "Shopify theme · Unpublished preview",
    role: "UX/UI Designer & Developer",
    year: "2026",
    duration: "Nov 2026 – Dec 2026",
    teamSize: "Solo",
    tags: ["Shopify", "Liquid", "E-commerce", "Booking", "Design System", "Small Business"],
    image: "/images/glam-house/home.webp",
    summary:
      "Glam House of Forte is run by Danea Forte, a licensed cosmetologist. I designed and built a custom Shopify theme that puts her appointments, her hair and wig store and her memberships in one place, with booking and memberships embedded from Acuity Scheduling. It is uploaded to her store as an unpublished theme for review.",
    problem:
      "Clients had to move between a booking site, a product store and an Instagram link. Danea also runs the site herself, so every price, plan link and policy had to be something she can change without a developer.",
    solution:
      "One Online Store 2.0 theme with three routes from the header: shop, book and join. The Book page shows the deposit and 48 hour rule before the Acuity calendar, the custom wig builder shows a live price and the exact colour price for the length chosen, and the Memberships page puts the renewal and cancel terms next to the consent box.",
    methodologies: [
      "Desk Research",
      "Competitive Review",
      "Information Architecture",
      "Interaction Design",
      "Design Systems",
    ],
    process: [
      "Read the theme and its running preview, opened 13 sources, and wrote 10 findings and 13 assumptions, each with a source and a limit.",
      "Mapped two working personas, the sitemap, a six-step core flow and four recovery paths.",
      "Built the theme in Liquid, CSS and vanilla JS, with Acuity embedded for booking and memberships and Shopify for checkout.",
      "Rebuilt every screen in Figma from the preview as editable layers on a component library, then made grey wireframes from them.",
      "Took Danea's feedback on 2 Dec 2026 and built all five changes into the preview by 8 Dec 2026. Two of them, the colour prices and the \"More\" label, still wait on her confirmation.",
    ],
    deliverables: [
      "Custom Shopify Online Store 2.0 theme (unpublished preview)",
      "Eight-step custom wig builder with live pricing",
      "Book page with policy strip and embedded Acuity scheduler",
      "Memberships page and member guide",
      "Figma case file: research, flows, wireframes, components, screens and handoff",
    ],
    images: [
      "/images/glam-house/home.webp",
      "/images/glam-house/custom-wig-builder.webp",
      "/images/glam-house/book.webp",
      "/images/glam-house/shop.webp",
      "/images/glam-house/membership.webp",
    ],
    visuals: [
      {
        src: "/images/glam-house/home.webp",
        label: "Home",
        note: "Five sections after Danea asked for less: her own photos of bundles, three shop tiles, best sellers, meet the owner and reviews.",
      },
      {
        src: "/images/glam-house/custom-wig-builder.webp",
        label: "Custom wig builder",
        note: "Eight steps from hair to review. The price updates as she chooses, and the colour step shows the exact price for her length.",
      },
      {
        src: "/images/glam-house/book.webp",
        label: "Book",
        note: "The deposit, the 48 hour rule and the waitlist sit above the Acuity calendar, with a fallback link for anyone coming from Instagram.",
      },
      {
        src: "/images/glam-house/shop.webp",
        label: "Shop",
        note: "Bundles, Custom wigs and More each get their own header tab, the option Danea picked in her review.",
      },
      {
        src: "/images/glam-house/membership.webp",
        label: "Memberships",
        note: "Price, renewal and cancel terms come before the plan buttons, and the buttons wait for the consent box.",
      },
    ],
    videoUrl: null,
    githubUrl: null,
    liveUrl: "https://glamhouseofforte.com",
    liveUrlIsCurrentSite: true,
    prototypeUrl: null,
    keyAchievements: [
      "Designed and built one theme for booking, shopping and memberships",
      "Built all five changes from the owner's 2 Dec 2026 review into the preview",
      "Documented the theme as a Figma library of 48 component sets and 207 components",
    ],
    technicalHighlights: [
      "Shopify Online Store 2.0 theme in Liquid, CSS and vanilla JS",
      "Acuity Scheduling embedded for booking and memberships, Shopify for checkout",
      "Copy, prices and plan links live in editable theme sections",
      "Reduced-motion rules, visible labels and focus return on every overlay",
      "Passed Shopify theme-check on 29 Nov 2026: 91 rules, 2 file-size notices",
    ],
  };
};
