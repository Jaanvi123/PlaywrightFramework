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
   
<<<<<<< HEAD
reporter: [
  ['list'],
  ['html']
],
=======
reporter: 'html',
>>>>>>> a172d74aa749da7f23d067617fd7d50fcda5c529
    use:{
      browserName:'chromium',
       headless: false,
       trace: 'on',
       video: 'on',
       screenshot: 'on'
    }

   
 
});
module.exports= config;
