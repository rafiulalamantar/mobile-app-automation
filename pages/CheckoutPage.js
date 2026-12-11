/**
 * ============================================================
 *  CheckoutPage — address, payment, coupon, PLACE ORDER
 * ============================================================
 *
 *  WHAT THE USER SEES:
 *    Order Summary, Delivery Address + City boxes, a Payment Method
 *    dropdown, a Coupon box with APPLY, "Grand Total: $...", and
 *    a green PLACE ORDER button.
 *
 *  COUPONS THAT WORK IN THIS APP:
 *    QA20    → 20% off
 *    RAHUL10 → 10% off
 */
const { expect } = require('@mobilewright/test');
const { BasePage } = require('./BasePage');

class CheckoutPage extends BasePage {
  constructor(screen, device) {
    super(screen, device);

    // ---- Locators ----
    this.orderSummaryHeader = screen.getByText('Order Summary');
    this.addressInput = screen.getByPlaceholder('Delivery Address');
    this.cityInput = screen.getByPlaceholder('City');
    this.couponInput = screen.getByPlaceholder('Coupon Code');
    this.applyButton = screen.getByText('APPLY');
    this.discountText = screen.getByText(/^Coupon applied/);  // "Coupon applied: 20% off"
    this.grandTotal = screen.getByText(/^Grand Total: /);
    this.placeOrderButton = screen.getByText('PLACE ORDER');
  }

  /** Check we are on the Checkout screen. */
  async expectLoaded() {
    await expect(this.orderSummaryHeader).toBeVisible();
  }

  /**
   * Type the delivery address and city.
   * `{ address, city }` comes from test-data/users.js → delivery
   */
  async fillDelivery({ address, city }) {
    await this.addressInput.fill(address);
    await this.cityInput.fill(city);
    await this.hideKeyboard(); // so the keyboard doesn't cover other buttons
  }

  /**
   * Choose how to pay: 'Cash on Delivery', 'Credit Card', 'UPI' or 'Net Banking'.
   * 'Cash on Delivery' is already chosen when the screen opens, so
   * for that one we don't need to touch the dropdown at all.
   */
  async selectPayment(method) {
    const ALREADY_SELECTED = 'Cash on Delivery';
    if (method === ALREADY_SELECTED) return;
    await this.selectFromSpinner(ALREADY_SELECTED, method);
  }

  /** Type a coupon code and tap APPLY. */
  async applyCoupon(code) {
    await this.hideKeyboard();                     // the keyboard can hide the coupon box
    await this.couponInput.scrollIntoViewIfNeeded();
    await this.couponInput.fill(code);
    await this.hideKeyboard();
    await this.applyButton.tap();
  }

  /** Check the green "Coupon applied: 20% off" message. */
  async expectCouponApplied(percent) {
    await this.hideKeyboard();                        // the keyboard can cover the message
    await this.discountText.scrollIntoViewIfNeeded(); // it sits just above the bottom panel
    await expect(this.discountText).toContainText(`${percent}% off`);
  }

  /** Check the final price, e.g. expectGrandTotal(111.59). */
  async expectGrandTotal(amount) {
    await expect(this.grandTotal).toHaveText(`Grand Total: $${amount.toFixed(2)}`);
  }

  /**
   * Tap PLACE ORDER and wait (up to 10 seconds) for the
   * "Order Placed Successfully!" screen.
   * If it doesn't appear, the test fails with a message that
   * explains WHY in plain words — much easier to debug.
   */
  async placeOrder() {
    await this.hideKeyboard();
    await this.placeOrderButton.tap();
    try {
      await this.waitForActivity('ConfirmationActivity', 10_000);
    } catch (e) {
      if (!/^Expected screen/.test(e.message)) throw e; // a different problem — show it as-is
      const screenContents = JSON.stringify(await this.screen.viewTree());
      const reason = screenContents.includes('Delivery address is required')
        ? 'Delivery address is empty (typing into the box did not work)'
        : 'tapping PLACE ORDER did not open the confirmation screen';
      throw new Error(`Order not placed: ${reason}`);
    }
  }
}

module.exports = { CheckoutPage };
