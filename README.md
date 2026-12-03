# mkarjun.com

Personal profile site of Arjun Manoj Kumar, served by GitHub Pages at https://mkarjun.com.

A single static `index.html` with inline CSS and JS; no build step.

| File | Purpose |
| --- | --- |
| `index.html` | The site, including JSON-LD structured data |
| `robots.txt`, `sitemap.xml` | Crawler policy (search and AI answer engines allowed) and sitemap |
| `llms.txt` | Plain-text summary for LLM-based answer engines |
| `og-image.png` | 1200×630 social preview image |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Icons |

When adding an article, also add it to the JSON-LD `#articles` list in `index.html` and to `llms.txt`.

On any content change, set the same date in the ProfilePage `dateModified` (index.html), `<lastmod>` in `sitemap.xml` and `Last updated` in `llms.txt`. Keep each FAQPage JSON-LD answer word-for-word identical to its visible `.faq-answer` (`&amp;` in HTML, `&` in JSON). Role or date changes go into index.html (hero, About, timeline, FAQ, JSON-LD `worksFor` and `description`), llms.txt and the linked resume PDFs together.

© Arjun Manoj Kumar. All rights reserved.
