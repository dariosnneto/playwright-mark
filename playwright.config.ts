// Import the defineConfig function to create a typed Playwright configuration and devices object for browser presets
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv'; // Would import the dotenv library for loading environment variables from .env files
// import path from 'path'; // Would import the path module for handling file paths
// dotenv.config({ path: path.resolve(__dirname, '.env') }); // Would load environment variables from a .env file in the project root

/**
 * See https://playwright.dev/docs/test-configuration.
 */
// Export the default Playwright configuration object using defineConfig for type safety
export default defineConfig({
  // Specify the directory where test files are located (relative to this config file)
  testDir: './tests',
  /* Run tests in files in parallel */
  // Enable parallel execution of tests within the same file for faster test runs
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  // Prevent accidental commits of test.only() by failing on CI environments (double negation converts to boolean)
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  // Retry failed tests 2 times on CI, but don't retry locally (0 retries) for faster feedback during development
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  // Use 1 worker for serial execution to avoid race conditions with shared test data
  workers: 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  // Use HTML reporter to generate an interactive HTML report of test results
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  // Define shared configuration options that apply to all test projects
  use: {
    /*Maximum time each action such as `click()` can take. Defaults to 0(no limit)*/
    // Set action timeout to 0 (no timeout limit) for actions like click, fill, etc.
    actionTimeout: 0,
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000', // Would set a base URL so page.goto('/path') resolves relative to this URL

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    // Capture execution traces only when retrying a failed test for debugging purposes
    trace: 'on-first-retry',
    // Run tests in headless mode (without visible browser window) for faster execution
    headless: true,
    //URL of aplication
    baseURL: process.env.BASE_URL,
    screenshot:'off'
  },

  /* Configure projects for major browsers */
  // Define test projects - each project can run tests with different browser configurations
  projects: [
    {
      // Project name identifier used in reports and CLI commands
      name: 'chromium',
      // Spread Desktop Chrome device configuration (viewport, user agent, etc.) into this project's settings
      use: { ...devices['Desktop Chrome'] },
    },

   // Commented out Firefox project configuration
    {
       name: 'firefox', // Project name for Firefox browser tests
       use: { ...devices['Desktop Firefox'] }, // Use Desktop Firefox device preset
     },

     //Commented out WebKit (Safari) project configuration
     {
       name: 'webkit', // Project name for WebKit/Safari browser tests
       use: { ...devices['Desktop Safari'] }, // Use Desktop Safari device preset
     },

    /* Test against mobile viewports. */
    // Commented out mobile Chrome emulation
     {
       name: 'Mobile Chrome', // Project name for mobile Chrome emulation
      use: { ...devices['Pixel 5'] }, // Use Pixel 5 device preset (viewport, touch, user agent)
     },
    // Commented out mobile Safari emulation
     {
       name: 'Mobile Safari', // Project name for mobile Safari emulation
       use: { ...devices['iPhone 12'] }, // Use iPhone 12 device preset
     },

    /* Test against branded browsers. */
    // Commented out Microsoft Edge configuration
    // {
    //   name: 'Microsoft Edge', // Project name for Edge browser tests
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' }, // Use Edge device preset with msedge channel (installed Edge browser)
    // },
    // Commented out Google Chrome configuration
    // {
    //   name: 'Google Chrome', // Project name for Chrome browser tests
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' }, // Use Chrome device preset with chrome channel (installed Chrome browser)
    // },
  ],

  /* Run your local dev server before starting the tests */
  // Commented out web server configuration that would start the app before tests
  // webServer: {
  //   command: 'npm run start', // Command to start the development server
  //   url: 'http://localhost:3000', // URL to wait for before running tests
  //   reuseExistingServer: !process.env.CI, // Reuse existing server locally, start fresh on CI
  // },
});
