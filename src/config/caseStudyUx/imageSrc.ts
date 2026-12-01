import type { UxImage } from "./types";

/** Public path for a case study image: a Figma export or a direct src. */
export const uxImageSrc = (slug: string, image: UxImage) =>
  image.file ? `/images/figma-canvas/${slug}/${image.file}.webp` : image.src || "";
