/**
 * Common test helper functions used across multiple test cases
 */

/**
 * Navigate through a list using arrow keys
 * @param {Object} page - Playwright page object
 * @param {Function} pressKey - Function to press key (e.g., pageObject.pressRight)
 * @param {number} steps - Number of steps to navigate
 */
export async function navigateSteps(page, pressKey, steps) {
  for (let i = 0; i < steps; i++) {
    await pressKey();
    await page.waitForTimeout(300);
  }
}

/**
 * Get focused element information
 * @param {Object} page - Playwright page object
 * @param {Object} options - Options for extraction
 * @returns {Object} Focused element info
 */
export async function getFocusedElementInfo(page, options = {}) {
  const { 
    depth = 10, 
    selectors = ['data-testid', 'id', 'text'],
    textLength = 100 
  } = options;

  return await page.evaluate((opts) => {
    const focused = document.activeElement;
    let element = focused;
    const info = {};

    for (let i = 0; i < opts.depth; i++) {
      if (!element) break;

      // Capture data-testid
      if (opts.selectors.includes('data-testid')) {
        info.testId = info.testId || element.getAttribute('data-testid') || '';
      }

      // Capture id
      if (opts.selectors.includes('id')) {
        info.id = info.id || element.getAttribute('id') || '';
      }

      // Capture text
      if (opts.selectors.includes('text') && !info.text) {
        const text = element.textContent?.trim();
        if (text && text.length > 5) {
          info.text = text.substring(0, opts.textLength);
        }
      }

      // Stop if we have useful info
      if (info.testId || info.id || info.text) {
        info.className = element.className;
        info.tagName = element.tagName;
        break;
      }

      element = element.parentElement;
    }

    return info;
  }, { depth: options.depth, selectors: options.selectors, textLength: options.textLength });
}

/**
 * Long-press and check for context menu
 * @param {Object} pageObject - Page object with control methods
 * @param {Object} page - Playwright page object
 * @returns {boolean} Whether context menu appeared
 */
export async function longPressAndCheckMenu(pageObject, page) {
  console.log('  Performing long-press...');
  await pageObject.pressLongOk(1200);
  await page.waitForTimeout(500);
  
  // Check for context menu or delete option
  const hasMenu = (await page.locator('[data-testid="item-remove"]').count() > 0) ||
                  (await page.locator('[role="menu"]').count() > 0);
  console.log(`  Context menu appeared: ${hasMenu}`);
  
  return hasMenu;
}

/**
 * Wait for page reload with timeout
 * @param {Object} page - Playwright page object
 * @param {number} timeout - Timeout in milliseconds
 * @param {Object} condition - Condition to check (optional)
 */
export async function waitForPageReload(page, timeout = 10000, condition = null) {
  const startTime = Date.now();
  
  while ((Date.now() - startTime) < timeout) {
    try {
      if (condition) {
        if (await condition(page)) {
          return true;
        }
      } else {
        // Default: just wait for network idle
        await page.waitForLoadState('networkidle');
        return true;
      }
    } catch (e) {
      await page.waitForTimeout(500);
    }
  }
  
  return false;
}

/**
 * Navigate and select delete option from context menu
 * @param {Object} pageObject - Page object with control methods
 * @param {Object} page - Playwright page object
 */
export async function selectDeleteOption(pageObject, page) {
  console.log('  Selecting delete option...');
  await pageObject.pressDown();
  await page.waitForTimeout(200);
  await pageObject.pressOk();
  await page.waitForTimeout(1500);
}

/**
 * Get category name from focused element
 * @param {Object} page - Playwright page object
 * @returns {string} Category name
 */
export async function getCategoryName(page) {
  return await page.evaluate(() => {
    const focused = document.activeElement;
    
    // Look for <p> with class="typography-main-regular"
    let element = focused;
    for (let i = 0; i < 10; i++) {
      const titleElement = element?.querySelector('p.typography-main-regular') || 
                          element?.querySelector('p');
      
      if (titleElement) {
        const text = titleElement.textContent?.trim();
        if (text) {
          return text;
        }
      }
      
      element = element?.parentElement;
    }
    
    // Fallback to focused element text
    const text = focused?.textContent?.trim();
    return text ? text.substring(0, 50) : '';
  });
}

/**
 * Verify item exists in list
 * @param {Object} pageObject - Page object with methods
 * @param {string} itemId - Item identifier
 * @returns {boolean} Whether item exists
 */
export async function verifyItemExists(pageObject, itemId) {
  if (pageObject.itemExistsInFavourites) {
    return await pageObject.itemExistsInFavourites(itemId);
  }
  // Add other verification methods as needed
  return false;
}

/**
 * Log step with formatting
 * @param {number} stepNumber - Step number
 * @param {string} title - Step title
 */
export function logStep(stepNumber, title) {
  console.log(`Step ${stepNumber}: ${title}...`);
}

/**
 * Log sub-step with formatting
 * @param {string} message - Message to log
 */
export function logSubStep(message) {
  console.log(`  ${message}`);
}

/**
 * Log assertion result
 * @param {number} assertionNumber - Assertion number
 * @param {string} message - Assertion message
 */
export function logAssertion(assertionNumber, message) {
  console.log(`✓ ASSERTION ${assertionNumber} PASSED: ${message}\n`);
}

/**
 * Log test completion
 * @param {string} testName - Test name
 */
export function logTestComplete(testName) {
  console.log(`✓ ${testName} PASSED\n`);
}
