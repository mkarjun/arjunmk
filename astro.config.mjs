// @ts-check
import { defineConfig } from 'astro/config';

// Sitemap, robots.txt and llms.txt are generated from src/data/profile.ts (see src/pages/*.ts).
export default defineConfig({
  site: 'https://mkarjun.com',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  compressHTML: true,
});
