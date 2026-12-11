import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';
import { codeTheme } from './src/lib/code-theme.js';

export default defineConfig({
  site: 'https://rassul.dev',
  output: 'static',
  trailingSlash: 'always',
  redirects: {
    '/blog/tag/thoughts': '/blog/',
    '/blog/tag/open-source': '/blog/tag/projects/',
    '/blog/why-astro': '/blog/',
  },
  devToolbar: { enabled: false },
  markdown: {
    processor: satteri({
      features: { smartPunctuation: false },
      hastPlugins: [{
        name: 'external-links',
        element: {
          filter: ['a'],
          visit(node, ctx) {
            const href = node.properties?.href;
            if (typeof href !== 'string') return;
            let url;
            try {
              url = new URL(href, 'https://rassul.dev');
            } catch {
              return;
            }
            if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
            if (url.origin === 'https://rassul.dev') return;
            ctx.setProperty(node, 'target', '_blank');
          },
        },
      }],
    }),
    shikiConfig: {
      themes: { light: codeTheme, dark: codeTheme },
    },
  },
});
