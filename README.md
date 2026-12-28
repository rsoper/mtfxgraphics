# MTFX Graphics

Hugo site for **mtfxgraphics.com** — a single-page shop showcase for race car
wraps, commercial fleet graphics, custom apparel, and stickers.

- **Design system:** [`DESIGN.md`](DESIGN.md) (the reference Stitch draft lives in
  `stitch_mtfx_graphics_business_website/` and is not published).
- **Static site generator:** Hugo 0.173.2 (standard build, no Node/Tailwind).
- **Hosting:** GitHub Pages via GitHub Actions, custom domain `mtfxgraphics.com`.

## Local development

```sh
brew install hugo        # installs the current Hugo; pin 0.173.2 in CI
hugo server              # http://localhost:1313/
hugo --gc --minify       # production build into public/
```

There is no Node build step. CSS and JS are bundled/minified/fingerprinted by
Hugo's asset pipeline.

## Editing content

| What | Where |
| --- | --- |
| Hero, section headings/intros, contact copy, sidebar heading/standards | `content/_index.md` |
| Services (cards + sidebar quick links) | `data/services.yaml` |
| Previous jobs / portfolio cards | `data/builds.yaml` |
| Sidebar external links | `data/external_links.yaml` |
| Business name, hours, tagline, credentials, form endpoint, social meta | `hugo.yaml` |
| Colors, fonts, motion, spacing tokens | `assets/css/tokens.css` |

### Swapping in real photos

Demo photos live in `assets/images/`:

- `hero-bay.jpg` — featured build hero image
- `mtfx-logo.png` — logo (extracted from the draft; replace with a vector logo when available)
- `work/race-livery.png`, `work/fleet-van.png`, `work/pit-crew-merch.png`, `work/stickers.png`

Replace a file (keeping the name) or update the `image:` path in
`content/_index.md` / `data/builds.yaml`. Hugo automatically generates
responsive WebP renditions at the widths defined in the templates, so source
images should be at least ~1400px wide. Also update each item's `alt` text.

The demo images are placeholders and contain third-party-looking brand marks —
do not ship them as real portfolio work.

### Contact form

The form posts to whatever URL is set in `hugo.yaml`:

```yaml
params:
  formEndpoint: "https://formspree.io/f/your-form-id"
```

- **Empty (current state):** submitting shows an honest "online messaging isn't
  connected yet" notice; nothing is sent.
- **Set (e.g. a Formspree endpoint):** JS posts `name`, `contact`, `message` and
  shows success/error states in-page. If JS is unavailable, the browser falls
  back to a normal form POST. A `_gotcha` honeypot field is included.

### Placeholders to replace before launch

- [ ] Contact form endpoint (destination inbox)
- [ ] Real phone/email/address and business hours (footer currently shows
      placeholder hours and no direct contact details)
- [ ] Real Instagram/Facebook/swatch/apparel URLs in `data/external_links.yaml`
      (currently generic `instagram.com`, `facebook.com`, etc.)
- [ ] Real portfolio images and project copy
- [ ] Verify the "3M & Avery Certified" credential before publishing
- [ ] Vector logo / favicon polish

## Structure

```text
hugo.yaml                 # Site config, business params, form endpoint
content/_index.md         # Home page copy
data/                     # Editable lists: builds, services, external links
assets/
  css/                    # tokens.css, base.css, components.css, sections.css
  js/main.js              # Mobile nav, job filter, form handling
  images/                 # Logo, hero, work images (processed by Hugo)
layouts/
  baseof.html
  home.html
  _partials/              # head, header, footer, icon, logo, responsive-image
  404.html
static/
  CNAME                   # mtfxgraphics.com
  favicon.svg
  fonts/                  # Self-hosted WOFF2 fonts + OFL licenses
.github/workflows/deploy.yml
```

## Deployment (GitHub Pages + custom domain)

1. Push this repo to `github.com/rsoper/mtfxgraphics` (`main` branch).
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Set **Custom domain** to `mtfxgraphics.com` and enable **Enforce HTTPS**
   once the DNS check passes. `static/CNAME` also publishes the domain with
   each build.
4. At your DNS provider, point the apex domain at GitHub Pages:

   | Type | Host | Value |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `rsoper.github.io` |

   `www` is optional; if added, GitHub Pages redirects `www.mtfxgraphics.com`
   to the canonical apex domain.

5. Every push to `main` (or manual **Run workflow**) builds with Hugo 0.173.2
   and deploys through the official Pages actions. The workflow passes the
   configured Pages URL as `--baseURL`, so links match the domain set in
   repository settings.

Before cutting DNS over, the site can be previewed at the default Pages URL
(`https://rsoper.github.io/mtfxgraphics/`) until the custom domain is set.
