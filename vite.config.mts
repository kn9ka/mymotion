import { cloudflare } from '@cloudflare/vite-plugin';
import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    port: 3000,
  },
  build: {
    minify: 'oxc',
  },
  environments: {
    ssr: {
      build: {
        sourcemap: true,
      },
    },
  },
  plugins: [tailwindcss(), cloudflare(), reactRouter()],
});
