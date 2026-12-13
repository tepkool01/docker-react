import { createFilter, transformWithOxc } from 'vite';
import { defineConfig } from 'vitest/config';

const isSource = createFilter('src/**/*.js');
const jsx = { runtime: 'classic' };

export default defineConfig({
  envDir: false,
  // The demo uses JSX in .js files and the classic React 16 runtime.
  plugins: [{
    name: 'jsx-in-source',
    enforce: 'pre',
    transform(code, id) {
      if (isSource(id)) {
        return transformWithOxc(code, id, { lang: 'jsx', jsx });
      }
    },
  }],
  optimizeDeps: {
    rolldownOptions: {
      moduleTypes: { '.js': 'jsx' },
      transform: { jsx },
    },
  },
  define: { 'process.env.PUBLIC_URL': JSON.stringify('') },
  server: { port: 3000, strictPort: true },
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setupTests.js'],
  },
});
