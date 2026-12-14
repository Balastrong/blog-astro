import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import autoprefixer from 'autoprefixer';
import icon from 'astro-icon';
import tailwindcss from 'tailwindcss';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import partytown from '@astrojs/partytown';
import react from '@astrojs/react';
import { readingTimeRemarkPlugin } from './src/utils/frontmatter.mjs';

import { BLOG, SITE } from './src/config.mjs';

export default defineConfig({
  site: SITE.origin,
  base: SITE.basePathname,

  output: 'static',
  redirects: {
    '/contributions': '/projects/#contributions',
    '/community-projects': '/projects/#community',
  },
  prefetch: { prefetchAll: true },
  compressHTML: true,

  markdown: {
    processor: unified({ remarkPlugins: [readingTimeRemarkPlugin] }),
  },

  integrations: [
    sitemap({
      filter: (url) => {
        const [section, page] = new URL(url).pathname.split('/').filter(Boolean);

        if (section === 'contributions' || section === 'community-projects') return false;
        if (section === BLOG.tag.pathname) return !BLOG.tag.noindex;
        if (section === BLOG.series.pathname) return !BLOG.series.noindex;
        if (section === BLOG.list.pathname) return !BLOG.list.noindex && page === undefined;

        return true;
      },
    }),
    mdx(),
    react(),
    ...(SITE.googleAnalyticsId ? [partytown({ config: { forward: ['dataLayer.push', 'gtag'] } })] : []),
    icon(),
  ],

  vite: {
    css: {
      postcss: {
        plugins: [
          tailwindcss(),
          autoprefixer(),
          {
            postcssPlugin: 'inter-font-display',
            Declaration: {
              'font-display'(decl) {
                if (decl.source?.input.file?.includes('@fontsource/inter/')) decl.value = 'optional';
              },
            },
          },
        ],
      },
    },
  },
});
