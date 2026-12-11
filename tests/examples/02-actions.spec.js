/**
 * ============================================================
 *  EXAMPLE 2 — ACTIONS: how to DO things on the screen
 * ============================================================
 *  Docs: https://mobilewright.dev/docs/getting-started/writing-tests
 *
 *  Actions WAIT by themselves: before tapping, Mobilewright waits
 *  until the element is on screen and ready (up to 5 seconds,
 *  see `actionTimeout`). So you almost never need "sleep".
 *
 *  Run only this file:  npx mobilewright test tests/examples/02-actions.spec.js
 */
const { test, expect } = require('@mobilewright/test');
const { BasePage } = require('../../pages');
const { openFreshApp, goToProducts } = require('./helpers');

test.describe('Actions @examples', () => {
  test.beforeEach(async ({ device }) => {
    await openFreshApp(device);
  });

  test('fill and clear — type into a box, then empty it', async ({ screen }) => {
    const name = screen.getByPlaceholder('Full Name');

    await name.fill('Ada Lovelace');          // tap the box and type
    await expect(name).toHaveValue('Ada Lovelace');

    await name.clear();                       // remove everything
    await expect(name).toHaveValue('');
  });

  test('tap — tap a radio button', async ({ screen }) => {
    const female = screen.getByRole('radio', { name: 'Female' });
    await female.tap();
    await expect(female).toBeChecked();
  });

  test('check / uncheck / setChecked — tick boxes on and off', async ({ screen }) => {
    const books = screen.getByText('Books');

    await books.check();                      // tick it (does nothing if already ticked)
    await expect(books).toBeChecked();

    await books.uncheck();                    // untick it
    await expect(books).not.toBeChecked();

    await books.setChecked(true);             // same as check(), but the value can come from a variable
    await expect(books).toBeChecked();
  });

  test('tap a dropdown, then tap an option', async ({ screen, device }) => {
    // The simple way is two taps:
    //   await screen.getByText('Select Country').tap(); // opens the list
    //   await screen.getByText('India').tap();          // picks an option
    // That works on your laptop. On slow emulators (like GitHub Actions), reading
    // the screen can fail for a moment while the list pops open, so we use the
    // BasePage helper, which does the same two taps but tries again if needed.
    // Read selectFromSpinner() in pages/BasePage.js to see how.
    const page = new BasePage(screen, device);
    await page.selectFromSpinner('Select Country', 'India');
    await expect(screen.getByText('India')).toBeVisible();
  });

  test('doubleTap — tap twice quickly', async ({ screen }) => {
    const email = screen.getByPlaceholder('Email Address');
    await email.doubleTap();                  // double-tapping a box puts the cursor in it
    await expect(email).toBeFocused();
  });

  test('longPress — press and hold to open a menu', async ({ screen, device }) => {
    await goToProducts(screen, device);

    await screen.getByLabel('product_Smart Watch').longPress({ duration: 1000 }); // hold for 1 second
    await expect(screen.getByText('View Details')).toBeVisible();
    await expect(screen.getByText('Share')).toBeVisible();
  });

  test('screen.swipe — scroll the whole screen', async ({ screen, device }) => {
    await goToProducts(screen, device);
    const coffeeMaker = screen.getByText('Coffee Maker'); // the LAST product, below the screen

    await screen.swipe('up');                       // finger moves up = the list scrolls down
    await screen.swipe('up', { distance: 600 });    // a longer swipe, in pixels
    await expect(coffeeMaker).toBeVisible();

    await screen.swipe('down');                     // and back up again
  });

  test('scrollIntoViewIfNeeded — scroll until an element shows', async ({ screen, device }) => {
    await goToProducts(screen, device);

    const coffeeMaker = screen.getByText('Coffee Maker');
    await coffeeMaker.scrollIntoViewIfNeeded();     // swipes for you until it is on screen
    await expect(coffeeMaker).toBeVisible();
  });

  test('locator.swipe — swipe ON one element (the "Deal of the Day" slider)', async ({ screen, device }) => {
    await goToProducts(screen, device);
    const slider = screen.getByTestId('vp_featured');

    await expect(screen.getByText('1 / 4')).toBeVisible();
    await slider.swipe({ direction: 'left' });      // like flicking a photo to the next one
    await expect(screen.getByText('2 / 4')).toBeVisible();
  });

  test('pressButton — press the phone\'s own BACK button (Android only)', async ({ screen, device }) => {
    await goToProducts(screen, device);

    await screen.pressButton('BACK');               // other buttons: 'HOME', 'ENTER', 'VOLUME_UP'...
    await expect(screen.getByText('SUBMIT')).toBeVisible(); // we are back on the Home form
  });

  test('keyboard — check if it is open, and close it', async ({ screen }) => {
    await screen.getByPlaceholder('Full Name').tap();     // tapping a box opens the keyboard
    await expect.poll(() => screen.keyboard.isVisible()).toBe(true);

    await screen.keyboard.hide();
    await expect.poll(() => screen.keyboard.isVisible()).toBe(false);
  });

  test('screenshot — save a picture of the screen or one element', async ({ screen }, testInfo) => {
    // The pictures are attached to the HTML report (npm run report → click the test)
    const wholeScreen = await screen.screenshot();
    await testInfo.attach('home-screen', { body: wholeScreen, contentType: 'image/png' });

    const submitButton = await screen.getByText('SUBMIT').screenshot();
    await testInfo.attach('submit-button', { body: submitButton, contentType: 'image/png' });

    expect(wholeScreen.length).toBeGreaterThan(0); // we really got a picture
  });
});
