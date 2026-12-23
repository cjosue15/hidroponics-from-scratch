import { defineConfig } from 'vite';

export default defineConfig({
  base: './',   // rutas relativas: funciona en un dominio propio o en una subcarpeta
  server: { port: 4173, strictPort: true },
  preview: { port: 4174 },
});
