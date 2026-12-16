// Fails when a project page would fall back to the generic "Interface
// evidence" copy (written for CLLCTVE) or to "Interface view N" captions.
// Every project needs its own entry in interfaceEvidenceCopyBySlug and a
// caption in screenCopyBySlug for each image it lists, unless its slug is in
// the legacy list below. Do not add new slugs to the legacy list: write the
// copy instead.
//
// Run: node scripts/check-interface-copy.mjs
import fs from "node:fs";
import path from "node:path";

const evidenceFile = "src/components/project/ProjectInterfaceEvidence.tsx";
const projectsDir = "src/services/api/projects";

// Projects that predate this check and still use the shared copy or have
// their own page layout. Shrink this list over time; never grow it.
const legacy = new Set([
  "bobs-big-break",
  "chill-vibes-music-player",
  "cllctve-platform",
  "covelo-timecard-system",
  "glam-house",
  "health-at-home",
  "helm",
  "improv-learning",
  "pretty-paws-grooming",
  "scent-stack",
  "tutor-d",
]);

const evidence = fs.readFileSync(evidenceFile, "utf8");

const section = (startMarker, endMarker) => {
  const start = evidence.indexOf(startMarker);
  const end = evidence.indexOf(endMarker, start);
  if (start === -1 || end === -1) {
    throw new Error(`Could not find ${startMarker} in ${evidenceFile}`);
  }
  return evidence.slice(start, end);
};

const screenCopy = section("const screenCopyBySlug", "const excludedScreenSourcesBySlug");
const evidenceCopy = section("const interfaceEvidenceCopyBySlug", "const compactItems");

const slugBlock = (source, slug) => {
  const re = new RegExp(`\\n  "?${slug.replace(/[-]/g, "\\-")}"?: \\{`);
  const match = re.exec(source);
  if (!match) return null;
  const rest = source.slice(match.index + 1);
  const next = rest.slice(1).search(/\n  ["a-z][^\n]*: \{/);
  return next === -1 ? rest : rest.slice(0, next + 1);
};

const failures = [];

for (const file of fs.readdirSync(projectsDir)) {
  if (!file.endsWith(".ts")) continue;
  const source = fs.readFileSync(path.join(projectsDir, file), "utf8");
  const slug = source.match(/slug:\s*"([^"]+)"/)?.[1];
  if (!slug || legacy.has(slug)) continue;

  if (!slugBlock(evidenceCopy, slug)) {
    failures.push(`${slug}: no entry in interfaceEvidenceCopyBySlug`);
  }

  const imagesBlock = source.match(/images:\s*\[([\s\S]*?)\]/)?.[1] || "";
  const images = [...imagesBlock.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  const captions = slugBlock(screenCopy, slug) || "";
  // A labelled entry in the project's own visuals list also captions it.
  const visualsBlock = source.match(/visuals:\s*\[([\s\S]*?)\n\s*\],/)?.[1] || "";
  for (const image of images) {
    if (!captions.includes(`"${image}"`) && !visualsBlock.includes(`"${image}"`)) {
      failures.push(`${slug}: no caption in screenCopyBySlug for ${image}`);
    }
  }
}

if (failures.length) {
  console.error("Projects would show the generic interface copy:");
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log("Interface copy check passed.");
