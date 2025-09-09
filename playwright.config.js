// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
//export default defineConfig({ -- we can use this for configuration or code below.
const config =({ 
/* for specifing a test file not all tests add "/filename"
  */
  testDir: './tests',
  //timeout is set by default 30s but to override it needs below timeouts.
  timeout: 60_000,

  expect: {
    timeout: 40*1000,
  },

  reporter: 'html',

  use: {
    browserName: 'chromium',
    headless: true,
    screenshot: 'on',
    video: 'on',
    trace: 'retain-on-failure',
    
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    // trace: 'on-first-retry',
  },

});
module.exports = config
