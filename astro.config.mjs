import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import svelte from '@astrojs/svelte';
import { tablas, porcentajes } from './src/markdown.js';

export default defineConfig({
  base: process.env.BASE_PATH || '/',   // para publicar en una subcarpeta: BASE_PATH=/mi-repo pnpm build
  server: { port: 4173 },
  vite: { server: { strictPort: true } },   // el progreso se guarda por dirección: no cambies de puerto sin avisar
  integrations: [mdx(), svelte()],
  markdown: {
    syntaxHighlight: false,
    processor: satteri({ features: { smartPunctuation: false }, hastPlugins: [tablas, porcentajes] }),
  },
});
