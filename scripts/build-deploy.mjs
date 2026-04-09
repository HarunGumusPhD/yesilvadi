#!/usr/bin/env node
/**
 * Yeşil Vadi Evleri — build:deploy
 *
 * Runs `next build` (which already produces ./out) and then assembles the
 * ./deploy folder into a Hostinger-ready layout:
 *
 *   deploy/public_html/      (copy of ./out)
 *   deploy/leads-config.php.template
 *   deploy/import.sql
 *   deploy/README.md
 *   deploy/deploy-bundle.zip (optional, if `zip` CLI is available)
 */

import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, existsSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const outDir = join(root, 'out');
const deployDir = join(root, 'deploy');
const publicHtmlDir = join(deployDir, 'public_html');

function log(msg) { process.stdout.write(`[build:deploy] ${msg}\n`); }
function sh(cmd, opts = {}) { execSync(cmd, { stdio: 'inherit', cwd: root, ...opts }); }

// 1) Ensure ./out exists (run next build if not)
if (!existsSync(outDir)) {
  log('No ./out found — running `next build`…');
  sh('npx next build');
}

// 2) Clean publishable target inside deploy/
if (existsSync(publicHtmlDir)) {
  rmSync(publicHtmlDir, { recursive: true, force: true });
}
mkdirSync(publicHtmlDir, { recursive: true });

// 3) Copy ./out → deploy/public_html
log('Copying ./out → deploy/public_html');
cpSync(outDir, publicHtmlDir, { recursive: true });

// 4) Copy SQL schema into deploy/
const sqlSrc = join(root, 'db', 'import.sql');
const sqlDst = join(deployDir, 'import.sql');
if (existsSync(sqlSrc)) {
  cpSync(sqlSrc, sqlDst);
  log('Copied db/import.sql → deploy/import.sql');
}

// 5) Sanity check: verify the PHP endpoint and .htaccess made it through
const mustExist = [
  'public_html/index.html',
  'public_html/api/leads.php',
  'public_html/.htaccess',
  'leads-config.php.template',
  'import.sql',
  'README.md'
];
let missing = [];
for (const f of mustExist) {
  if (!existsSync(join(deployDir, f))) missing.push(f);
}
if (missing.length) {
  console.error('[build:deploy] MISSING files in deploy bundle:');
  missing.forEach((m) => console.error('  - ' + m));
  process.exit(1);
}

// 6) Optionally produce a zip for easy File Manager upload
try {
  const zipPath = join(deployDir, 'public_html.zip');
  if (existsSync(zipPath)) rmSync(zipPath);
  sh(`cd deploy/public_html && zip -rq ../public_html.zip . -x '*.DS_Store'`);
  log('Created deploy/public_html.zip');
} catch (err) {
  log('zip CLI not available — skipping deploy/public_html.zip (upload the folder instead)');
}

log('Done. Upload:');
log('  1) Contents of deploy/public_html → Hostinger public_html');
log('  2) deploy/leads-config.php.template → rename + fill → one folder above public_html');
log('  3) deploy/import.sql → phpMyAdmin → Import');
