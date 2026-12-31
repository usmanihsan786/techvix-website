// npm test          build, then everything in Chromium, Firefox and WebKit
// npx playwright test --project=chromium tests/pod.spec.js   one file in one browser (after a build)
import { defineConfig, devices } from '@playwright/test';

const PORT = 4641;
const TRACKED = 4642; // a second build with obviously fake analytics IDs, only for tests/analytics.spec.js
const onceOnly = /(accessibility|server|seo)\.spec\.js/; // same result in every browser

export default defineConfig({
  testDir: 'tests',
  outputDir: 'test-results',
  fullyParallel: true,
  workers: process.env.CI ? 4 : 14,
  timeout: 45000,
  forbidOnly: !!process.env.CI,
  retries: 0, // a test that only passes the second time is a finding
  reporter: [['list'], ['json', { outputFile: 'test-results/results.json' }]],
  use: { baseURL: `http://127.0.0.1:${PORT}`, trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] }, testIgnore: onceOnly },
    { name: 'webkit', use: { ...devices['Desktop Safari'] }, testIgnore: onceOnly },
  ],
  webServer: [
    { command: `node tests/server.mjs dist ${PORT}`, port: PORT, reuseExistingServer: false },
    {
      command: `npx vite build --outDir dist-test --logLevel error && node tests/server.mjs dist-test ${TRACKED}`,
      port: TRACKED,
      reuseExistingServer: false,
      env: { VITE_META_PIXEL_ID: '000000000000000', VITE_GA4_ID: 'G-TEST000000', VITE_WEB3FORMS_KEY: 'test-key-not-real' },
    },
  ],
});
export const TRACKED_URL = `http://127.0.0.1:${TRACKED}`;
