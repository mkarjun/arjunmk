# mkarjun.com

Personal site of Arjun Manoj Kumar, built with [Astro](https://astro.build) and served by GitHub Pages at https://mkarjun.com behind Cloudflare.

## Working on it

```sh
npm ci
npm run dev          # local server at http://localhost:4321
npm run build        # static site in dist/
npm run check:site   # links, anchors, JSON-LD, FAQ match, titles and descriptions
npm run images       # regenerate og-image.png, og/*.png and icons (needs Playwright)
```

Pushes to `main` build and deploy through `.github/workflows/deploy.yml`. In the repository settings, Pages must use **Source: GitHub Actions**. A weekly scheduled build picks up new posts from the Hashnode feed.

## Where things live

| Path | Purpose |
| --- | --- |
| `src/data/profile.ts` | Every fact on the site: roles, dates, paper, projects, articles, FAQ, routes |
| `src/lib/schema.ts` | JSON-LD builders; every page points at one Person `@id` |
| `src/lib/articles.ts` | Article list: the static list plus newer Hashnode posts at build time |
| `src/pages/` | Pages, plus `sitemap.xml`, `llms.txt` and `llms-full.txt` generated from the data |
| `src/styles/global.css` | Design tokens and layout (light and dark) |
| `public/` | robots.txt, CNAME, images and icons |
| `scripts/` | Image generation and post-build checks |
| `legacy/v2/` | The previous single-page site, kept for reference; not deployed |

## Keeping it consistent

- Change facts only in `src/data/profile.ts`. Pages, JSON-LD, the sitemap and llms.txt all read from it.
- On any content change, update `SITE.lastUpdated` in `profile.ts`.
- The FAQ text is used for both the visible FAQ and the FAQPage JSON-LD; `check:site` fails if they drift.
- Articles from an employer's blog link to the employer's copy while it is live, and to the Hashnode mirror after.
- Role or date changes also need the linked resume and CV PDFs updated.

© Arjun Manoj Kumar. All rights reserved.
