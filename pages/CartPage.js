/**
 * ============================================================
 *  CartPage — "My Cart"
 * ============================================================
 *
 *  WHAT THE USER SEES:
 *    One row per product with  −  and  +  buttons to change the
 *    quantity, a "Total: $..." line, and PROCEED TO CHECKOUT.
 *
 *  ROWS ARE COUNTED FROM 0:
 *    row 0 = first product added, row 1 = second, and so on.
 */
const { expect } = require('@mobilewright/test');
const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  constructor(screen, device) {
    super(screen, device);

    // ---- Locators ----
    this.title = screen.getByText('My Cart');
    this.total = screen.getByText(/^Total: /);              // any text starting with "Total: "
    this.emptyMessage = screen.getByText(/Your cart is empty/);
    this.checkoutButton = screen.getByText('PROCEED TO CHECKOUT');
  }

  /** Check we are on the Cart screen. */
  async expectLoaded() {
    await expect(this.title).toBeVisible();
  }

  /** Check a product is listed in the cart. */
  async expectItemInCart(product) {
    await expect(this.screen.getByText(product.name)).toBeVisible();
  }

  /** Tap + on a row (adds one more of that product). */
  async increaseQty(row = 0) {
    await this.screen.getByText('+').nth(row).tap();
  }

  /**
   * Tap − on a row (removes one).
   * Careful: the app uses the special minus sign "−", not the normal "-" key!
   */
  async decreaseQty(row = 0) {
    await this.screen.getByText('−').nth(row).tap();
  }

  /** Remove a product: tap − on its last unit, then confirm "Remove". */
  async removeItem(row = 0) {
    await this.decreaseQty(row);
    await this.tapText('Remove');
  }

  /**
   * Check the total, e.g. expectTotal(79.99) checks "Total: $79.99".
   * .toFixed(2) always shows 2 decimals: 129 → "129.00"
   */
  async expectTotal(amount) {
    await expect(this.total).toHaveText(`Total: $${amount.toFixed(2)}`);
  }

  /** Check the "Your cart is empty" message is shown. */
  async expectEmpty() {
    await expect(this.emptyMessage).toBeVisible();
  }

  /** Tap PROCEED TO CHECKOUT. */
  async proceedToCheckout() {
    await this.checkoutButton.tap();
  }
}

module.exports = { CartPage };
