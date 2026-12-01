import type { CaseStudyUx } from "./types";
import { bobsBigBreakUx } from "./bobsBigBreak";
import { chillVibesUx } from "./chillVibes";
import { cllctveUx } from "./cllctve";
import { coveloTimecardUx } from "./coveloTimecard";
import { healthAtHomeUx } from "./healthAtHome";
import { helmUx } from "./helm";
import { litmusAIUx } from "./litmusAI";
import { motorflowUx } from "./motorflow";
import { prettyPawsGroomingUx } from "./prettyPawsGrooming";
import { scentStackUx } from "./scentStack";
import { staybookedUx } from "./staybooked";
import { symptomCheckrUx } from "./symptomCheckr";
import { techNoirUx } from "./techNoir";
import { tutorDUx } from "./tutorD";
import { vaultjsValidateUx } from "./vaultjsValidate";
import { wristbandUx } from "./wristband";

export type { CaseStudyUx } from "./types";

/** Google UX case study content, keyed by project slug. */
export const caseStudyUx: Record<string, CaseStudyUx> = {
  motorflow: motorflowUx,
  "health-at-home": healthAtHomeUx,
  "litmus-ai": litmusAIUx,
  "cllctve-platform": cllctveUx,
  staybooked: staybookedUx,
  "scent-stack": scentStackUx,
  helm: helmUx,
  "tutor-d": tutorDUx,
  "symptom-checkr": symptomCheckrUx,
  "tech-noir": techNoirUx,
  wristband: wristbandUx,
  "chill-vibes-music-player": chillVibesUx,
  "bobs-big-break": bobsBigBreakUx,
  "vaultjs-validate": vaultjsValidateUx,
  "covelo-timecard-system": coveloTimecardUx,
  "pretty-paws-grooming": prettyPawsGroomingUx,
};

export const getCaseStudyUx = (slug?: string) => (slug ? caseStudyUx[slug] : undefined);
