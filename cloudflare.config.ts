import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'mymotion',
    compatibilityDate: '2026-12-14',
    entrypoint: './workers/app.ts',
    workersDev: true,
    observability: {
      enabled: true,
      issues: {
        enabled: true,
      },
    },
    domains: ['knyaka.dev'],
  },
});
