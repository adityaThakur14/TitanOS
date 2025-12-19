/**
 * Test data fixtures for Titanos TV tests
 */

export const FAVORITE_APPS = {
  WATCH_TV: 'Watch TV',
  NETFLIX: 'Netflix',
  PRIME_VIDEO: 'Prime Video'
};

export const TEST_CATEGORIES = {
  ACTION: 'Action',
  DRAMA: 'Drama',
  COMEDY: 'Comedy',
  DOCUMENTARY: 'Documentary'
};

export const CHANNELS = {
  BBC: 'BBC',
  SKY: 'Sky',
  ITUNES: 'iTunes'
};

export const TEST_DATA = {
  favoriteApps: FAVORITE_APPS,
  categories: TEST_CATEGORIES,
  channels: CHANNELS,
  searchQueries: ['movie', 'action', 'drama', 'comedy'],
  validAppNames: Object.values(FAVORITE_APPS),
  validCategories: Object.values(TEST_CATEGORIES)
};

export default TEST_DATA;
