/**
 * Local & Live Lighthouse Audit Runner (`npm run audit [url]`)
 * Runs headless Lighthouse against local vite preview (or a live URL),
 * prints a concise pass/fail table, and writes zero stray files to root.
 */
import fs from 'fs';
import { spawn } from 'child_process';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = resolve(__dirname, '..');
const TEMP_DIR = resolve(ROOT_DIR, 'temp');
const OUT_FILE = resolve(TEMP_DIR, 'lh-audit.json');
const PORT = 4173;

const c = {
  green: (s) => `\x1b[32m${s}\x1b[0m`,
  yellow: (s) => `\x1b[33m${s}\x1b[0m`,
  red: (s) => `\x1b[31m${s}\x1b[0m`,
  dim: (s) => `\x1b[2m${s}\x1b[0m`,
  bold: (s) => `\x1b[1m${s}\x1b[0m`
};

function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForServer(url, tries = 20) {
  for (let i = 0; i < tries; i += 1) {
    try {
      const res = await fetch(url);
      if (res.ok) return true;
    } catch {
      // Wait and retry
    }
    await wait(300);
  }
  return false;
}

function runProcess(cmd, args) {
  return new Promise((res) => {
    const child = spawn(cmd, args, { cwd: ROOT_DIR, stdio: 'inherit', shell: process.platform === 'win32' });
    child.on('close', (code) => res(code || 0));
  });
}

function printReport() {
  if (!fs.existsSync(OUT_FILE)) return 1;
  const data = JSON.parse(fs.readFileSync(OUT_FILE, 'utf8'));
  const cats = data.categories || {};
  console.log(`\n${c.bold('Lighthouse Audit Summary')}\n`);

  let hasSub100 = false;
  for (const [, cat] of Object.entries(cats)) {
    const score = Math.round((cat.score || 0) * 100);
    const badge = score === 100 ? c.green(`${score}/100`) : score >= 90 ? c.yellow(`${score}/100`) : c.red(`${score}/100`);
    console.log(`  ${cat.title.padEnd(20)} ${badge}`);
    if (score < 100) {
      hasSub100 = true;
      cat.auditRefs.forEach((ref) => {
        const audit = data.audits[ref.id];
        if (audit && audit.score !== null && audit.score < 1) {
          console.log(`    ${c.dim('└─')} ${audit.id}: ${audit.title} ${c.dim(audit.displayValue || '')}`);
        }
      });
    }
  }
  console.log('');
  return hasSub100 ? 1 : 0;
}

async function main() {
  const customUrl = process.argv[2];
  const targetUrl = customUrl || `http://localhost:${PORT}`;
  let previewProc = null;

  if (!customUrl) {
    if (!fs.existsSync(resolve(ROOT_DIR, 'dist', 'index.html'))) {
      console.error(c.red('Missing dist/index.html. Run "npm run build" first.'));
      process.exit(1);
    }
    console.log(c.dim(`Starting vite preview on ${targetUrl}...`));
    previewProc = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], {
      cwd: ROOT_DIR,
      stdio: 'ignore',
      shell: process.platform === 'win32'
    });
    const ready = await waitForServer(targetUrl);
    if (!ready) {
      previewProc.kill();
      console.error(c.red(`Preview server did not start on ${targetUrl}`));
      process.exit(1);
    }
  }

  fs.mkdirSync(TEMP_DIR, { recursive: true });
  const code = await runProcess('npx', [
    'lighthouse', targetUrl,
    '--only-categories=performance,accessibility,best-practices,seo',
    '--output=json', `--output-path=${OUT_FILE}`,
    '--chrome-flags=--headless --no-sandbox',
    '--quiet'
  ]);

  if (previewProc) previewProc.kill();
  const exitCode = code === 0 ? printReport() : code;
  if (fs.existsSync(OUT_FILE)) fs.unlinkSync(OUT_FILE);
  if (fs.existsSync(TEMP_DIR) && fs.readdirSync(TEMP_DIR).length === 0) fs.rmdirSync(TEMP_DIR);
  process.exit(exitCode);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
