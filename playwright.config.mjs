import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:49067';
export default defineConfig({
  testDir: './tests/browser',
  workers: 1,
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome',
    permissions: ['clipboard-read', 'clipboard-write'],
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 49067',
    url: baseURL,
    timeout: 60000,
  },
});
