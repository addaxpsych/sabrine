# Dr. Sabrin Badr Aldeeb website

Website for Dr. Sabrin Badr Aldeeb (د. صبرين بدر الديب), Consultant of Obstetrics & Gynecology, 15th of May City, Cairo.

Live at https://dr-sabrin.pages.dev

Arabic, right-to-left, mobile first. Built with [Astro](https://astro.build) as a fully static site and hosted on Cloudflare Pages.

## Run it

Needs Node 22.23.4 or newer (24 recommended; Cloudflare builds with the version in `.node-version`).

```bash
npm install
npm run dev        # local preview at http://localhost:4321
npm run build      # production build into ./dist
npm run check      # SEO and content checks on the build
```

## Deploying

The Cloudflare Pages project `dr-sabrin` is connected to this repository. Every push to `main` builds and publishes the site. Other branches get their own preview address.

Build command `npm run build`, output folder `dist`.

## Where things live

| What | File |
|---|---|
| Phone, WhatsApp, address, social links, hours, map, email | `src/data/site.ts` |
| The six services and their pages | `src/data/services.ts` |
| Questions and answers | `src/data/faq.ts` |
| Patient words | `src/data/testimonials.ts` |
| Health library articles | `src/content/articles/*.md` |
| Colours, type, layout | `src/styles/global.css` |
| Structured data (JSON-LD) | `src/lib/schema.ts` |
| Public address of the site | `site.url.mjs` |

## Filling in what is still missing

These are waiting on the doctor. Each one is hidden on the site until it is filled in, so nothing is invented.

| Item | Where to add it | What appears |
|---|---|---|
| Working days and hours | `hours` in `src/data/site.ts` | Hours in the contact card and in the structured data |
| Google Maps pin | `mapsUrl`, `mapsEmbedUrl`, `geo` in `src/data/site.ts` | Map link, embedded map, coordinates in the structured data |
| Email | `email` in `src/data/site.ts` | Email row in the contact card |
| Bio and credentials | `bioAr`, `credentialsAr` in `src/data/site.ts` | Extra paragraphs and a credentials list on the About page |
| Approved patient quotes | `src/data/testimonials.ts` | The testimonials section on the home page |
| Google Analytics | `analytics.gaMeasurementId` in `src/data/site.ts` | Analytics, with call, WhatsApp and address clicks sent as events |
| Own domain | `DEFAULT_SITE_URL` in `site.url.mjs` | Canonical URLs, sitemap and share tags all switch to it |

## Adding an article

Create a Markdown file in `src/content/articles/`. The file name becomes the address: `gestational-diabetes.md` is served at `/articles/gestational-diabetes/`.

```markdown
---
title: "سكر الحمل: ممكن يحصل من غير أعراض"
description: "One or two sentences, under about 155 characters. Used in Google and on cards."
category: pregnancy        # pregnancy | delivery | gynecology | planning | winter
service: pregnancy-follow-up
faq: [warning-signs]       # optional, ids from src/data/faq.ts
featured: false            # true shows it on the home page
draft: false               # true keeps it out of the build
pubDate: 2026-12-02
---

Article text. Use `##` for section headings.
```

## Content rules

- Spell the name **Sabrin**, never "Sabrine".
- Egyptian Arabic, addressed to a woman (احجزي، تابعي، اطمني). No emojis.
- No guarantees, success rates or "best" claims. No drug brand names. No clinical photos.
- Every educational page ends with the line that it does not replace a medical visit. The article and service templates add it automatically.
- An icon or illustration always sits next to a visible text label.
- Publish only text the doctor has approved. Do not publish patient names or messages without consent.

## SEO, in short

Each page has its own title, description, canonical URL and Open Graph tags. Structured data covers the practice (`Physician`), every service, every article, breadcrumbs and the FAQ page. `sitemap-index.xml`, `robots.txt` and `llms.txt` are generated at build time. Images are served as AVIF and WebP at several sizes with explicit dimensions, the font is self-hosted, and the pages ship no JavaScript.

`npm run check` reads the built site and reports an error if a page is missing any of these, has a broken internal link, or breaks a content rule above. Run it before pushing.
