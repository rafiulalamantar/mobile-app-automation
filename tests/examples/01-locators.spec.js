/**
 * ============================================================
 *  EXAMPLE 1 — LOCATORS: how to FIND things on the screen
 * ============================================================
 *  Docs: https://mobilewright.dev/docs/guides/locators
 *
 *  A locator is like an address: "the button that says SUBMIT".
 *  Making a locator does NOT touch the screen. The search happens
 *  when you use it (tap it, read it, check it with expect).
 *
 *  Which one should I use? The docs recommend this order:
 *    getByTestId  >  getByRole  >  getByLabel  >  getByText
 *  (Tip: run `npm run inspect` to see the best locator for any element.)
 *
 *  Run only this file:  npx mobilewright test tests/examples/01-locators.spec.js
 */
const { test, expect } = require('@mobilewright/test');
const { openFreshApp, goToProducts } = require('./helpers');

test.describe('Locators @examples', () => {
  test.beforeEach(async ({ device }) => {
    await openFreshApp(device); // every example starts on the Home form
  });

  test('getByText — find by the words on the screen', async ({ screen }) => {
    // Exact words
    await expect(screen.getByText('Tell us about yourself')).toBeVisible();

    // A regular expression (/.../) — here: any text that ENDS with "QA Shop"
    await expect(screen.getByText(/QA Shop$/)).toBeVisible();

    // Only part of the words: { exact: false }
    await expect(screen.getByText('about your', { exact: false })).toBeVisible();
  });

  test('getByPlaceholder — find a typing box by its grey hint', async ({ screen }) => {
    await expect(screen.getByPlaceholder('Full Name')).toBeVisible();
    await expect(screen.getByPlaceholder('Email Address')).toBeVisible();
  });

  test('getByTestId — find by the developer ID (most reliable)', async ({ screen }) => {
    // On Android the "test ID" is the element's resource-id.
    // The short name works...
    await expect(screen.getByTestId('et_full_name')).toBeVisible();
    // ...and so does the full name.
    await expect(screen.getByTestId('com.qademo.qashop:id/et_full_name')).toBeVisible();
  });

  test('getByRole — find by WHAT KIND of thing it is', async ({ screen }) => {
    // A button whose name is SUBMIT
    await expect(screen.getByRole('button', { name: 'SUBMIT' })).toBeVisible();

    // The first typing box on the screen
    await expect(screen.getByRole('textfield').first()).toBeVisible();

    // A radio button and a dropdown (Android calls a dropdown a "Spinner" → role 'combobox')
    await expect(screen.getByRole('radio', { name: 'Female' })).toBeVisible();
    await expect(screen.getByRole('combobox')).toBeVisible();
  });

  test('getByType — find by the raw Android class name', async ({ screen }) => {
    // The Home form has 4 interest checkboxes
    await expect(screen.getByType('android.widget.CheckBox')).toHaveCount(4);
  });

  test('getByLabel — find by its hidden label (for icons with no words)', async ({ screen, device }) => {
    await goToProducts(screen, device);
    // The 🛒 icon has no text, but it has the hidden label "Cart"
    await expect(screen.getByLabel('Cart')).toBeVisible();
  });

  test('first / last / nth / count / all — when several things match', async ({ screen }) => {
    const checkboxes = screen.getByRole('checkbox');

    expect(await checkboxes.count()).toBe(4);                  // how many?
    await expect(checkboxes.first()).toHaveText('Electronics'); // the first one
    await expect(checkboxes.last()).toHaveText('Sports');       // the last one
    await expect(checkboxes.nth(2)).toHaveText('Books');        // counting starts at 0!

    // all() gives you a list, so you can loop over every match
    const names = [];
    for (const box of await checkboxes.all()) {
      names.push(await box.getText());
    }
    expect(names).toEqual(['Electronics', 'Fashion', 'Books', 'Sports']);
  });

  test('chaining — look INSIDE another element', async ({ screen, device }) => {
    await goToProducts(screen, device);

    // Inside the "Smart Watch" card, find its price.
    const smartWatchCard = screen.getByLabel('product_Smart Watch');
    await expect(smartWatchCard.getByTestId('tv_product_price')).toHaveText('$129.00');
  });

  test('filter — keep only the matches that contain some text', async ({ screen, device }) => {
    await goToProducts(screen, device);

    // All product cards → only the one that mentions "Running Shoes" → its ADD button
    const shoesCard = screen.getByTestId('card_product').filter({ hasText: 'Running Shoes' });
    await expect(shoesCard.getByRole('button', { name: 'ADD' })).toBeVisible();
  });

  test('and / or — combine two locators', async ({ screen }) => {
    // and: must match BOTH (a button AND has the text SUBMIT)
    const submit = screen.getByRole('button').and(screen.getByText('SUBMIT'));
    await expect(submit).toBeVisible();

    // or: match EITHER one (handy when the app shows one of two things)
    const maleOrFemale = screen.getByText('Male').or(screen.getByText('Female'));
    await expect(maleOrFemale).toHaveCount(2);
  });
});
