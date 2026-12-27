/**
 * Pre-Flight Health Checker (`npm run check`)
 * Verifies sub-200-line .js/.css limits, ARD manifest validity,
 * llms.txt header compliance, and internal HTML links.
 */
import fs from 'fs';
import { resolve, dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = resolve(__dirname, '..');
const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', 'temp', 'public']);

const c = {
  green: (s) => `\x1b[32m${s}\x1b[0m`,
  red: (s) => `\x1b[31m${s}\x1b[0m`,
  cyan: (s) => `\x1b[36m${s}\x1b[0m`,
  dim: (s) => `\x1b[2m${s}\x1b[0m`,
  bold: (s) => `\x1b[1m${s}\x1b[0m`
};

function walk(dir, exts, skip = SKIP_DIRS) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, exts, skip));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

function checkLineLimits() {
  const codeFiles = [
    ...walk(resolve(ROOT_DIR, 'src'), ['.js', '.css']),
    ...walk(resolve(ROOT_DIR, 'scripts'), ['.js'])
  ];
  const rootVite = resolve(ROOT_DIR, 'vite.config.js');
  if (fs.existsSync(rootVite)) codeFiles.push(rootVite);

  const violations = [];
  for (const file of codeFiles) {
    const lines = fs.readFileSync(file, 'utf8').split('\n').length;
    if (lines > 200) {
      violations.push(`${file.replace(ROOT_DIR + '/', '')} (${lines} lines)`);
    }
  }
  return { count: codeFiles.length, violations };
}

function checkArdManifest() {
  const ardPath = resolve(ROOT_DIR, 'public', '.well-known', 'ard.json');
  if (!fs.existsSync(ardPath)) return ['Missing public/.well-known/ard.json'];
  try {
    const ard = JSON.parse(fs.readFileSync(ardPath, 'utf8'));
    const issues = [];
    if (!Array.isArray(ard.entries) || ard.entries.length === 0) {
      issues.push('ard.json has no entries');
    } else {
      for (const entry of ard.entries) {
        if (entry.type === 'text/markdown') {
          issues.push(`${entry.displayName || 'entry'}: text/markdown missing profile="urn:air:agent-skills"`);
        }
      }
    }
    return issues;
  } catch (err) {
    return [`Invalid JSON in ard.json: ${err.message}`];
  }
}

function checkLlmsTxt() {
  const llmsPath = resolve(ROOT_DIR, 'public', 'llms.txt');
  if (!fs.existsSync(llmsPath)) return ['Missing public/llms.txt'];
  const content = fs.readFileSync(llmsPath, 'utf8').trim();
  if (!content.startsWith('# ')) return ['public/llms.txt must start with a "# Title" heading'];
  return [];
}

function checkInternalLinks() {
  const htmlFiles = walk(ROOT_DIR, ['.html']);
  const broken = [];
  const hrefRegex = /href="(\/[^"#?]*)"/g;

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    let match;
    while ((match = hrefRegex.exec(html)) !== null) {
      const target = match[1];
      if (target.startsWith('/assets/') || target.startsWith('/images/') || target.startsWith('/og/') || target.startsWith('/src/')) continue;
      const rel = target === '/' ? 'index.html' : target.replace(/^\//, '');
      const candidates = [
        resolve(ROOT_DIR, rel),
        resolve(ROOT_DIR, rel, 'index.html'),
        resolve(ROOT_DIR, 'public', rel)
      ];
      if (!candidates.some((p) => fs.existsSync(p))) {
        broken.push(`${file.replace(ROOT_DIR + '/', '')} -> ${target}`);
      }
    }
  }
  return { pages: htmlFiles.length, broken: [...new Set(broken)] };
}

function run() {
  console.log(`\n${c.bold('VanillaSSG Health Check')}\n`);
  let failed = false;

  const lines = checkLineLimits();
  if (lines.violations.length === 0) {
    console.log(`  ${c.green('✓')} Line limits     ${c.dim(`${lines.count} .js/.css files all <= 200 lines`)}`);
  } else {
    failed = true;
    console.log(`  ${c.red('✗')} Line limits     ${lines.violations.join(', ')}`);
  }

  const ardIssues = checkArdManifest();
  if (ardIssues.length === 0) {
    console.log(`  ${c.green('✓')} ARD manifest    ${c.dim('public/.well-known/ard.json valid')}`);
  } else {
    failed = true;
    console.log(`  ${c.red('✗')} ARD manifest    ${ardIssues.join('; ')}`);
  }

  const llmsIssues = checkLlmsTxt();
  if (llmsIssues.length === 0) {
    console.log(`  ${c.green('✓')} llms.txt        ${c.dim('Header & presence verified')}`);
  } else {
    failed = true;
    console.log(`  ${c.red('✗')} llms.txt        ${llmsIssues.join('; ')}`);
  }

  const links = checkInternalLinks();
  if (links.broken.length === 0) {
    console.log(`  ${c.green('✓')} Internal links  ${c.dim(`Checked ${links.pages} HTML pages, 0 broken`)}`);
  } else {
    failed = true;
    console.log(`  ${c.red('✗')} Internal links  ${links.broken.length} broken:`);
    links.broken.slice(0, 10).forEach((b) => console.log(`      ${c.dim('└─')} ${b}`));
  }

  console.log('');
  process.exit(failed ? 1 : 0);
}

run();
