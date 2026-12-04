# mkarjun.com

Personal site of Arjun Manoj Kumar, built with [Astro](https://astro.build) and served by GitHub Pages at https://mkarjun.com behind Cloudflare.

## Working on it

```sh
npm ci
npm run dev          # local server at http://localhost:4321
npm run build        # static site in dist/
npm run check        # type-check (astro check)
npm run check:site   # links, anchors, canonicals, JSON-LD, FAQ match, social images, no em dashes
npm run images       # regenerate og-image.png, og/*.png and icons from profile.ts (needs Playwright)
```

Node 22.23.4 or later (see `.nvmrc`).

## Deploying

Pushes to `main` build and deploy through `.github/workflows/deploy.yml`; pull requests only build and check.

**Before the first merge of this Astro version**, switch the repository to Actions deploys: Settings > Pages > Build and deployment > Source = **GitHub Actions**. The old branch deploy stays live until the first Actions deploy finishes. If the switch happens after the merge, Pages would publish the raw repository (README as the home page). After the first deploy, check that the custom domain still reads mkarjun.com and that Enforce HTTPS is on.

A weekly scheduled build picks up new Hashnode posts. GitHub turns scheduled workflows off after 60 days without repository activity; when GitHub emails about it, re-enable the workflow from the Actions tab, or run it by hand (Run workflow) after publishing a post.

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

- Change facts only in `src/data/profile.ts`. Pages, JSON-LD, the sitemap, llms.txt and the OG images all read from it (run `npm run images` after a change that affects the images). The FAQ answers in `faqs()` are written out as sentences, so a role, date or result change also needs them edited by hand.
- On any content change, update `SITE.lastUpdated` in `profile.ts`. Years of experience is a hand-set number there (next change: 7 from December 2027).
- The paper's author order is confirmed (Arjun first, then Ajay Nath S A, then Dr. Binesh T), so the paper page shows "How to cite" and the site says "first author". `PAPER.authors` must stay in paper order. When a DOI or proceedings link exists, set `PAPER.doi` or `PAPER.proceedingsUrl`: the status text updates everywhere, the BibTeX switches to @inproceedings, and a DOI also adds the Scholar `citation_*` tags.
- Feed posts newer than the newest entry in `ARTICLES` are added automatically at build time. To give one a reviewed summary, add it to `ARTICLES`.
- The FAQ text is used for both the visible FAQ and the FAQPage JSON-LD; `check:site` fails if they drift.
- Articles from an employer's blog link to the employer's copy while it is live, and to the Hashnode mirror after.
- Role or date changes also need the linked resume and CV PDFs updated.

© Arjun Manoj Kumar. All rights reserved.
