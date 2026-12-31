#!/usr/bin/env node
/**
 * Validates Mani manifest schemas, sync_gitignore=false invariant,
 * zero 160000 gitlinks across meta-repos, external mirror parity,
 * and cross-manifest project parity against org/mani.yaml.
 */

import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const run = (cmd, args) =>
  execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

run('mani', ['check']);

if (fs.existsSync('external/mani.yaml')) {
  run('mani', ['-c', 'external/mani.yaml', 'check']);
}

for (const repo of ['.', 'ecosystem', 'foundation', 'external']) {
  if (fs.existsSync(`${repo}/.git`)) {
    const stage = run('git', ['-C', repo, 'ls-files', '--stage']);
    if (/^160000 /m.test(stage)) {
      console.error(`ERROR: 160000 gitlink detected in ${repo}`);
      process.exit(1);
    }
  }
}

const manifests = ['mani.yaml', 'ecosystem/mani.yaml', 'user/mani.yaml', 'external/mani.yaml'];
for (const mf of manifests) {
  if (fs.existsSync(mf)) {
    const content = fs.readFileSync(mf, 'utf8');
    if (!/^\s*sync_gitignore:\s*false\s*$/m.test(content)) {
      console.error(`ERROR: sync_gitignore: false missing in ${mf}`);
      process.exit(1);
    }
  }
}

if (fs.existsSync('external/scripts/audit-external.mjs')) {
  run('node', ['external/scripts/audit-external.mjs', '--check']);
}

const parseProjects = (args) => {
  const out = run('mani', args);
  return out
    .split(/\r?\n/)
    .slice(2)
    .map((line) => line.split('|')[1]?.trim())
    .filter(Boolean);
};

const orgProjects = new Set(parseProjects(['list', 'projects', '--output', 'markdown']));
for (const sub of ['ecosystem/mani.yaml', 'user/mani.yaml']) {
  if (fs.existsSync(sub)) {
    for (const p of parseProjects(['-c', sub, 'list', 'projects', '--output', 'markdown'])) {
      if (!orgProjects.has(p)) {
        console.error(`ERROR: project '${p}' from ${sub} is missing in org/mani.yaml`);
        process.exit(1);
      }
    }
  }
}

console.log('OK: mani schemas, sync_gitignore=false, zero 160000 gitlinks, and manifest parity verified.');
