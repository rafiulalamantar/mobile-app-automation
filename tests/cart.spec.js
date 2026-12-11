/**
 * ============================================================
 *  TESTS: Shopping cart
 * ============================================================
 */
const { test } = require('../fixtures/pages.fixture');
const { validUser } = require('../test-data/users');
const P = require('../test-data/products'); // P = Products (short name)

test.describe('Cart', () => {

  // beforeEach = "do this before EVERY test in this group".
  // Both cart tests need a saved profile and the shop open first.
  test.beforeEach(async ({ homePage }) => {
    await homePage.completeProfile(validUser);
    await homePage.goToShop();
  });

  test('added product shows in cart with correct total', async ({ productsPage, cartPage }) => {
    // WHEN the user adds Headphones and opens the cart
    await productsPage.addToCart(P.HEADPHONES);
    await productsPage.openCart();

    // THEN Headphones are in the cart and the total is $79.99
    await cartPage.expectLoaded();
    await cartPage.expectItemInCart(P.HEADPHONES);
    await cartPage.expectTotal(P.HEADPHONES.price);
  });

  test('increasing quantity updates total', async ({ productsPage, cartPage }) => {
    // GIVEN a Smart Watch is in the cart
    await productsPage.addToCart(P.SMART_WATCH);
    await productsPage.openCart();

    // WHEN the user taps + on it (row 0 = the first row)
    await cartPage.increaseQty(0);

    // THEN the total is 2 × $129.00 = $258.00
    await cartPage.expectTotal(P.SMART_WATCH.price * 2);
  });
});
