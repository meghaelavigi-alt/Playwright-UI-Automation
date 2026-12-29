
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: false,

  workers: 1,

  reporter: 'html',

  use: {
    baseURL: 'https://www.saucedemo.com',

    browserName: 'chromium',

    headless: false,

    launchOptions: {
      args: ['--start-maximized'],
      slowMo: 1000, // Slow down by 1000ms to observe the test execution. Set to 0 for normal speed.
    },

    viewport: null,

    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
});
