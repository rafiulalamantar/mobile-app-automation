/**
 * Small helpers shared by the example files in tests/examples/.
 *
 * The examples talk to `screen` and `device` directly (the way the
 * Mobilewright docs do) so you can see each feature on its own.
 * These helpers only get the app to the right screen first.
 */
const { HomePage, ProductsPage } = require('../../pages');
const { validUser } = require('../../test-data/users');

const APP_ID = 'com.qademo.qashop';

/** Close the app and open it again, so the example starts on the Home form. */
async function openFreshApp(device) {
  await device.terminateApp(APP_ID).catch(() => {}); // fine if it wasn't open
  await device.launchApp(APP_ID);
}

/** Fill the Home form and go to the Products screen. */
async function goToProducts(screen, device) {
  const home = new HomePage(screen, device);
  await home.completeProfile(validUser);
  await home.goToShop();
  await new ProductsPage(screen, device).expectLoaded();
}

module.exports = { APP_ID, openFreshApp, goToProducts };
