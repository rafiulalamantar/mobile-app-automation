/**
 * ============================================================
 *  Fixtures — the "helpers handed to every test"
 * ============================================================
 *
 *  WHAT IS A FIXTURE?
 *  Think of a restaurant: before you sit down, the waiter has
 *  already set the table with a fork, knife and plate. You just
 *  use them.
 *
 *  Fixtures do the same for tests. When a test says
 *      async ({ homePage, cartPage }) => { ... }
 *  this file has ALREADY created homePage and cartPage for it,
 *  ready to use. The test doesn't need to set anything up.
 *
 *  BONUS: the `homePage` fixture also closes and re-opens the app
 *  first, so EVERY test starts from a clean, fresh app.
 */
const base = require('@mobilewright/test');
const {
  HomePage, ProductsPage, CartPage, CheckoutPage, ConfirmationPage,
} = require('../pages');

const test = base.test.extend({
  // Restart the app, then hand the Home page to the test
  homePage: async ({ screen, device }, use) => {
    const home = new HomePage(screen, device);
    await home.launchFresh();
    await use(home);
  },

  productsPage: async ({ screen, device }, use) => {
    await use(new ProductsPage(screen, device));
  },

  cartPage: async ({ screen, device }, use) => {
    await use(new CartPage(screen, device));
  },

  checkoutPage: async ({ screen, device }, use) => {
    await use(new CheckoutPage(screen, device));
  },

  confirmationPage: async ({ screen, device }, use) => {
    await use(new ConfirmationPage(screen, device));
  },
});

// Tests import `test` and `expect` from HERE (not from the library directly)
module.exports = { test, expect: base.expect };
