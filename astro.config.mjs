import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const base = '/portfolio';

export default defineConfig({
  site: 'https://taysong252.github.io/portfolio/',
  base,
  trailingSlash: 'always',
  output: 'static',
  vite: { plugins: [tailwindcss()], build: { cssMinify: true } },
});
