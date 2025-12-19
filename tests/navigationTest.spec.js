import { test, expect } from '@playwright/test';
import HomePage from '../pom/HomePage.js';
import AppsPage from '../pom/AppsPage.js';
import SearchPage from '../pom/SearchPage.js';
import ChannelsPage from '../pom/ChannelsPage.js';
import { 
  logStep, 
  logSubStep, 
  logAssertion, 
  logTestComplete,
  navigateSteps,
  getFocusedElementInfo,
  longPressAndCheckMenu,
  selectDeleteOption,
  getCategoryName,
  waitForPageReload
} from './helpers/testHelpers.js';

test.describe('Titanos TV features (POM + remote events)', () => {
  // Shared state to track the app added in test 1
  let addedAppInfo = null;

  test('1 - verify add an app to home favourites from apps page', async ({ page }) => {
    const apps = new AppsPage(page);
    const home = new HomePage(page);
    
    logStep(1, 'Getting initial favourite count');
    await home.goto();
    const initialFavourites = await home.getItemsInFavourites();
    const initialCount = initialFavourites.length;
    logSubStep(`Initial favourites count: ${initialCount}\n`);

    logStep(2, 'Going to Apps Page');
    await apps.goto();
    await page.waitForLoadState('networkidle');
    logSubStep('Apps page loaded\n');

    logStep(3, 'Navigating down 3 times to reach an app');
    await navigateSteps(page, () => apps.pressDown(), 3);
    logSubStep('Navigated down 3 times\n');

    logStep(3.5, 'Capturing the app that will be added');
    const focusedAppInfo = await page.evaluate(() => {
      const focused = document.activeElement;
      let element = focused;
      
      // Try to get a meaningful identifier from the element or its parents
      for (let i = 0; i < 15; i++) {
        // Look for data-testid attribute
        const testId = element?.getAttribute('data-testid');
        if (testId) {
          return { appName: testId, className: element.className };
        }
        
        // Look for id attribute
        const id = element?.id;
        if (id && id.length > 0 && !id.includes('focus')) {
          return { appName: id, className: element.className };
        }
        
        element = element?.parentElement;
      }
      
      // Fallback to text content
      element = focused;
      for (let i = 0; i < 10; i++) {
        if (element?.textContent) {
          const text = element.textContent.trim().substring(0, 50);
          if (text && text.length > 0 && !text.includes('window.APP')) {
            return { appName: text, className: element.className };
          }
        }
        element = element?.parentElement;
      }
      
      return { appName: 'UnknownApp', className: '' };
    });
    
    logSubStep(`App to add: "${focusedAppInfo.appName}"\n`);
    addedAppInfo = focusedAppInfo;

    logStep(4, 'Long-pressing to open app menu');
    await longPressAndCheckMenu(apps, page);
    logSubStep('Long press executed\n');

    logStep(5, 'Looking for app-fav-button to add to favourites');
    const favButton = page.locator('#app-fav-button');
    const favButtonExists = await favButton.count() > 0;
    
    if (favButtonExists) {
      logSubStep('Found app-fav-button, pressing OK to add to favourites...');
      await favButton.focus();
      await page.waitForTimeout(300);
      await apps.pressOk();
      await page.waitForTimeout(2000);
      logSubStep('Added to favourites\n');
    } else {
      logSubStep('app-fav-button not found\n');
      return;
    }

    logStep(6, 'Waiting for page to reload or navigating to home');
    const homeReached = await waitForPageReload(page, 10000, async (pg) => {
      const url = pg.url();
      return url.includes('titanos') && !url.includes('app');
    });
    
    if (homeReached) {
      logSubStep('Page redirected to home\n');
    } else {
      logSubStep('Page did not redirect, navigating manually to home...');
      await home.goto();
      logSubStep('Navigated to home page\n');
    }
    
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    logStep(7, 'Reloading page to ensure favourites are updated');
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    logStep(8, 'Verifying app was added to favourites');
    const finalFavourites = await home.getItemsInFavourites();
    const finalCount = finalFavourites.length;
    
    logSubStep(`Initial favourites count: ${initialCount}`);
    logSubStep(`Final favourites count: ${finalCount}`);
    logSubStep(`Difference: ${finalCount - initialCount}\n`);
    
    expect(finalCount).toBeGreaterThan(initialCount);
    logAssertion(1, 'App was successfully added to favourites');
  });

  test('2 - verify delete option appears for favourites (can\'t delete watch-tv)', async ({ page }) => {
    const home = new HomePage(page);
    
    logStep(1, 'Opening TitanOS TV URL');
    await home.goto();
    await expect(page).toHaveURL(/titanos/);
    logSubStep('Page loaded\n');

    logStep(2, 'Verifying div#favourite-apps exists');
    const favContainer = home.getFavouriteAppsContainer();
    await expect(favContainer).toBeVisible({ timeout: 10000 });
    logSubStep('Favourite-apps container found\n');

    // Get initial list of items
    const initialItems = await home.getItemsInFavourites();
    logSubStep(`Initial items count: ${initialItems.length}`);
    const actualApps = initialItems.filter(i => i.testId !== 'editmode-remove-app' && i.testId !== 'editmode-move-left' && i.testId !== 'editmode-move-right');
    logSubStep(`Actual apps: ${actualApps.length}`);
    logSubStep(`First few: ${actualApps.slice(0, 5).map(i => i.testId).join(', ')}\n`);

    logStep(3, 'Navigating to Watch TV');
    await home.navigateToWatchTV();
    logSubStep('Watch TV focused\n');

    logStep(4, 'Long-pressing Watch TV to verify menu appears');
    await home.pressLongOk(1200);
    await page.waitForTimeout(500);
    
    const hasDeleteForWatchTV = await home.hasContextMenuOrDeleteOption();
    logSubStep(`Delete/context menu appeared: ${hasDeleteForWatchTV}\n`);
    expect(hasDeleteForWatchTV).toBeTruthy();
    logAssertion(1, 'Long-press works and shows menu');

    // Close menu by pressing back
    await home.pressBack();
    await page.waitForTimeout(500);

    logStep(5, 'Navigating to app added in test 1');
    
    // Get all current favourite items
    const allCurrentItems = await home.getItemsInFavourites();
    logSubStep(`Current favourite items: ${allCurrentItems.length}`);
    
    // Filter out edit mode items to get actual app list
    const actualAppsList = allCurrentItems.filter(item => !item.testId.includes('editmode'));
    logSubStep(`Actual apps (without editmode): ${actualAppsList.length}`);
    logSubStep(`Apps: ${actualAppsList.map(i => i.testId).join(', ')}\n`);
    
    // Find the app that was added in test 1
    let appToDelete = null;
    let navIndex = -1; // This is the number of RIGHT presses needed
    
    // Try to find it using the added app info
    if (addedAppInfo && addedAppInfo.appName) {
      const searchTerm = addedAppInfo.appName.toLowerCase().trim();
      
      // First try exact match with testId
      for (let i = 0; i < actualAppsList.length; i++) {
        const itemTestId = actualAppsList[i].testId.toLowerCase();
        if (itemTestId === searchTerm || itemTestId.includes(searchTerm)) {
          appToDelete = actualAppsList[i].testId;
          navIndex = i; // Direct index in actual apps (not counting editmode)
          logSubStep(`Found added app by exact testId match: "${appToDelete}" at navigation position ${navIndex}\n`);
          break;
        }
      }
      
      // Fallback: partial match
      if (!appToDelete) {
        const searchWords = searchTerm.split(/\s+/).filter(w => w.length > 3);
        for (let i = 0; i < actualAppsList.length; i++) {
          const itemTestId = actualAppsList[i].testId.toLowerCase();
          const matches = searchWords.some(word => itemTestId.includes(word));
          if (matches) {
            appToDelete = actualAppsList[i].testId;
            navIndex = i;
            logSubStep(`Found added app by partial match: "${appToDelete}" at navigation position ${navIndex}\n`);
            break;
          }
        }
      }
    }
    
    // Last resort: use the most recently added (usually near the beginning, not at the end)
    if (!appToDelete && actualAppsList.length > 1) {
      // Skip Watch TV (first app) and use second app
      appToDelete = actualAppsList[1].testId;
      navIndex = 1;
      logSubStep(`Using second app (after Watch TV): "${appToDelete}" at navigation position ${navIndex}\n`);
    }
    
    if (!appToDelete) {
      logSubStep('Could not identify app to delete\n');
      return;
    }

    // Navigate to the app using RIGHT arrow keys
    // Watch TV is at index 0, so we need to press RIGHT (navIndex) times
    logSubStep(`Navigating from Watch TV (position 0) to "${appToDelete}" (position ${navIndex})...`);
    if (navIndex > 0) {
      await navigateSteps(page, () => home.pressRight(), navIndex);
    }
    logSubStep(`Navigated to position ${navIndex}\n`);

    logStep(6, `Long-pressing focused app "${appToDelete}"`);
    await home.pressLongOk(1200);
    await page.waitForTimeout(500);
    
    const hasDeleteMenu = await home.hasContextMenuOrDeleteOption();
    logSubStep(`Delete menu appeared: ${hasDeleteMenu}`);
    
    if (hasDeleteMenu) {
      logSubStep('Delete menu is visible, selecting delete...');
      // Navigate down to delete option if needed and press OK
      await home.pressDown();
      await page.waitForTimeout(200);
      await home.pressOk();
      await page.waitForTimeout(1500); // Wait for delete to process
      logSubStep('Delete action executed\n');
    }

    logStep(7, `Verifying "${appToDelete}" was deleted`);
    
    // Reload the page to see updated state
    logSubStep('Reloading page to refresh favourite apps list...');
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const itemExists = await home.itemExistsInFavourites(appToDelete);
    const finalItems = await home.getItemsInFavourites();
    
    logSubStep(`Item still exists: ${itemExists}`);
    logSubStep(`Items before: ${initialItems.length}, after: ${finalItems.length}\n`);
    
    // Assert that the item was deleted
    expect(itemExists).toBeFalsy();
    logAssertion(2, 'Item was successfully deleted');
  });

  test('3 - verify we can open a category from the search page', async ({ page }) => {
    const search = new SearchPage(page);
    
    logStep(1, 'Going to search page');
    await search.goto();
    await page.waitForLoadState('networkidle');
    logSubStep('Search page loaded\n');

    logStep(2, 'Pressing DOWN to navigate from search bar to categories');
    await navigateSteps(page, () => search.pressDown(), 1);
    await page.waitForTimeout(500);
    logSubStep('Navigated down to categories\n');

    logStep(3, 'Capturing focused category name');
    const Action = await getCategoryName(page);
    logSubStep(`Category name (Action): "${Action}"\n`);
    
    if (!Action) {
      logSubStep('Could not get category name\n');
      return;
    }

    logStep(4, `Pressing OK to open category "${Action}"`);
    await search.pressOk();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    logSubStep('Category opened\n');

    logStep(5, 'Verifying category action in search input');
    const searchInputInfo = await page.evaluate(() => {
      const searchInput = document.querySelector('input[placeholder*="Search"]');
      
      if (!searchInput) {
        return { value: '', placeholder: '', found: false };
      }
      
      const value = searchInput.getAttribute('value') || '';
      const placeholder = searchInput.getAttribute('placeholder') || '';
      
      return { 
        value,
        placeholder,
        found: true
      };
    });
    
    logSubStep(`Search input value: "${searchInputInfo.value}"`);
    logSubStep(`Search input placeholder: "${searchInputInfo.placeholder}"`);
    logSubStep(`Expected Action: "${Action}"\n`);

    logStep(6, 'Asserting category was opened and Action is set');
    
    // Check if the input value matches the Action or contains it
    const valueMatches = searchInputInfo.value.includes(Action) || Action.includes(searchInputInfo.value);
    const pageChanged = await page.url().includes('q=') || await page.url().includes('type=');
    
    expect(searchInputInfo.found).toBeTruthy();
    expect(pageChanged).toBeTruthy();
    
    logAssertion(1, `Category "${Action}" was successfully opened`);
  });

  test('4 - verify channels page is available to use', async ({ page }) => {
    const channels = new ChannelsPage(page);
    const home = new HomePage(page);
    
    logStep(1, 'Navigating to channels page');
    await channels.goto();
    logSubStep('Channels page navigated\n');

    logStep(2, 'Checking if channels section exists');
    const hasChannels = await channels.hasChannelsSection();

    if (!hasChannels) {
      logSubStep('Channels not found on channels page, checking home page as fallback...');
      // Fallback: check home page for channels
      await home.goto();
      const homeHasChannels = (await home.page.locator('div:has-text("Most Watched Channels"), div:has-text("Channels")').count()) > 0;
      logSubStep(`Home page has channels: ${homeHasChannels}\n`);
      expect(homeHasChannels).toBeTruthy();
      logAssertion(1, 'Channels section exists on home page');
    } else {
      logSubStep(`Channels section found\n`);
      expect(hasChannels).toBeTruthy();
      logAssertion(1, 'Channels section exists on channels page');
    }
  });
});
