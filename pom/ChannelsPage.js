export default class ChannelsPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://app.titanos.tv/channels');
    await this.page.waitForLoadState('networkidle');
  }

  // Locators
  getMostWatchedChannelsTitle() {
    return this.page.locator('div:has-text("Most Watched Channels")').first();
  }

  getChannelsTitle() {
    return this.page.locator('div:has-text("Channels")').first();
  }

  getChannelsTile() {
    return this.page.locator('[role="button"], a, article').first();
  }

  // Helper methods
  async hasChannelsSection() {
    const hasMostWatched = (await this.getMostWatchedChannelsTitle().count()) > 0;
    const hasChannels = (await this.getChannelsTitle().count()) > 0;
    return hasMostWatched || hasChannels;
  }

  async hasChannelsContent() {
    return (await this.getChannelsTile().count()) > 0;
  }
}
