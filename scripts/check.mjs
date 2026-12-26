#!/usr/bin/env node
// Validates SrStack skills: frontmatter, folder-name match, unique names,
// relative Markdown links, and README.md catalog coverage.
// Optional: SRSTACK_DENY_REGEX="foo|bar" node scripts/check.mjs
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const skillsDir = join(root, 'skills');
const readme = readFileSync(join(root, 'README.md'), 'utf8');
const denyPattern = process.env.SRSTACK_DENY_REGEX
  ? new RegExp(process.env.SRSTACK_DENY_REGEX, 'i')
  : null;

const errors = [];
const seenNames = new Set();
let linkCount = 0;

const dirs = readdirSync(skillsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

for (const dir of dirs) {
  const file = join(skillsDir, dir, 'SKILL.md');
  if (!existsSync(file)) {
    errors.push(`missing SKILL.md: skills/${dir}`);
    continue;
  }
  const text = readFileSync(file, 'utf8');
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) {
    errors.push(`missing YAML frontmatter: skills/${dir}/SKILL.md`);
    continue;
  }
  const name = fm[1].match(/^name:\s*(.+)$/m)?.[1]?.trim();
  const hasDesc = /^description:\s*\S/m.test(fm[1]);
  if (!name) errors.push(`missing name in frontmatter: skills/${dir}/SKILL.md`);
  else {
    if (name !== dir) errors.push(`frontmatter name "${name}" != dir "${dir}"`);
    if (seenNames.has(name)) errors.push(`duplicate skill name: ${name}`);
    seenNames.add(name);
  }
  if (!hasDesc) errors.push(`missing description in frontmatter: skills/${dir}/SKILL.md`);

  if (!readme.includes(`skills/${dir}/SKILL.md`)) {
    errors.push(`skill not listed in README.md: ${dir}`);
  }

  for (const m of text.matchAll(/\]\((\.\.?\/[^)#]+)\)/g)) {
    linkCount++;
    const target = resolve(dirname(file), m[1]);
    if (!existsSync(target)) {
      errors.push(`broken link in skills/${dir}/SKILL.md: ${m[1]}`);
    }
  }

  if (denyPattern && denyPattern.test(text)) {
    errors.push(`forbidden term matched in skills/${dir}/SKILL.md`);
  }
}

if (errors.length > 0) {
  console.error(`SrStack check failed (${errors.length} issue(s)):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`SrStack check passed: ${dirs.length} skills, ${linkCount} relative links, 0 errors.`);
