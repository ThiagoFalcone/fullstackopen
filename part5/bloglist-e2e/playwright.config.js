// @ts-check
import { defineConfig, devices } from '@playwright/test'

// Antes de rodar: backend em modo de teste (npm run start:test em part4/bloglist-backend)
// e frontend (npm run dev em part5/bloglist-frontend).
export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry'
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } }
  ]
})
