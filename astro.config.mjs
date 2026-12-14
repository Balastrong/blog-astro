import { defineConfig, passthroughImageService } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import autoprefixer from 'autoprefixer';
import icon from 'astro-icon';
import tailwindcss from 'tailwindcss';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import partytown from '@astrojs/partytown';
import react from '@astrojs/react';
import { readingTimeRemarkPlugin } from './src/utils/frontmatter.mjs';

import { SITE } from './src/config.mjs';

export default defineConfig({
  site: SITE.origin,
  base: SITE.basePathname,

  output: 'static',
  compressHTML: true,

  image: {
    service: passthroughImageService(),
  },

  markdown: {
    processor: unified({ remarkPlugins: [readingTimeRemarkPlugin] }),
  },

  integrations: [
    sitemap(),
    mdx(),
    react(),
    ...(SITE.googleAnalyticsId ? [partytown({ config: { forward: ['dataLayer.push', 'gtag'] } })] : []),
    icon(),
  ],

  vite: {
    css: {
      postcss: {
        plugins: [tailwindcss(), autoprefixer()],
      },
    },
  },
});
