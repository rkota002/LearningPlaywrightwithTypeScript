import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/BrowserContext.spec.ts',
  timeout: 90000,
  use: {
    browserName: 'chromium',
    headless: false,
    viewport: null,
    launchOptions: { args: ['--start-maximized'] },
  },
});
