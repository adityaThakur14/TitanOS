import { defineConfig, devices } from '@playwright/test';
import TEST_CONFIG from './config/test-config.js';

/**
 * Simple single-resolution configuration for debugging
 * Using Desktop HD: 1280x720
 */
const generateProjects = () => {
  const projects = [];
  const browserConfig = devices['Desktop Chrome'];

  projects.push({
    name: 'Chrome - Desktop HD',
    use: {
      ...browserConfig,
      viewport: { width: 1280, height: 720 },
      headless: false,
      actionTimeout: TEST_CONFIG.TIMEOUT.ACTION,
      ignoreHTTPSErrors: true
    }
  });

  return projects;
};

export default defineConfig({
  testDir: 'tests',
  timeout: TEST_CONFIG.TIMEOUT.ACTION,
  expect: { timeout: TEST_CONFIG.TIMEOUT.ELEMENT_VISIBLE },
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['list'],
    ['allure-playwright']
  ],
  use: {
    baseURL: TEST_CONFIG.BASE_URL,
    ignoreHTTPSErrors: true,
    actionTimeout: TEST_CONFIG.TIMEOUT.ACTION
  },
  projects: generateProjects()
});
