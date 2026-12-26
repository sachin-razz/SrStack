#!/usr/bin/env node
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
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
  --global, -g      Install globally instead of into the current project
  --claude          Target Claude Code folder (.claude/skills or ~/.claude/skills)
  --skill <name>    Install specific skill(s), comma-separated (e.g. a,b)
  --with-deps       Include linked companion skills when using --skill
  --force           Overwrite existing skill folders (default: skip existing)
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

function linkedDeps(skillName) {
  const text = readFileSync(join(skillsDir, skillName, 'SKILL.md'), 'utf8');
  const deps = new Set();
  for (const m of text.matchAll(/\]\(\.\.\/([^/)]+)\/SKILL\.md\)/g)) {
    if (available.includes(m[1]) && m[1] !== skillName) deps.add(m[1]);
  }
  return [...deps];
}

const requested = valueOf('--skill');
let selected = requested
  ? requested.split(',').map((s) => s.trim()).filter(Boolean)
  : available;

const unknown = selected.filter((name) => !available.includes(name));
if (unknown.length > 0) {
  console.error(`Unknown skill(s): ${unknown.join(', ')}\nRun with --list to see available skills.`);
  process.exit(1);
}

if (requested && has('--with-deps')) {
  const seen = new Set(selected);
  const queue = [...selected];
  while (queue.length > 0) {
    const cur = queue.pop();
    for (const dep of linkedDeps(cur)) {
      if (!seen.has(dep)) {
        seen.add(dep);
        queue.push(dep);
      }
    }
  }
  selected = [...seen].sort();
}

const folder = has('--claude') ? '.claude' : '.agents';
const customDest = valueOf('--dest');
const dest = customDest
  ? resolve(customDest)
  : has('--global') || has('-g')
    ? join(homedir(), folder, 'skills')
    : join(process.cwd(), folder, 'skills');

const force = has('--force');
const installed = [];
const skipped = [];

mkdirSync(dest, { recursive: true });
for (const name of selected) {
  const out = join(dest, name);
  if (existsSync(out) && !force) {
    skipped.push(name);
    continue;
  }
  cpSync(join(skillsDir, name), out, { recursive: true, force: true });
  installed.push(name);
}

console.log(`SrStack skills in ${dest}:`);
for (const name of installed) console.log(`  + ${name}`);
for (const name of skipped) console.log(`  = ${name} (kept existing; pass --force to overwrite)`);

if (requested) {
  const present = new Set([...selected, ...available.filter((n) => existsSync(join(dest, n)))]);
  const missing = new Set();
  for (const name of selected) {
    for (const dep of linkedDeps(name)) {
      if (!present.has(dep)) missing.add(dep);
    }
  }
  if (missing.size > 0) {
    console.warn(`\nWarning: missing linked skill(s): ${[...missing].sort().join(', ')}`);
    console.warn('Re-run with --with-deps to install linked skills as well.');
  }
}

console.log('\nTip: start with the `srstack-mode` router skill.');
