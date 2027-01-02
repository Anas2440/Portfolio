import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const routes = new Set(['/experiments', '/experiments/engineer', '/experiments/world-builder', '/experiments/product-lab']);

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  publicDir: fileURLToPath(new URL('../public', import.meta.url)),
  appType: 'mpa',
  plugins: [react(), {
    name: 'local-experiment-routes',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const path = request.url?.split('?')[0].replace(/\/$/, '');
        if (path && routes.has(path)) request.url = '/index.html';
        if (path === '' || (path?.startsWith('/experiments/') && !routes.has(path))) {
          response.statusCode = 404;
          response.end('Open /experiments to compare the prototypes.');
          return;
        }
        next();
      });
    },
  }],
  server: { host: '127.0.0.1', port: 4174, strictPort: true, fs: { allow: [fileURLToPath(new URL('..', import.meta.url))] } },
});
