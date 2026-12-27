import fs from 'fs';
import { resolve } from 'path';

export function smartAssetInlinerPlugin(rootDir, isProd) {
  const CSS_INLINE_LIMIT = 24 * 1024; // Inline CSS up to 24 KB (~5 KB gzipped)
  const JS_INLINE_LIMIT = 5 * 1024;   // Inline critical JS up to 5 KB

  return {
    name: 'smart-asset-inliner-plugin',
    enforce: 'post',
    apply: 'build',
    closeBundle() {
      if (!isProd) return;
      const distDir = resolve(rootDir, 'dist');
      const assetsDir = resolve(distDir, 'assets');
      if (!fs.existsSync(distDir) || !fs.existsSync(assetsDir)) return;

      const assetFiles = fs.readdirSync(assetsDir);
      const cssMap = new Map();
      const jsMap = new Map();

      assetFiles.forEach((file) => {
        const full = resolve(assetsDir, file);
        const content = fs.readFileSync(full, 'utf8');
        const size = Buffer.byteLength(content, 'utf8');
        if (file.endsWith('.css')) cssMap.set(file, { content, size });
        if (file.endsWith('.js')) jsMap.set(file, { content, size });
      });

      const htmlFiles = [];
      function collectHtml(dir) {
        fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
          const res = resolve(dir, entry.name);
          if (entry.isDirectory() && entry.name !== 'assets') collectHtml(res);
          else if (entry.isFile() && entry.name.endsWith('.html')) htmlFiles.push(res);
        });
      }
      collectHtml(distDir);

      let inlinedCssCount = 0;
      let externalCssCount = 0;
      let inlinedJsCount = 0;
      let externalJsCount = 0;

      htmlFiles.forEach((file) => {
        let content = fs.readFileSync(file, 'utf8');

        content = content.replace(/<link[^>]+href="\/?assets\/([^"]+\.css)"[^>]*>/gi, (match, name) => {
          const asset = cssMap.get(name);
          if (!asset) return match;
          if (asset.size <= CSS_INLINE_LIMIT) {
            inlinedCssCount += 1;
            return `<style>${asset.content}</style>`;
          }
          externalCssCount += 1;
          return `<link rel="preload" href="/assets/${name}" as="style"><link rel="stylesheet" href="/assets/${name}">`;
        });

        const deferredScripts = [];
        content = content.replace(/<script\s+type="module"\s+crossorigin\s+src="\/assets\/([^"]+\.js)"><\/script>/gi, (match, name) => {
          const asset = jsMap.get(name);
          if (asset && asset.size <= JS_INLINE_LIMIT) {
            inlinedJsCount += 1;
            deferredScripts.push(`<script type="module">${asset.content}</script>`);
          } else {
            externalJsCount += 1;
            deferredScripts.push(match);
          }
          return '';
        });

        if (deferredScripts.length > 0) {
          content = content.replace('</body>', `${deferredScripts.join('')}</body>`);
        }

        fs.writeFileSync(file, content, 'utf8');
      });

      const cssLabel = externalCssCount === 0 ? 'Inlined' : `${inlinedCssCount} inlined, ${externalCssCount} external`;
      const jsLabel = externalJsCount === 0 ? 'Inlined' : `${inlinedJsCount} inlined, ${externalJsCount} external`;
      console.log(`[Smart Asset Inliner] Processed ${htmlFiles.length} HTML files (CSS: ${cssLabel}, JS: ${jsLabel}).`);

      cssMap.forEach((asset, name) => {
        if (asset.size > CSS_INLINE_LIMIT) {
          console.warn(`[Lighthouse Guard] ${name} (${(asset.size / 1024).toFixed(2)} KB) exceeds ${CSS_INLINE_LIMIT / 1024} KB inline budget.`);
        }
      });
      jsMap.forEach((asset, name) => {
        if (asset.size > JS_INLINE_LIMIT) {
          console.warn(`[Lighthouse Guard] ${name} (${(asset.size / 1024).toFixed(2)} KB) exceeds ${JS_INLINE_LIMIT / 1024} KB inline budget.`);
        }
      });
    }
  };
}
