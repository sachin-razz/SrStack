#!/usr/bin/env node
import { cpSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const skillsDir = join(root, 'skills');
const templatesDir = join(root, 'templates');
const prTemplate = join(root, '.github', 'pull_request_template.md');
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
  npx github:sachin-razz/SrStack init [--dest <dir>]

Commands:
  init              Scaffold leftovers.md, plans/, vendor/README.md, and
                    .github/pull_request_template.md (never overwrites existing files)

Options:
  --list            List available skills
  --global, -g      Install into ~/.agents/skills instead of ./.agents/skills
  --skill <name>    Install only a single skill (repeatable via comma: a,b)
  --dest <dir>      Target directory (for skills or init)
  --help, -h        Show this help`);
  process.exit(0);
}

if (args[0] === 'init') {
  const target = resolve(valueOf('--dest') ?? process.cwd());
  const files = [
    ['leftovers.md', join(templatesDir, 'leftovers.md')],
    ['plans/architecture.md', join(templatesDir, 'plans', 'architecture.md')],
    ['plans/implemented-log.md', join(templatesDir, 'plans', 'implemented-log.md')],
    ['plans/issue_and_new_features.md', join(templatesDir, 'plans', 'issue_and_new_features.md')],
    ['plans/decisions.md', join(templatesDir, 'plans', 'decisions.md')],
    ['vendor/README.md', join(templatesDir, 'vendor', 'README.md')],
    ['.github/pull_request_template.md', prTemplate],
  ];
  const created = [];
  const skipped = [];
  for (const [rel, src] of files) {
    const out = join(target, rel);
    if (existsSync(out)) {
      skipped.push(rel);
      continue;
    }
    mkdirSync(dirname(out), { recursive: true });
    cpSync(src, out);
    created.push(rel);
  }
  console.log(`Scaffolded SrStack layout in ${target}:`);
  for (const f of created) console.log(`  + ${f}`);
  for (const f of skipped) console.log(`  = ${f} (kept existing)`);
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
