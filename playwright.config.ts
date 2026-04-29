import { defineConfig } from '@playwright/test';
import { ENV } from './config/env';

export default defineConfig({
  testDir: './tests',

  timeout: 30000,

  use: {
    baseURL: ENV.BASE_URL,
    extraHTTPHeaders: {
      Accept: 'application/json'
    }
  },

  reporter: [['list'], ['html', { open: 'never' }]]
});