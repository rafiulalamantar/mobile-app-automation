/**
 * ============================================================
 *  EXAMPLE 4 — DEVICE: control the PHONE itself
 * ============================================================
 *  Docs: https://mobilewright.dev/docs/getting-started/writing-tests
 *
 *  `screen` = what is ON the phone's screen (buttons, text...)
 *  `device` = the phone itself (apps, rotation, size, videos...)
 *
 *  Run only this file:  npx mobilewright test tests/examples/04-device.spec.js
 */
const fs = require('fs');
const path = require('path');
const { test, expect } = require('@mobilewright/test');
const { APP_ID, openFreshApp } = require('./helpers');

test.describe('Device @examples', () => {
  test.beforeEach(async ({ device }) => {
    await openFreshApp(device);
  });

  test('launchApp / terminateApp — open and close an app', async ({ screen, device }) => {
    await device.terminateApp(APP_ID);              // close it
    await device.launchApp(APP_ID);                 // open it again
    await expect(screen.getByText('Tell us about yourself')).toBeVisible();
  });

  test('getForegroundApp / listApps — which apps are there?', async ({ device }) => {
    const inFront = await device.getForegroundApp();
    expect(inFront.bundleId).toBe(APP_ID);          // QA Shop is the app showing

    const installed = await device.listApps();
    const ids = installed.map((app) => app.bundleId);
    expect(ids).toContain(APP_ID);                  // QA Shop is installed
  });

  test('clearAppData — reset the app like it was just installed', async ({ screen, device }) => {
    await screen.getByPlaceholder('Full Name').fill('Someone');

    await device.clearAppData(APP_ID);              // wipes saved data (and closes the app)
    await device.launchApp(APP_ID);
    await expect(screen.getByPlaceholder('Full Name')).toHaveValue('');
  });

  test('screenSize — how big is the screen?', async ({ device }) => {
    const size = await device.screenSize();
    console.log(`Screen is ${size.width} x ${size.height} (scale ${size.scale})`);
    expect(size.width).toBeGreaterThan(0);
    expect(size.height).toBeGreaterThan(size.width); // a phone held upright is taller than wide
  });

  test('getOrientation / setOrientation — rotate the phone', async ({ screen, device }) => {
    expect(await device.getOrientation()).toBe('portrait');

    await device.setOrientation('landscape');
    await expect.poll(() => device.getOrientation()).toBe('landscape');
    await expect(screen.getByText('Tell us about yourself')).toBeVisible(); // the app still works sideways

    await device.setOrientation('portrait');        // always put it back for the next test!
    await expect.poll(() => device.getOrientation()).toBe('portrait');
  });

  test('setGeolocation — pretend the phone is somewhere else', async ({ device }) => {
    await device.setGeolocation({ latitude: 23.8103, longitude: 90.4125 }); // Dhaka
    await device.setGeolocation(null);              // stop pretending
  });

  test('startRecording / stopRecording — record a video of the test', async ({ screen, device }, testInfo) => {
    const video = testInfo.outputPath('home-form.mp4'); // a file inside test-results/

    await device.startRecording({ output: video, timeLimit: 30 });
    await screen.getByPlaceholder('Full Name').fill('Recorded');
    await screen.getByText('Female').tap();
    await device.stopRecording();

    expect(fs.existsSync(video)).toBe(true);
    await testInfo.attach('video', { path: video, contentType: 'video/mp4' }); // watch it in the report
  });

  test('installApp — install an .apk from code', async ({ device }) => {
    // Most of the time you DON'T need this: mobilewright.config.js installs
    // the .apk from the apk/ folder (or APK_PATH) before the tests start.
    const apkDir = path.join(__dirname, '..', '..', 'apk');
    const apk = fs.existsSync(apkDir) && fs.readdirSync(apkDir).find((f) => f.endsWith('.apk'));
    test.skip(!apk, 'No .apk in the apk/ folder');  // skip (don't fail) if there's nothing to install

    await device.installApp(path.join(apkDir, apk));
    expect((await device.listApps()).map((a) => a.bundleId)).toContain(APP_ID);
  });

  test('openUrl — open a web link (or an app "deep link")', async ({ device }) => {
    // In an app with deep links you would write e.g. device.openUrl('myapp://profile/123')
    // to jump straight to a screen. QA Shop has none, so we open a web page:
    // the phone leaves QA Shop and shows the browser.
    await device.openUrl('https://example.com');
    await expect.poll(async () => (await device.getForegroundApp()).bundleId).not.toBe(APP_ID);
  });
});
