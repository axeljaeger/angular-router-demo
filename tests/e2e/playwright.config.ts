import { defineConfig, devices } from '@playwright/test';

const port = process.env['E2E_PORT'] ?? '4300';
const executablePath = process.env['PLAYWRIGHT_CHROMIUM_EXECUTABLE'];

export default defineConfig({
  testDir: '.',
  outputDir: '../../test-results',
  forbidOnly: !!process.env['CI'],
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: `http://127.0.0.1:${port}`,
    trace: 'retain-on-failure',
    launchOptions: executablePath ? { executablePath } : {},
  },
  // The production build, served with a fallback to index.html.
  webServer: {
    command: `pnpm run excerpts && pnpm exec ng serve --configuration production --host 127.0.0.1 --port ${port}`,
    cwd: '../..',
    url: `http://127.0.0.1:${port}`,
    timeout: 120_000,
  },
});
