#!/usr/bin/env node
import { cpSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const skillsDir = join(root, 'skills');
const args = process.argv.slice(2);

const has = (flag) => args.includes(flag);
const valueOf = (flag) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : undefined;
};

if (has('--help') || has('-h')) {
  console.log(`SrStack installer

Usage:
  npx github:sachin-razz/SrStack [options]

Options:
  --list            List available skills
  --global, -g      Install into ~/.agents/skills instead of ./.agents/skills
  --skill <name>    Install only a single skill (repeatable via comma: a,b)
  --dest <dir>      Install into a custom directory
  --help, -h        Show this help`);
  process.exit(0);
}

const available = readdirSync(skillsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(join(skillsDir, d.name, 'SKILL.md')))
  .map((d) => d.name)
  .sort();

if (has('--list')) {
  console.log(available.join('\n'));
  process.exit(0);
}

const requested = valueOf('--skill');
const selected = requested
  ? requested.split(',').map((s) => s.trim()).filter(Boolean)
  : available;

const unknown = selected.filter((name) => !available.includes(name));
if (unknown.length > 0) {
  console.error(`Unknown skill(s): ${unknown.join(', ')}\nRun with --list to see available skills.`);
  process.exit(1);
}

const customDest = valueOf('--dest');
const dest = customDest
  ? resolve(customDest)
  : has('--global') || has('-g')
    ? join(homedir(), '.agents', 'skills')
    : join(process.cwd(), '.agents', 'skills');

mkdirSync(dest, { recursive: true });
for (const name of selected) {
  cpSync(join(skillsDir, name), join(dest, name), { recursive: true, force: true });
}

console.log(`Installed ${selected.length} SrStack skill(s) into ${dest}:`);
for (const name of selected) console.log(`  - ${name}`);
console.log('\nTip: start with the `srstack-mode` router skill.');
