/**
 * ============================================================
 *  EXAMPLE 5 — ORGANISING TESTS: groups, hooks, steps, tags,
 *              retries, timeouts and settings from outside
 * ============================================================
 *  Docs: https://mobilewright.dev/docs/getting-started/writing-tests
 *        https://mobilewright.dev/docs/test/retries
 *        https://mobilewright.dev/docs/test/timeouts
 *        https://mobilewright.dev/docs/test/parallelism
 *
 *  Run only this file:  npx mobilewright test tests/examples/05-test-structure.spec.js
 */
const { test, expect } = require('@mobilewright/test');
const { openFreshApp } = require('./helpers');

// ------------------------------------------------------------
//  test.describe = a GROUP of tests that belong together.
//  Hooks (beforeEach / afterEach) run around EVERY test in the group.
// ------------------------------------------------------------
test.describe('Organising tests @examples', () => {
  test.beforeEach(async ({ device }) => {
    await openFreshApp(device);                     // runs BEFORE each test below
  });

  test.afterEach(async ({}, testInfo) => {
    // runs AFTER each test — even when it failed. testInfo tells you how it went.
    console.log(`Finished "${testInfo.title}" → ${testInfo.status}`);
  });

  test('test.step — split a test into named steps for the report', async ({ screen }) => {
    await test.step('fill in the name', async () => {
      await screen.getByPlaceholder('Full Name').fill('Ada');
    });
    await test.step('choose a gender', async () => {
      await screen.getByText('Female').tap();
    });
    // In the HTML report you now see "fill in the name" and "choose a gender"
    // instead of a long list of taps.
  });

  test('tags — put @words in the name, then run only those', async ({ screen }) => {
    // npm run test:smoke  (= npx mobilewright test --grep @smoke) runs every test tagged @smoke.
    // npx mobilewright test --grep-invert @examples  skips the example files.
    await expect(screen.getByText('SUBMIT')).toBeVisible();
  });

  test('environment variables — pass settings from the terminal', async ({ screen }) => {
    // Try:  TEST_USER="Grace Hopper" npx mobilewright test -g "environment"
    const name = process.env.TEST_USER || 'Default Learner'; // a fallback when it isn't set
    await screen.getByPlaceholder('Full Name').fill(name);
    await expect(screen.getByPlaceholder('Full Name')).toHaveValue(name);
  });

  test('test.skip — skip a test when it can\'t run here', async ({ screen }) => {
    test.skip(process.platform === 'win32', 'This example only runs on Mac/Linux');
    await expect(screen.getByText('SUBMIT')).toBeVisible();
  });

  test('test.setTimeout — give ONE slow test more time', async ({ screen }) => {
    test.setTimeout(120_000);                       // this test may take 2 minutes (normal: 90 s)
    await expect(screen.getByText('SUBMIT')).toBeVisible();
  });

  test('retries — try a flaky test again', { retries: 2 }, async ({ screen }, testInfo) => {
    // { retries: 2 } = if it fails, try again up to 2 more times.
    // testInfo.retry says which attempt this is: 0 = first try, 1 = first retry...
    console.log(`Attempt number ${testInfo.retry + 1}`);
    // A test that only passes on a retry is marked "flaky" in the report — fix it, don't hide it!
    await expect(screen.getByText('SUBMIT')).toBeVisible();
  });

  test('testInfo.attach — add your own notes or files to the report', async ({ screen }, testInfo) => {
    const title = await screen.getByTestId('tv_form_title').getText();
    await testInfo.attach('form title', { body: title, contentType: 'text/plain' });
  });
});

// ------------------------------------------------------------
//  test.describe.configure — settings for one whole group
// ------------------------------------------------------------
test.describe('Serial group @examples', () => {
  // 'serial' = run in order; if one fails, the rest are skipped
  // (and a retry repeats the WHOLE group). Use it only when tests depend
  // on each other — independent tests are easier to fix.
  test.describe.configure({ mode: 'serial', retries: 1 });

  test('step 1 — open the app', async ({ screen, device }) => {
    await openFreshApp(device);
    await expect(screen.getByText('Tell us about yourself')).toBeVisible();
  });

  test('step 2 — the form is still there', async ({ screen }) => {
    await expect(screen.getByPlaceholder('Full Name')).toBeVisible();
  });
});
