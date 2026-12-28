import { defineConfig, devices } from '@playwright/test';

const hosted = process.env.LAPTOP_VERIFY_PAGES === "1";
const baseURL = hosted ? "https://ruthik5186.github.io/Laptop-Hardware-Explorer/"
  : "http://127.0.0.1:4173/Laptop-Hardware-Explorer/";
const executablePath = process.env.LAPTOP_CHROMIUM;

export default defineConfig({
  testDir: './tests/e2e',
  testMatch: hosted ? ['**/release.spec.ts', '**/pages-viewer.spec.ts'] : '**/*.spec.ts',
  use: { baseURL, launchOptions: executablePath ? { executablePath } : {} },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-width', use: { ...devices['Desktop Chrome'], viewport: { width: 360, height: 800 } } },
  ],
  webServer: hosted ? undefined : {
    command: 'vite preview --host 127.0.0.1 --port 4173 --strictPort --bypass-lock',
    url: baseURL,
  },
});
