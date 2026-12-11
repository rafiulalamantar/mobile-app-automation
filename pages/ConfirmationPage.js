/**
 * ============================================================
 *  ConfirmationPage — "Order Placed Successfully!"
 * ============================================================
 *
 *  WHAT THE USER SEES:
 *    A ✅, "Order Placed Successfully!", a Confirmation ID like
 *    "QA-CP4T69OO", the items ordered, "Amount Paid: $...",
 *    and two buttons: CANCEL ORDER and BACK TO HOME.
 */
const { expect } = require('@mobilewright/test');
const { BasePage } = require('./BasePage');

class ConfirmationPage extends BasePage {
  constructor(screen, device) {
    super(screen, device);

    // ---- Locators ----
    this.successMessage = screen.getByText('Order Placed Successfully!');
    this.confirmationId = screen.getByText(/^QA-/);           // any text starting with "QA-"
    this.amountPaid = screen.getByText(/^Amount Paid: /);
    this.backHomeButton = screen.getByText('BACK TO HOME');
    this.cancelOrderButton = screen.getByText('CANCEL ORDER');
  }

  /**
   * Check the order really went through:
   *   1. wait until the confirmation screen is in front
   *   2. the success message is visible
   *   3. a confirmation ID is shown
   */
  async expectOrderPlaced() {
    await this.waitForActivity('ConfirmationActivity');
    await expect(this.successMessage).toBeVisible({ timeout: 15_000 });
    await expect(this.confirmationId).toBeVisible();
  }

  /** Check a product appears under "Items Ordered". */
  async expectItemOrdered(product) {
    await expect(this.screen.getByText(new RegExp(product.name))).toBeVisible();
  }

  /** Tap CANCEL ORDER, then confirm with "Yes, Cancel". */
  async cancelOrder() {
    await this.cancelOrderButton.tap();
    await this.tapText('Yes, Cancel');
  }

  /** Tap BACK TO HOME. */
  async backToHome() {
    await this.backHomeButton.tap();
  }
}

module.exports = { ConfirmationPage };
