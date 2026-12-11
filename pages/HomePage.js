/**
 * ============================================================
 *  HomePage — the first screen: "Tell us about yourself"
 * ============================================================
 *
 *  WHAT THE USER SEES:
 *    A form with Name, Email, Phone, Country dropdown, Gender,
 *    Interests checkboxes, and a SUBMIT button.
 *    After submitting: "Welcome <name>" and a SHOP NOW button.
 *
 *  HOW TO READ THIS FILE:
 *    1. The constructor lists every element we use on this screen
 *       (we call these LOCATORS — "how to locate it").
 *    2. The methods below are ACTIONS a user can do here.
 */
const { expect } = require('@mobilewright/test');
const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(screen, device) {
    super(screen, device); // set up the shared toolbox from BasePage

    // ---- Locators: where things are on this screen ----
    this.title = screen.getByText('Tell us about yourself');
    this.nameInput = screen.getByPlaceholder('Full Name');
    this.emailInput = screen.getByPlaceholder('Email Address');
    this.phoneInput = screen.getByPlaceholder('Phone Number');
    this.submitButton = screen.getByText('SUBMIT');
    this.shopNowButton = screen.getByText('SHOP NOW');
  }

  /** Check we are really on the Home screen. */
  async expectLoaded() {
    await expect(this.title).toBeVisible();
  }

  // ---- Small actions: one box / one tap each ----

  async fillName(name) {
    await this.nameInput.fill(name); // "fill" = tap the box and type
  }

  async fillEmail(email) {
    await this.emailInput.fill(email);
  }

  async fillPhone(phone) {
    await this.phoneInput.fill(phone);
  }

  /** Open the Country dropdown and pick a country, e.g. 'India'. */
  async selectCountry(country) {
    await this.selectFromSpinner('Select Country', country);
  }

  /** Tap 'Male' or 'Female'. */
  async selectGender(gender) {
    await this.tapText(gender);
  }

  /** Tick each interest checkbox, e.g. ['Electronics', 'Books']. */
  async selectInterests(interests) {
    for (const interest of interests) {
      await this.screen.getByText(interest).check();
    }
  }

  async submit() {
    await this.submitButton.tap();
  }

  /**
   * BIG action: fill the whole form and press SUBMIT.
   * Tests use this so they don't need 7 separate lines every time.
   * `user` comes from test-data/users.js
   */
  async completeProfile(user) {
    await this.fillName(user.name);
    await this.fillEmail(user.email);
    if (user.phone) await this.fillPhone(user.phone);     // phone is optional
    await this.selectCountry(user.country);
    if (user.gender) await this.selectGender(user.gender); // gender is optional
    await this.selectInterests(user.interests);
    await this.submit();
  }

  /** Check the form was saved: "Welcome <name>" and SHOP NOW are shown. */
  async expectProfileSaved(name) {
    await expect(this.screen.getByText(new RegExp(`Welcome ${name}`))).toBeVisible();
    await expect(this.shopNowButton).toBeVisible();
  }

  /** Tap SHOP NOW to go to the product list. */
  async goToShop() {
    await this.shopNowButton.tap();
  }
}

module.exports = { HomePage };
