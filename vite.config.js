import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { homeDataFrom } from './src/lib/homeData.js';

// Puts the home data in the page and tells the browser about the App chunk up
// front, so the first screen does not wait for one download after another.
function fastHome() {
  let base = '/';
  const readData = (file) => JSON.parse(readFileSync(new URL(`./public/data/${file}`, import.meta.url), 'utf8'));
  return {
    name: 'fast-home',
    configResolved(config) { base = config.base; },
    transformIndexHtml: {
      order: 'post',
      handler(_html, { bundle = {} }) {
        const home = homeDataFrom(readData(readData('manifest.json').files.core));
        const app = Object.values(bundle).find((chunk) => chunk.name === 'App' && chunk.type === 'chunk');
        const styles = [...(app?.viteMetadata?.importedCss || [])];
        return [
          ...(app ? [{ tag: 'link', attrs: { rel: 'modulepreload', crossorigin: true, href: base + app.fileName }, injectTo: 'head' }] : []),
          ...styles.map((file) => ({ tag: 'link', attrs: { rel: 'preload', as: 'style', href: base + file, crossorigin: true }, injectTo: 'head' })),
          {
            tag: 'script',
            attrs: { type: 'application/json', id: 'home-data' },
            children: JSON.stringify(home).replaceAll('<', '\\u003c'),
            injectTo: 'body',
          },
        ];
      },
    },
  };
}

export default defineConfig({
  base: '/korean-core-starter/',
  plugins: [svelte(), fastHome()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test-setup.js'],
    exclude: ['**/node_modules/**', '**/dist/**', '**/.omo/**'],
  },
});
