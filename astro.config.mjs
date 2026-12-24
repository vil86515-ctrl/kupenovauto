import { defineConfig } from 'astro/config';

// Pages are built as plain .html files (bmw-330d.html, pricelist.html) so every
// existing link and Google result keeps working after the move to Astro.
export default defineConfig({
  site: 'https://www.kupenovauto.com',
  build: { format: 'file' },
  trailingSlash: 'never',
  compressHTML: false
});
