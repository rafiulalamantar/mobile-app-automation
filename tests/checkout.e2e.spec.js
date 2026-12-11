/**
 * ============================================================
 *  TEST: Full order, start to finish ("end-to-end" / e2e)
 * ============================================================
 *  This test acts like a real customer going through EVERY screen:
 *    Profile → Products → Cart → Checkout → Confirmation
 *  Tag @e2e. Run only this with:  npm run test:e2e
 */
const { test } = require('../fixtures/pages.fixture');
const { validUser, delivery } = require('../test-data/users');
const P = require('../test-data/products');
const { COUPONS } = require('../test-data/products');

test.describe('End-to-end order', () => {
  test('user places an order with QA20 coupon @e2e', async ({
    homePage, productsPage, cartPage, checkoutPage, confirmationPage,
  }) => {
    // STEP 1 — Profile: fill the form, go to the shop
    await homePage.completeProfile(validUser);
    await homePage.goToShop();

    // STEP 2 — Products: add Headphones + Running Shoes, open cart
    await productsPage.addProductsToCart([P.HEADPHONES, P.RUNNING_SHOES]);
    await productsPage.openCart();

    // STEP 3 — Cart: total should be $79.99 + $59.50 = $139.49
    const subtotal = P.HEADPHONES.price + P.RUNNING_SHOES.price;
    await cartPage.expectTotal(subtotal);
    await cartPage.proceedToCheckout();

    // STEP 4 — Checkout: payment, address, coupon
    await checkoutPage.expectLoaded();
    await checkoutPage.selectPayment('Cash on Delivery');
    await checkoutPage.fillDelivery(delivery);
    await checkoutPage.applyCoupon('QA20');
    await checkoutPage.expectCouponApplied(COUPONS.QA20);        // "20% off"

    // 20% off means the customer pays 80% → $139.49 × 0.8 = $111.59
    const discountedTotal = subtotal * (1 - COUPONS.QA20 / 100);
    await checkoutPage.expectGrandTotal(discountedTotal);
    await checkoutPage.placeOrder();

    // STEP 5 — Confirmation: success message + both items listed
    await confirmationPage.expectOrderPlaced();
    await confirmationPage.expectItemOrdered(P.HEADPHONES);
    await confirmationPage.expectItemOrdered(P.RUNNING_SHOES);
  });
});
