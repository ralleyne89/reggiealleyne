// Fails when decorative "01 / 02" numbering comes back into the site.
// Numbers are kept only for real sequences (journey steps, process steps,
// usability tasks), and those render as plain 1, 2, 3 — never zero-padded.
// Use MarkIcon (src/components/ui/MarkIcon.tsx) for decorative markers and
// StageDots for "screen 2 of 4" position indicators.
//
// Run: node scripts/check-decorative-numbers.mjs
import fs from "node:fs";
import path from "node:path";

const roots = ["src"];
const skip = [
  // Figma frame codes (W01, P01) and canvas data are real identifiers.
  "src/config/figmaCanvas.ts",
  "src/config/figmaCanvasDrafts.json",
  "src/config/caseStudyUx",
];

const rules = [
  { name: "zero-padded index", re: /padStart\(\s*2\s*,\s*["']0["']\s*\)/ },
  { name: "zero-padded CSS counter", re: /decimal-leading-zero/ },
  { name: "hard-coded numeral span", re: /<span>\s*0[1-9]\s*<\/span>/ },
  { name: "numeral eyebrow", re: /["'`]0[1-9]\s*\/\s*[A-Za-z]/ },
  { name: "numeral section prop", re: /index=["']0[1-9]["']/ },
  { name: "zero-prefixed JSX number", re: /(^|>)\s*0\{/ },
];

const files = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (skip.some((s) => full.startsWith(s))) continue;
    if (entry.isDirectory()) walk(full);
    else if (/\.(tsx?|css)$/.test(entry.name)) files.push(full);
  }
};
roots.forEach(walk);

const failures = [];
for (const file of files) {
  const lines = fs.readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return; // comments may describe the rule
    for (const rule of rules) {
      if (rule.re.test(line)) failures.push(`${file}:${i + 1}  ${rule.name}: ${line.trim()}`);
    }
  });
}

if (failures.length) {
  console.error(`Decorative numbering found (${failures.length}). Use MarkIcon or StageDots instead:\n`);
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`PASS: no decorative numbering in ${files.length} files.`);
