import { Controller } from '../utils/controller.js';

export default class AppsPage {
  constructor(page) {
    this.page = page;
    this.controller = new Controller(page);
  }

  async goto() {
    await this.page.goto('https://app.titanos.tv/apps');
    await this.page.waitForLoadState('networkidle');
  }

  async firstAppTile() {
    // Apps page has app cards, try to find any app tile
    const tile = this.page.locator('[role="button"], a[href*="app"], article img').first();
    return tile;
  }

  async openFirstApp() {
    const tile = await this.firstAppTile();
    if (await tile.count() > 0) {
      await tile.click({ force: true });
      await this.page.waitForLoadState('networkidle');
    }
  }

  async addToFavouritesIfAvailable() {
    // attempt to find 'Add to favourites' or similar button
    const addBtn = this.page.locator('text=/add.*favourite/i').first();
    if (await addBtn.count() > 0) {
      await addBtn.click();
      return true;
    }
    const addHome = this.page.locator('text=/add.*home/i').first();
    if (await addHome.count() > 0) {
      await addHome.click();
      return true;
    }
    return false;
  }

  // ===== REMOTE CONTROL METHODS =====

  async pressRight() { await this.controller.right(); }
  async pressLeft() { await this.controller.left(); }
  async pressUp() { await this.controller.up(); }
  async pressDown() { await this.controller.down(); }
  async pressOk() { await this.controller.ok(); }
  async pressBack() { await this.controller.back(); }
  async pressLongOk(duration = 1200) { await this.controller.longOk(duration); }
}
