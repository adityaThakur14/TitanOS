/**
 * Test helper utilities
 * Reusable functions for common test operations
 */

import { expect } from '@playwright/test';
import TEST_CONFIG from '../../config/test-config.js';

/**
 * Wait for page to be ready
 * @param {Page} page - Playwright page object
 */
export async function waitForPageReady(page) {
  await page.waitForLoadState('networkidle');
}

/**
 * Check if element is visible with default timeout
 * @param {Locator} locator - Element locator
 * @returns {Promise<boolean>}
 */
export async function isVisible(locator) {
  try {
    await expect(locator).toBeVisible({ timeout: TEST_CONFIG.TIMEOUT.ELEMENT_VISIBLE });
    return true;
  } catch {
    return false;
  }
}

/**
 * Check if element exists in DOM
 * @param {Locator} locator - Element locator
 * @returns {Promise<boolean>}
 */
export async function exists(locator) {
  return (await locator.count()) > 0;
}

/**
 * Navigate with keyboard sequence
 * @param {Controller} controller - Remote controller instance
 * @param {Array<string>} directions - Array of direction keys
 */
export async function navigateWithArrows(controller, directions) {
  for (const direction of directions) {
    switch (direction.toLowerCase()) {
      case 'up':
        await controller.up();
        break;
      case 'down':
        await controller.down();
        break;
      case 'left':
        await controller.left();
        break;
      case 'right':
        await controller.right();
        break;
      default:
        throw new Error(`Unknown direction: ${direction}`);
    }
  }
}

/**
 * Take screenshot for debugging
 * @param {Page} page - Playwright page object
 * @param {string} name - Screenshot name
 */
export async function takeScreenshot(page, name) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `test-results/debug-${name}-${timestamp}.png`;
  await page.screenshot({ path: filename, fullPage: true });
  console.log(`Screenshot saved: ${filename}`);
}

export default {
  waitForPageReady,
  isVisible,
  exists,
  navigateWithArrows,
  takeScreenshot
};
