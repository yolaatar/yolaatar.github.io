import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://yolaatar.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  // Off because it turns double hyphens into long dashes.
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
});
