import path from 'node:path';
import { defineConfig, type Plugin, type ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function localeRoutes(): Plugin {
  const install = (middlewares: ViteDevServer['middlewares']) => {
    middlewares.use((req, res, next) => {
      const url = new URL(req.url ?? '/', 'http://localhost');
      if (url.pathname === '/') {
        res.writeHead(307, { Location: '/th' + url.search });
        res.end();
        return;
      }
      const match = /^\/(th|en)\/?$/.exec(url.pathname);
      if (match) req.url = '/' + match[1] + '.html' + url.search;
      next();
    });
  };

  return {
    name: 'locale-routes',
    configureServer: ({ middlewares }) => install(middlewares),
    configurePreviewServer: ({ middlewares }) => install(middlewares),
  };
}

export default defineConfig({
  plugins: [localeRoutes(), react(), tailwindcss()],
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: ['index.html', 'th.html', 'en.html'],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
