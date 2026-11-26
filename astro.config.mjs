import { defineConfig } from 'astro/config';
import remarkRefs from './src/lib/remark-refs.mjs';

const base = '/belgique-crises';

export default defineConfig({
  site: 'https://ouaisfieu.github.io',
  base,
  trailingSlash: 'always',
  markdown: {
    remarkPlugins: [[remarkRefs, { base }]],
  },
});
