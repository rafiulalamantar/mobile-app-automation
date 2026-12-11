/**
 * ============================================================
 *  ProductsPage — the shop: list of products + cart icon
 * ============================================================
 *
 *  WHAT THE USER SEES:
 *    "Hi <name>, happy shopping!", a list of 8 products, each with
 *    an ADD button, and a 🛒 cart icon at the top.
 *
 *  A TRICKY THING (good to know as a tester):
 *    Every product shows the same word "ADD", so "tap ADD" is not
 *    specific enough. We pick the ADD button by its POSITION instead:
 *    product #1 → 1st ADD button, product #2 → 2nd ADD button...
 *    Computers count from 0, so product id 1 = .nth(0).
 */
const { expect } = require('@mobilewright/test');
const { BasePage } = require('./BasePage');

class ProductsPage extends BasePage {
  constructor(screen, device) {
    super(screen, device);

    // ---- Locators ----
    this.title = screen.getByText('Products');
    this.cartIcon = screen.getByLabel('Cart'); // the 🛒 icon (found by its hidden label)
  }

  /** The ADD button for a product (see "tricky thing" above). */
  addButton(productId) {
    return this.screen.getByText('ADD').nth(productId - 1);
  }

  /** A product's whole card (box). Its hidden label is "product_" + the name. Used for long-press. */
  productCard(product) {
    return this.screen.getByLabel(`product_${product.name}`);
  }

  /** Check we are on the Products screen. */
  async expectLoaded() {
    await expect(this.title).toBeVisible();
  }

  /** Check the greeting uses the name typed on the Home screen. */
  async expectGreeting(name) {
    await expect(this.screen.getByText(`Hi ${name}, happy shopping!`)).toBeVisible();
  }

  /**
   * Add ONE product to the cart.
   * `product` comes from test-data/products.js, e.g. P.HEADPHONES
   */
  async addToCart(product) {
    // First make sure the product is visible, THEN tap its ADD button
    await expect(this.screen.getByText(product.name)).toBeVisible();
    await this.addButton(product.id).tap();
  }

  /** Add SEVERAL products, one after another. */
  async addProductsToCart(products) {
    for (const product of products) {
      await this.addToCart(product);
    }
  }

  /** Press and hold a product for 1 second to open its menu. */
  async openProductMenu(product) {
    await this.productCard(product).longPress({ duration: 1000 });
  }

  /** Tap the 🛒 icon to open the cart. */
  async openCart() {
    await this.cartIcon.tap();
  }
}

module.exports = { ProductsPage };
