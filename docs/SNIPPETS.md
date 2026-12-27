# VanillaSSG Drop-In Snippets

Copy-pasteable, zero-dependency HTML and CSS modules built strictly on `src/styles/tokens.css`. Paste only what your site needs so `main.css` stays lean and under the 24 KB inline budget.

---

## 1. Accessible FAQ Accordion (Zero JS)

```html
<section class="faq-list" aria-labelledby="faq-heading">
  <h2 id="faq-heading">Frequently asked questions</h2>
  <details>
    <summary>Does this work offline?</summary>
    <p>Yes. Static HTML and inlined styles load cleanly with minimal overhead.</p>
  </details>
  <details>
    <summary>How much does hosting cost?</summary>
    <p>$0/month on Cloudflare Pages, GitHub Pages, or Netlify free tiers.</p>
  </details>
</section>
```

```css
.faq-list { display: grid; gap: 0.75rem; margin: 3rem 0; }
.faq-list details {
  background: var(--color-surface);
  border: var(--card-border);
  border-radius: var(--radius-card);
  box-shadow: var(--card-shadow);
  padding: 1.1rem 1.35rem;
}
.faq-list summary { font-weight: 600; cursor: pointer; color: var(--color-ink); }
.faq-list p { margin-top: 0.6rem; color: var(--color-muted); }
```

---

## 2. Two-Tier Pricing Grid

```html
<section class="pricing-grid" aria-label="Pricing">
  <article class="price-card">
    <span class="status-pill">Starter</span>
    <h3>Free</h3>
    <p class="price-num">$0<span>/mo</span></p>
    <ul>
      <li>Core features included</li>
      <li>Offline-first local storage</li>
    </ul>
    <a href="#" class="btn btn-secondary">Get started</a>
  </article>
  <article class="price-card is-featured">
    <span class="status-pill">Pro</span>
    <h3>Studio</h3>
    <p class="price-num">$9<span>/mo</span></p>
    <ul>
      <li>Cloud sync &amp; backups</li>
      <li>Priority updates</li>
    </ul>
    <a href="#" class="btn btn-primary">Start free trial</a>
  </article>
</section>
```

```css
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 1.25rem;
  margin: 3rem 0;
}
.price-card {
  background: var(--color-surface);
  border: var(--card-border);
  border-radius: var(--radius-card);
  box-shadow: var(--card-shadow);
  padding: 1.75rem;
  display: grid;
  gap: 0.85rem;
  align-content: start;
}
.price-card.is-featured { background: var(--color-surface-alt); }
.price-num { font-size: 2.2rem; font-weight: 800; color: var(--color-ink); }
.price-num span { font-size: 0.95rem; font-weight: 500; color: var(--color-muted); }
.price-card ul { padding-left: 1.15rem; color: var(--color-muted); }
```

---

## 3. Cookie-Free Analytics Slot

Add inside `<head>` only when deploying to production (replace domain with yours):

```html
<!-- Cloudflare Web Analytics (no cookies, < 2 KB) -->
<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "YOUR_TOKEN"}'></script>
```

---

## 4. Minimal PWA Manifest (`public/manifest.webmanifest`)

```json
{
  "name": "MySite",
  "short_name": "MySite",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#f4f3ef",
  "theme_color": "#0f766e",
  "icons": [
    { "src": "/apple-touch-icon.png", "sizes": "180x180", "type": "image/png" },
    { "src": "/favicon.svg", "sizes": "any", "type": "image/svg+xml" }
  ]
}
```

Link inside `<head>`:

```html
<link rel="manifest" href="/manifest.webmanifest">
```
