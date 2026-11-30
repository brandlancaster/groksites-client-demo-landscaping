# Wrenloam Landscape Co. — portfolio demo (Grok Sites)

Static, mobile-first sample website for **Wrenloam Landscape Co.**, a *fictional* landscape and lawn care company in the hills around **Wrennvale** (a fictional town). Built as a portfolio demo for [Grok Sites](https://gs-groksites.pages.dev).

Plain HTML/CSS/JS. No build step. **Demo only** — every page is `noindex, nofollow`. A slim banner and footer line state that this is a demo and that the business is fictional.

Live: https://gs-demo-landscaping.pages.dev  
Cloudflare Pages project: `gs-demo-landscaping`  
GitHub: https://github.com/brandlancaster/groksites-client-demo-landscaping

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, services, featured sample work, plan teasers, sample testimonial, CTA |
| `services.html` | Lawn care plans, design and install, hardscape, irrigation, seasonal cleanup |
| `plans.html` | Sample weekly and biweekly maintenance tiers, with a comparison table |
| `portfolio.html` | Sample project gallery with filters (lawn, planting, hardscape, water) |
| `about.html` | Approach (illustrative only) and service area, with a map placeholder (`#service-area`) |
| `estimate.html` | Free estimate form (property size and services) and a map placeholder |
| `404.html` | Not-found page (Cloudflare Pages serves it automatically) |
| `styles.css` | Shared styles. Theme colors are CSS variables in `:root` |
| `script.js` | Mobile menu, portfolio filters, sample form, footer year |
| `favicon.svg`, `og-image.jpg` | Icon and 1200×630 social preview |
| `images/` | Generated sample photographs (optimized WebP). Source JPEGs live in `images/src/` and are not deployed |

Preview locally:

```bash
python3 -m http.server 8996
```

Then open http://127.0.0.1:8996/

## How to edit

**Colors and typography.** Change the CSS variables at the top of `styles.css` (`--ink`, `--mist`, `--leaf`, `--boxwood`, `--pollen`, and the font stacks `--font` / `--display`). The site uses Newsreader and Figtree from Google Fonts, with Georgia and system-ui fallbacks.

**Copy.** Edit the HTML files directly. Header, nav, and footer are repeated on every page — if you change a nav label, phone number, or email, update all seven HTML files.

**Estimate form.** `#estimate-form` is front-end only. In `script.js`, the submit handler prevents the default action and shows a sample confirmation. Nothing is sent. To wire it later, replace that handler with a form service or backend.

**Sample content.** Testimonials are labeled “Sample testimonial.” Plan prices are marked as sample and are not an offer. Photographs are generated imagery for this demo, not a real portfolio. Phone `(555) 555-0136`, email `hello@wrenloam.example.com`, and the Orchard Rill Road address are placeholders. Hours on the estimate page are marked as sample. The about page does not claim licenses, awards, or years in business.

**Photographs.** Replace files in `images/` with real, approved project photos (keep the same filenames, or update the `src` attributes). Keep images reasonably small; the current WebP files are resized for a fast static site. Originals can be stored in `images/src/` (gitignored).

**Map.** The about and estimate pages use a stylized SVG placeholder, not a live map embed. Replace `.map-ph` with a real map only when a real address is approved.

## Fictional business details

- **Name:** Wrenloam Landscape Co.
- **Location:** 27 Orchard Rill Road, Wrennvale (fictional town)
- **Phone:** (555) 555-0136
- **Email:** hello@wrenloam.example.com
- **Palette:** cedar ink `#14221C`, mist `#E7EEE6`, limestone paper `#F7F5EE`, fern `#3F7A48`, boxwood `#1B4A3A`, pollen `#D1A54A`

**Photographs on GitHub.** `images/*.webp` and `og-image.jpg` are committed in this repo and deployed to Cloudflare Pages.

## Deploy notes

This repo is static and can be published from the repo root (no output directory). Do not deploy `_preview/` or `images/src/`. A custom 404 should point at `404.html`.
