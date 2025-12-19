/**
 * Test configuration constants
 * Centralized settings for test execution
 */

export const TEST_CONFIG = {
  // Base URLs
  BASE_URL: 'https://app.titanos.tv/',
  APPS_URL: 'https://app.titanos.tv/apps',
  SEARCH_URL: 'https://app.titanos.tv/search',
  CHANNELS_URL: 'https://app.titanos.tv/channels',

  // Timeouts (in milliseconds)
  TIMEOUT: {
    PAGE_LOAD: 30000,
    ELEMENT_VISIBLE: 10000,
    ELEMENT_ATTACHED: 10000,
    ACTION: 30000,
    SHORT_WAIT: 500,
    LONG_WAIT: 2000
  },

  // Remote control settings
  REMOTE: {
    DEFAULT_LONG_PRESS_DURATION: 1200,
    KEY_PRESS_DELAY: 100
  },

  // Device & Resolution Profiles
  DEVICES: {
    // Desktop resolutions
    DESKTOP_4K: { name: 'Desktop 4K', width: 3840, height: 2160 },
    DESKTOP_FHD: { name: 'Desktop Full HD', width: 1920, height: 1080 },
    DESKTOP_HD: { name: 'Desktop HD', width: 1280, height: 720 },
    DESKTOP_WXGA: { name: 'Desktop WXGA', width: 1366, height: 768 },
    DESKTOP_XGA: { name: 'Desktop XGA', width: 1024, height: 768 },

    // Tablet resolutions
    IPAD_PRO: { name: 'iPad Pro', width: 1024, height: 1366 },
    IPAD_AIR: { name: 'iPad Air', width: 768, height: 1024 },
    ANDROID_TABLET: { name: 'Android Tablet', width: 1024, height: 768 },

    // Mobile resolutions
    IPHONE_14_PRO: { name: 'iPhone 14 Pro', width: 430, height: 932 },
    IPHONE_12: { name: 'iPhone 12', width: 390, height: 844 },
    ANDROID_PHONE: { name: 'Android Phone', width: 360, height: 800 },
    IPHONE_SE: { name: 'iPhone SE', width: 375, height: 667 }
  },

  // Browsers for multi-browser testing
  BROWSERS: {
    CHROMIUM: 'chromium',
    FIREFOX: 'firefox',
    WEBKIT: 'webkit'
  },

  // Default viewport for single resolution testing
  VIEWPORT: {
    WIDTH: 1280,
    HEIGHT: 720
  },

  // Search terms
  SEARCH_TERMS: {
    DEFAULT: 'movie',
    CATEGORY: 'action',
    CONTENT: 'drama'
  }
};

// Predefined resolution sets for test execution
export const RESOLUTION_SETS = {
  // Minimal: Just desktop HD (default)
  minimal: [
    TEST_CONFIG.DEVICES.DESKTOP_HD
  ],

  // Standard: Desktop resolutions only
  desktop: [
    TEST_CONFIG.DEVICES.DESKTOP_4K,
    TEST_CONFIG.DEVICES.DESKTOP_FHD,
    TEST_CONFIG.DEVICES.DESKTOP_HD,
    TEST_CONFIG.DEVICES.DESKTOP_WXGA
  ],

  // Full: All device types
  full: [
    // Desktop
    TEST_CONFIG.DEVICES.DESKTOP_4K,
    TEST_CONFIG.DEVICES.DESKTOP_FHD,
    TEST_CONFIG.DEVICES.DESKTOP_HD,
    TEST_CONFIG.DEVICES.DESKTOP_WXGA,
    TEST_CONFIG.DEVICES.DESKTOP_XGA,
    // Tablet
    TEST_CONFIG.DEVICES.IPAD_PRO,
    TEST_CONFIG.DEVICES.IPAD_AIR,
    TEST_CONFIG.DEVICES.ANDROID_TABLET,
    // Mobile
    TEST_CONFIG.DEVICES.IPHONE_14_PRO,
    TEST_CONFIG.DEVICES.IPHONE_12,
    TEST_CONFIG.DEVICES.ANDROID_PHONE,
    TEST_CONFIG.DEVICES.IPHONE_SE
  ],

  // Critical: Key resolutions only
  critical: [
    TEST_CONFIG.DEVICES.DESKTOP_FHD,
    TEST_CONFIG.DEVICES.DESKTOP_HD,
    TEST_CONFIG.DEVICES.IPAD_AIR,
    TEST_CONFIG.DEVICES.ANDROID_PHONE
  ]
};

export default TEST_CONFIG;
