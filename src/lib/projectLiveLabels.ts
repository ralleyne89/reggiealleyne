export const getProjectLiveLabel = (projectSlug?: string) => {
  switch (projectSlug) {
    case "tech-noir":
      return "Open interactive demo";
    case "chill-vibes-music-player":
      return "Open Web App";
    case "tutor-d":
      return "Visit TutorD";
    case "staybooked":
      return "Visit Staybooked";
    case "covelo-timecard-system":
      return "Open Covelo Demo";
    case "pretty-paws-grooming":
      return "Visit Pretty Paws";
    case "bobs-big-break":
      return "Play Game";
    case "voc-copilot":
      return "View Case Study Site";
    default:
      return "View Live Demo";
  }
};
