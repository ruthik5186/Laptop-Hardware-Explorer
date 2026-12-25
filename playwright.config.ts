import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4173/Laptop-Hardware-Explorer/';
const executablePath = process.env.LAPTOP_CHROMIUM;

export default defineConfig({
  testDir: './tests/e2e',
  use: { baseURL, launchOptions: executablePath ? { executablePath } : {} },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-width', use: { ...devices['Desktop Chrome'], viewport: { width: 360, height: 800 } } },
  ],
  webServer: {
    command: 'vite preview --host 127.0.0.1 --port 4173 --strictPort --bypass-lock',
    url: baseURL,
  },
});
