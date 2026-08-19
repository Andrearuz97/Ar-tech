import { globSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const pages = globSync('**/*.html', {
  cwd: import.meta.dirname,
  exclude: ['dist/**', 'node_modules/**'],
});

export default defineConfig({
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((page) => [page.replaceAll('/', '-').replace('.html', ''), resolve(import.meta.dirname, page)]),
      ),
    },
  },
});
