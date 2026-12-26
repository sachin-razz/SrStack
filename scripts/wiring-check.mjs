#!/usr/bin/env node
// Finds newly added symbols in a git diff that have 0 production callers
// (separating production callers from test/example callers) and flags obvious stubs.
//
// Usage:
//   node scripts/wiring-check.mjs                 # checks HEAD~1..HEAD
//   node scripts/wiring-check.mjs --base main     # checks main...HEAD
//   node scripts/wiring-check.mjs --staged        # checks staged diff
//   node scripts/wiring-check.mjs --strict        # exit 1 if any UNWIRED or STUB found
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';

const args = process.argv.slice(2);
const has = (flag) => args.includes(flag);
const valueOf = (flag) => {
  const i = args.indexOf(flag);
  return i !== -1 && args[i + 1] ? args[i + 1] : undefined;
};

if (has('--help') || has('-h')) {
  console.log(`SrStack wiring-check — find newly added symbols with no production callers.

Usage:
  node scripts/wiring-check.mjs [--base <ref> | --staged] [--strict] [--repo <dir>]`);
  process.exit(0);
}

const repo = resolve(valueOf('--repo') ?? process.cwd());
const strict = has('--strict');
const diffArgs = has('--staged')
  ? ['diff', '--cached', '-U0']
  : ['diff', `${valueOf('--base') ?? 'HEAD~1'}..HEAD`, '-U0'];

const CODE_EXT = new Set(['.rs', '.py', '.js', '.mjs', '.cjs', '.ts', '.tsx', '.jsx', '.go']);
const SKIP_DIR = new Set(['.git', 'node_modules', 'target', 'dist', 'build', '.venv', '__pycache__', '.next']);
const TEST_PATH = /(^|\/)(tests?|__tests__|specs?|examples?|benches|bench|research|scratch)(\/|$)|\.(test|spec)\.[^/]+$|_test\.(go|rs|py)$|^test_[^/]+\.py$/;

const isTestFile = (rel) => TEST_PATH.test(rel.replaceAll('\\', '/'));

const SYMBOL_RE = [
  /^\+(?!\+\+)\s*(?:pub(?:\([^)]*\))?\s+)?(?:async\s+)?fn\s+([a-zA-Z_]\w*)\s*[<(]/, // Rust
  /^\+(?!\+\+)\s*(?:async\s+)?def\s+([a-zA-Z_]\w*)\s*\(/, // Python
  /^\+(?!\+\+)\s*class\s+([a-zA-Z_]\w*)\s*[:(]/, // Python
  /^\+(?!\+\+)\s*export\s+(?:async\s+)?function\s+([a-zA-Z_]\w*)\s*[<(]/, // JS/TS
  /^\+(?!\+\+)\s*export\s+(?:default\s+)?class\s+([a-zA-Z_]\w*)\s*[{<]/, // JS/TS
  /^\+(?!\+\+)\s*export\s+const\s+([a-zA-Z_]\w*)\s*=/, // JS/TS
  /^\+(?!\+\+)\s*func\s+(?:\([^)]+\)\s*)?([a-zA-Z_]\w*)\s*\(/, // Go
];

const IGNORE_NAMES = new Set(['main', 'new', 'default', 'init', 'setup', 'teardown', '__init__', '__str__', '__repr__', 'fmt', 'drop']);
const STUB_RE = /^\+(?!\+\+)\s*(?:todo!\(|unimplemented!\(|pass\s*$|return\s+\{\s*["'](?:success|status)["']\s*:\s*(?:True|true|["']ok["'])\s*\})/;

let diff = '';
try {
  diff = execFileSync('git', diffArgs, { cwd: repo, encoding: 'utf8' });
} catch (err) {
  console.error(`git ${diffArgs.join(' ')} failed: ${err.message}`);
  process.exit(1);
}

const added = []; // { file, name }
const stubs = []; // { file, line }
let curFile = null;

for (const raw of diff.split('\n')) {
  if (raw.startsWith('+++ b/')) {
    curFile = raw.slice(6);
    continue;
  }
  if (!curFile || !CODE_EXT.has(extname(curFile)) || isTestFile(curFile)) continue;

  if (STUB_RE.test(raw)) {
    stubs.push({ file: curFile, line: raw.slice(1).trim() });
  }
  for (const re of SYMBOL_RE) {
    const m = raw.match(re);
    if (m && !IGNORE_NAMES.has(m[1]) && !m[1].startsWith('test_') && !m[1].startsWith('Test')) {
      added.push({ file: curFile, name: m[1] });
      break;
    }
  }
}

const unique = [];
const seen = new Set();
for (const item of added) {
  const k = `${item.file}:${item.name}`;
  if (!seen.has(k)) {
    seen.add(k);
    unique.push(item);
  }
}

function walk(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIR.has(e.name)) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (CODE_EXT.has(extname(e.name))) out.push(p);
  }
  return out;
}

const allFiles = unique.length > 0 ? walk(repo).filter((p) => existsSync(p)) : [];
const contents = new Map(allFiles.map((p) => [p.slice(repo.length + 1).replaceAll('\\', '/'), readFileSync(p, 'utf8')]));

const unwired = [];
for (const { file, name } of unique) {
  const re = new RegExp(`\\b${name}\\b`, 'g');
  let prodRefs = 0;
  let testRefs = 0;
  for (const [rel, text] of contents) {
    const count = (text.match(re) ?? []).length;
    if (count === 0) continue;
    // Subtract 1 for the defining occurrence in its own file.
    const refs = rel === file ? Math.max(0, count - 1) : count;
    if (isTestFile(rel)) testRefs += refs;
    else prodRefs += refs;
  }
  if (prodRefs === 0) unwired.push({ file, name, testRefs });
}

if (unique.length === 0 && stubs.length === 0) {
  console.log('wiring-check: no newly added production symbols or stubs in diff.');
  process.exit(0);
}

console.log(`wiring-check: ${unique.length} new production symbol(s), ${unwired.length} unwired, ${stubs.length} stub line(s).`);
for (const u of unwired) {
  const note = u.testRefs > 0 ? ` (${u.testRefs} test ref(s) only)` : ' (0 refs)';
  console.log(`  UNWIRED  ${u.file} :: ${u.name}${note}`);
}
for (const s of stubs) {
  console.log(`  STUB     ${s.file} :: ${s.line}`);
}

if (strict && (unwired.length > 0 || stubs.length > 0)) {
  process.exit(1);
}
