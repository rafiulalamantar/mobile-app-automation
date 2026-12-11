/**
 * ============================================================
 *  TESTS: Profile form (the first screen)
 * ============================================================
 *  Tag @smoke = a quick, basic check that the app works at all.
 *  Run only these with:  npm run test:smoke
 */
const { test } = require('../fixtures/pages.fixture');
const { validUser } = require('../test-data/users');

test.describe('Profile form', () => {

  test('user can save profile @smoke', async ({ homePage }) => {
    // GIVEN the app is open on the Home screen
    await homePage.expectLoaded();

    // WHEN the user fills in the form and taps SUBMIT
    await homePage.completeProfile(validUser);

    // THEN they see "Welcome Rafiul" and a SHOP NOW button
    await homePage.expectProfileSaved(validUser.name);
  });

  test('Shop Now opens products with greeting @smoke', async ({ homePage, productsPage }) => {
    // GIVEN the user has saved their profile
    await homePage.completeProfile(validUser);

    // WHEN they tap SHOP NOW
    await homePage.goToShop();

    // THEN the Products screen greets them by name
    await productsPage.expectLoaded();
    await productsPage.expectGreeting(validUser.name);
  });
});
