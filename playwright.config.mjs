import { defineConfig } from '@playwright/test';
import { browserOptions } from './scripts/browser.mjs';
import { join } from 'node:path';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4321',
    reducedMotion: 'reduce',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium', launchOptions: browserOptions() } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  webServer: {
    command: `"${process.execPath}" "${join(process.cwd(), 'node_modules', 'astro', 'bin', 'astro.mjs')}" preview --host 127.0.0.1 --port 4321`,
    url: 'http://127.0.0.1:4321',
    reuseExistingServer: !process.env.CI,
  },
});
