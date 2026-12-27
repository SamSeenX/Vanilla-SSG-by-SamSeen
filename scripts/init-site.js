/**
 * Interactive Site Initializer CLI (`npm run init`)
 * Prompts for site name, domain, archetype (1-9), and default theme,
 * then strips template demos and configures a clean starter project.
 */
import fs from 'fs';
import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { cleanDemo } from './clean-demo.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = resolve(__dirname, '..');
const ARCH_CSS_DIR = resolve(ROOT_DIR, 'src', 'styles', 'archetypes');

const ARCHETYPES = [
  { key: '1', name: 'Technical Spec', file: null, css: [] },
  { key: '2', name: 'Big Hero Launch', file: 'styles/hero-launch.html', css: ['hero-launch.css', 'hero-launch-sections.css'] },
  { key: '3', name: 'Game & App Showcase', file: 'styles/showcase.html', css: ['game-showcase.css'] },
  { key: '4', name: 'Editorial Magazine', file: 'styles/magazine.html', css: ['magazine.css'] },
  { key: '5', name: 'Web Directory', file: 'styles/directory.html', css: ['directory.css'] },
  { key: '6', name: 'Cozy Pastel', file: 'styles/cozy-pastel.html', css: ['cozy-pastel.css'] },
  { key: '7', name: 'Playful & Tactile', file: 'styles/playful.html', css: ['playful.css'] },
  { key: '8', name: 'Visual Studio', file: 'styles/studio.html', css: ['studio.css'] },
  { key: '9', name: 'Service & Booking', file: 'styles/service.html', css: ['service.css'] }
];

const THEMES = ['paper', 'expressive', 'graphite'];

function updateSiteConfig(siteName, domain) {
  const cleanDomain = domain.replace(/^https?:\/\//, '').replace(/\/+$/, '');
  const siteUrl = `https://${cleanDomain}`;
  const cfg = `export const SITE_URL = '${siteUrl}';
export const SITE_DOMAIN = '${cleanDomain}';
export const SITE_NAME = '${siteName.replace(/'/g, "\\'")}';
export const SITEMAP_URL = \`\${SITE_URL}/sitemap.xml\`;
export const OG_IMAGE_URL = \`\${SITE_URL}/og-thumbnail.png\`;
`;
  fs.writeFileSync(resolve(__dirname, 'site-config.js'), cfg, 'utf8');
}

function applyArchetype(arch, siteName, domain) {
  if (arch.file) {
    const srcPath = resolve(ROOT_DIR, arch.file);
    if (fs.existsSync(srcPath)) {
      let html = fs.readFileSync(srcPath, 'utf8');
      html = html.replace(/<p[^>]*>[\s\S]*?← All landing styles[\s\S]*?<\/p>\s*/i, '');
      html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="https://${domain}/">`);
      html = html.replace(/<title>[^<]*<\/title>/, `<title>${siteName}</title>`);
      fs.writeFileSync(resolve(ROOT_DIR, 'index.html'), html, 'utf8');
    }
  }

  if (fs.existsSync(ARCH_CSS_DIR)) {
    const keep = new Set(arch.css);
    fs.readdirSync(ARCH_CSS_DIR).forEach((f) => {
      if (!keep.has(f)) fs.unlinkSync(resolve(ARCH_CSS_DIR, f));
    });
  }
}

function applyThemeDefault(theme) {
  if (!THEMES.includes(theme)) return;
  const syncPath = resolve(__dirname, 'sync-layout.js');
  if (!fs.existsSync(syncPath)) return;
  let content = fs.readFileSync(syncPath, 'utf8');
  content = content.replace(/t='(?:paper|expressive|graphite)'/, `t='${theme}'`);
  fs.writeFileSync(syncPath, content, 'utf8');
}

async function main() {
  const rl = readline.createInterface({ input, output });
  console.log('\nVanillaSSG Site Initializer\n');

  try {
    const siteName = (await rl.question('Site name (MySite): ')).trim() || 'MySite';
    const domain = (await rl.question('Production domain (example.com): ')).trim() || 'example.com';

    console.log('\nChoose a landing page archetype:');
    ARCHETYPES.forEach((a) => console.log(`  ${a.key}. ${a.name}`));
    const choice = (await rl.question('Style [1-9] (2): ')).trim() || '2';
    const arch = ARCHETYPES.find((a) => a.key === choice) || ARCHETYPES[1];

    const themeInput = (await rl.question('Default theme [paper/expressive/graphite] (paper): ')).trim().toLowerCase() || 'paper';
    const theme = THEMES.includes(themeInput) ? themeInput : 'paper';

    const confirm = (await rl.question(`\nInitialize "${siteName}" (${domain}) with ${arch.name} + ${theme}? This removes demo pages. [y/N]: `)).trim().toLowerCase();
    if (confirm !== 'y' && confirm !== 'yes') {
      console.log('Cancelled. No files were changed.');
      return;
    }

    applyArchetype(arch, siteName, domain);
    cleanDemo();
    updateSiteConfig(siteName, domain);
    applyThemeDefault(theme);

    console.log(`\nInitialized "${siteName}" cleanly.`);
    console.log('Next steps: run "npm run dev" or "npm run build && npm run check".\n');
  } finally {
    rl.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
