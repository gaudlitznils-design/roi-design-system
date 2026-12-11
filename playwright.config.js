import { defineConfig } from '@playwright/test';

// Alle Tests laufen gegen die gebaute Site (npm run build) über einen kleinen statischen Server.
export default defineConfig({
  testDir: 'tests',
  timeout: 90_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4173', trace: 'off', screenshot: 'off', reducedMotion: 'reduce' },
  webServer: {
    command: 'node scripts/serve.mjs',
    url: 'http://localhost:4173/dist/site/index.html',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000
  }
});
