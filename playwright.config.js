// @ts-check
import { defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config =({
  testDir: './tests',
  timeout: 40 *1000,
  expect:{
    timeout: 5000  },
   
reporter: [
  ['list'],
  ['html']
],
    use:{
      browserName:'chromium',
       headless: false,
       trace: 'on',
       video: 'on',
       screenshot: 'on'
    }

   
 
});
module.exports= config;
