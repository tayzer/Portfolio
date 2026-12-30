import { defineConfig } from '@playwright/test';

const localUrl = 'http://127.0.0.1:18878';
const remoteUrl = process.env.SITE_URL;

export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  use: { baseURL: remoteUrl || localUrl },
  webServer: remoteUrl ? undefined : {
    command: `"${process.execPath}" node_modules/wrangler/bin/wrangler.js dev --ip 127.0.0.1 --port ${new URL(localUrl).port}`,
    url: localUrl,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 1000 } } },
    { name: 'tablet', use: { viewport: { width: 820, height: 1180 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
});
