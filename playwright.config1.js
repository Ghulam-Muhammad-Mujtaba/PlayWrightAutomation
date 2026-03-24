// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  retries: 1, // To retry the failed test once, we can also use 2 or 3 to retry multiple times
  workers: 2, // To limit the number of parallel workers
  timeout: 40 * 1000, // 40 seconds Timeout for each test
  expect: {
    timeout: 10 * 1000, // Timeout for each assertion
  },
  reporter: 'html',

  // projects is in array format, we can have multiple projects to run the same test in different browsers and different configurations
  projects: [
    {
      // Array [0]
      name: 'chromium', // Name of the project
      use: {
        browserName: 'chromium',
        headless: true, // avoid using --headed in cmd
        screenshot: 'off', // screen shot every step
        ignoreHTTPSErrors: true, // To ignore the SSL certificate errors
        permissions: ['geolocation'], // To give permissions to the browser, we can also use it for notifications, camera, microphone etc

        //viewport : { width: 720, height: 720 }, // To set the screen size for browser, Use for responsive testing.

        ...devices['Pixel 7'], // To mimic the mobile device
        //trace :  'retain-on-failure'// 'on' for every  generates logs for debugging
        //video: 'retain-on-failure', // To record video only on failure, we can also use 'on', 'off' and 'on-first-retry' to record video on first retry of the test
      }
    },
    {
      // Array [1]
      name: 'firefox', // Name of the project
      use: {
        browserName: 'firefox',
        headless: true, // avoid using --headed in cmd
        screenshot: 'off', // screen shot every step
        //trace :  'retain-on-failure'// 'on' for every  generates logs for debugging

      }
    }
  ],


});