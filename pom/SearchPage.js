import { Controller } from '../utils/controller.js';

export default class SearchPage {
  constructor(page) {
    this.page = page;
    this.controller = new Controller(page);
  }

  async goto() {
    await this.page.goto('https://app.titanos.tv/search');
    await this.page.waitForLoadState('networkidle');
  }

  // Locators
  getSearchInput() {
    return this.page.locator('input[type="search"], input[placeholder*="search" i]').first();
  }

  getFirstSearchResult() {
    return this.page.locator('a, button, [role="button"]').filter({ has: this.page.locator('img') }).first();
  }

  getNoResultsMessage() {
    return this.page.locator('text="No results found"').first();
  }

  getPageContent() {
    return this.page.locator('h1, h2, h3, article, [role="button"]').first();
  }

  // Helper methods
  async hasNoResults() {
    return (await this.getNoResultsMessage().count()) > 0;
  }

  async hasContent() {
    return (await this.getPageContent().count()) > 0;
  }

  async searchAndOpen(query = 'movie') {
    const input = this.getSearchInput();
    if (await input.count() > 0) {
      await input.fill(query);
      await this.page.waitForLoadState('networkidle');
    }

    const result = this.getFirstSearchResult();
    if (await result.count() > 0) {
      await result.click({ force: true });
      await this.page.waitForLoadState('networkidle');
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
