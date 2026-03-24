// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  timeout: 40 * 1000, // 40 seconds Timeout for each test
  expect: {
    timeout: 10 * 1000, // Timeout for each assertion
  },
  reporter: 'html',

  use: {
    browserName: 'chromium',
    headless: true, // avoid using --headed in cmd
    screenshot : 'on', // screen shot every step
    //trace :  'retain-on-failure'// 'on' for every  generates logs for debugging
  },

});