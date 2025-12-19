import { Controller } from '../utils/controller.js';

export default class HomePage {
  constructor(page) {
    this.page = page;
    this.controller = new Controller(page);
  }

  async goto() {
    await this.page.goto('https://app.titanos.tv/');
    await this.page.waitForLoadState('networkidle');
  }

  // ===== FAVOURITE APPS CONTAINER =====
  
  getFavouriteAppsContainer() {
    // Get the div with id="favourite-apps"
    return this.page.locator('div#favourite-apps');
  }

  getFavouritesSectionTitle() {
    // For compatibility with other tests - get the "My Favourites" section title
    return this.page.locator('div:has-text("My Favourites")').first();
  }

  async getFavouriteAppsItems() {
    // Get all items within favourite-apps div
    const container = this.getFavouriteAppsContainer();
    return await container.locator('> div[data-testid]').all();
  }

  async findFavouriteItemByTestId(testId) {
    // Find favourite item by its data-testid attribute
    return this.page.locator(`div#favourite-apps div[data-testid="${testId}"]`);
  }

  async navigateToWatchTV() {
    // Navigate to Watch TV element within favourite-apps
    const container = this.getFavouriteAppsContainer();
    await container.focus();
    
    // Find Watch TV element
    const watchTvElement = this.page.locator('div#favourite-apps div[data-testid="Watch TV"]');
    const count = await watchTvElement.count();
    
    if (count === 0) {
      throw new Error('Watch TV element not found in favourite-apps');
    }
    
    await watchTvElement.focus();
    await this.page.waitForTimeout(300);
    return watchTvElement;
  }

  async navigateRightInFavourites() {
    // Press right arrow to navigate to next element in favourite-apps
    await this.pressRight();
    await this.page.waitForTimeout(300);
  }

  async navigateLeftInFavourites() {
    // Press left arrow to navigate to previous element in favourite-apps
    await this.pressLeft();
    await this.page.waitForTimeout(300);
  }

  async getCurrentFocusedElement() {
    // Get currently focused element and find nearest element with data-testid
    return this.page.evaluate(() => {
      const focused = document.activeElement;
      
      // Try to get testId from focused element
      let element = focused;
      let testId = element?.getAttribute('data-testid');
      
      // If no testId on focused element, check parent elements
      let attempts = 0;
      while (!testId && element?.parentElement && attempts < 5) {
        element = element.parentElement;
        testId = element?.getAttribute('data-testid');
        attempts++;
      }
      
      return {
        tag: focused?.tagName,
        classes: focused?.className,
        testId: testId,
        focusedHtml: focused?.outerHTML.substring(0, 200)
      };
    });
  }

  async getDeleteMenuAndSelect() {
    // Get delete menu after long press and select it with OK
    // Log what menu elements exist first
    const menuElements = await this.page.locator('[role="menu"] button, [role="dialog"] button, button:has-text("Delete")').all();
    console.log(`  Menu elements found: ${menuElements.length}`);
    
    if (menuElements.length > 0) {
      for (let i = 0; i < menuElements.length; i++) {
        const text = await menuElements[i].textContent({ timeout: 500 }).catch(() => 'unknown');
        console.log(`    Button ${i}: "${text}"`);
      }
    }

    const deleteOption = this.page.locator('[role="menu"] button, [role="dialog"] button, button:has-text("Delete")').first();
    const count = await deleteOption.count();
    
    if (count > 0) {
      await deleteOption.focus();
      await this.page.waitForTimeout(300);
      await this.pressOk();
      await this.page.waitForTimeout(1500); // Longer wait for delete operation
      return true;
    }
    return false;
  }

  async itemExistsInFavourites(testId) {
    // Check if item with given testId still exists in favourite-apps
    const item = this.page.locator(`div#favourite-apps div[data-testid="${testId}"]`);
    return (await item.count()) > 0;
  }

  async getItemsInFavourites() {
    // Get all data-testid values of items in favourite-apps
    return await this.page.evaluate(() => {
      const container = document.querySelector('div#favourite-apps');
      if (!container) return [];
      
      const items = Array.from(container.querySelectorAll('div[data-testid]'));
      return items.map(item => ({
        testId: item.getAttribute('data-testid'),
        html: item.textContent?.substring(0, 50)
      }));
    });
  }

  // ===== DELETE OPTION DETECTION =====

  getDeleteOption() {
    return this.page.locator('text=/delete|remove|unfavourite/i').first();
  }

  getContextMenu() {
    return this.page.locator('[role="menu"], [role="dialog"], [role="listbox"]');
  }

  async hasContextMenuOrDeleteOption() {
    const hasMenu = await this.getContextMenu().count() > 0;
    const hasDelete = await this.getDeleteOption().count() > 0;
    return hasMenu || hasDelete;
  }

  // ===== REMOTE CONTROL METHODS =====

  async focusRoot() {
    await this.page.focus('body');
  }

  async pressRight() { await this.controller.right(); }
  async pressLeft() { await this.controller.left(); }
  async pressUp() { await this.controller.up(); }
  async pressDown() { await this.controller.down(); }
  async pressOk() { await this.controller.ok(); }
  async pressBack() { await this.controller.back(); }
  async pressLongOk(duration = 1200) { await this.controller.longOk(duration); }
}
