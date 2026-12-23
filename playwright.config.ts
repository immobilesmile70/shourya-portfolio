import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './tests',
  workers: 2,
  timeout: 45000,
  use: {
    baseURL: process.env.BASE_URL || 'http://127.0.0.1:4318',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: 'npm run preview -- --host 127.0.0.1 --port 4318',
        url: 'http://127.0.0.1:4318',
        reuseExistingServer: false,
      },
})
