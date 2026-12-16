
import { ProjectType } from '../../types/project';
import { getCllctveProject } from './projects/cllctve';
import { getTutorDProject } from './projects/tutorD';
import { getTechNoirProject } from './projects/techNoir';
import { getWristbandProject } from './projects/wristband';
import { getChillVibesProject } from './projects/chillVibes';
import { getBobsBigBreakProject } from './projects/bobsBigBreak';
import { getSymptomCheckrProject } from './projects/symptomCheckr';
import { getLitmusAIProject } from './projects/litmusAI';
import { getScentStackProject } from './projects/scentStack';
import { getStaybookedProject } from './projects/staybooked';
import { getCoveloTimecardProject } from './projects/coveloTimecard';
import { getPrettyPawsGroomingProject } from './projects/prettyPawsGrooming';
import { getMotorflowProject } from './projects/motorflow';
import { getHelmProject } from './projects/helm';
import { getHealthAtHomeProject } from './projects/healthAtHome';
import { getGlamHouseProject } from './projects/glamHouse';
import { getVocCopilotProject } from './projects/vocCopilot';

// Map of ID to project getter functions
const projectGetters: Record<number, () => ProjectType> = {
  1: getCllctveProject,
  2: getTutorDProject,
  3: getTechNoirProject,
  6: getWristbandProject,
  7: getChillVibesProject,
  8: getBobsBigBreakProject,
  9: getSymptomCheckrProject,
  10: getLitmusAIProject,
  12: getScentStackProject,
  13: getStaybookedProject,
  14: getCoveloTimecardProject,
  15: getPrettyPawsGroomingProject,
  16: getMotorflowProject,
  17: getHelmProject,
  18: getHealthAtHomeProject,
  19: getGlamHouseProject,
  20: getVocCopilotProject,
};

// Map of slug to project ID - FIXED to ensure correct mapping
const slugToIdMap: Record<string, number> = {
  'cllctve-platform': 1,
  'tutor-d': 2,
  'tech-noir': 3,
  'wristband': 6,
  'chill-vibes-music-player': 7,
  'bobs-big-break': 8,
  'symptom-checkr': 9,
  'litmus-ai': 10,
  'scent-stack': 12,
  'staybooked': 13,
  'covelo-timecard-system': 14,
  'pretty-paws-grooming': 15,
  'motorflow': 16,
  'helm': 17,
  'health-at-home': 18,
  'glam-house': 19,
  'voc-copilot': 20,
};

// Get a predefined project by ID
export const getPredefinedProjectById = (id: number): ProjectType | null => {
  const getterFn = projectGetters[id];
  return getterFn ? getterFn() : null;
};

// Get a predefined project by slug
export const getPredefinedProjectBySlug = (slug: string): ProjectType | null => {
  const id = slugToIdMap[slug];
  if (id === undefined) return null;
  return getPredefinedProjectById(id);
};

// Get all predefined projects synchronously for instant route placeholders.
export const getAllPredefinedProjectsSync = (): ProjectType[] => {
  const projects: ProjectType[] = [];

  for (const id of Object.keys(projectGetters).map(Number)) {
    const project = getPredefinedProjectById(id);
    if (project) projects.push(project);
  }

  return projects;
};

// Get all predefined projects
export const getAllPredefinedProjects = async (): Promise<ProjectType[]> =>
  getAllPredefinedProjectsSync();

// Check if a project ID is for a predefined project
export const isPredefinedProject = (id: number): boolean => {
  return id in projectGetters;
};

// Check if a project slug is for a predefined project
export const isPredefinedProjectSlug = (slug: string): boolean => {
  return slug in slugToIdMap;
};
