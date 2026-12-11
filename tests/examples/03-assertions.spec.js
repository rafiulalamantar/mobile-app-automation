/**
 * ============================================================
 *  EXAMPLE 3 — ASSERTIONS: how to CHECK that the app is right
 * ============================================================
 *  Docs: https://mobilewright.dev/docs/guides/assertions
 *
 *  expect(...) = "I expect this to be true. If not, FAIL the test."
 *
 *  Two kinds:
 *   1. On a LOCATOR  → `await expect(locator).toBeVisible()`
 *      These RETRY for up to 5 seconds, because apps need time to update.
 *   2. On a plain VALUE → `expect(5).toBe(5)`
 *      These check once, straight away (no await needed).
 *
 *  Run only this file:  npx mobilewright test tests/examples/03-assertions.spec.js
 */
const { test, expect } = require('@mobilewright/test');
const { APP_ID, openFreshApp } = require('./helpers');

test.describe('Assertions @examples', () => {
  test.beforeEach(async ({ device }) => {
    await openFreshApp(device);
  });

  test('state — visible, hidden, enabled, checked, focused', async ({ screen }) => {
    await expect(screen.getByText('SUBMIT')).toBeVisible();
    await expect(screen.getByText('Welcome')).toBeHidden(); // not on screen before submitting
    await expect(screen.getByRole('button', { name: 'SUBMIT' })).toBeEnabled();
    await expect(screen.getByText('Books')).not.toBeChecked();

    const name = screen.getByPlaceholder('Full Name');
    await name.tap();
    await expect(name).toBeFocused(); // the docs warn: use toBeFocused(), not isFocused(), after a tap
  });

  test('text — exact, part of it, a pattern, ignore upper/lower case', async ({ screen }) => {
    const title = screen.getByTestId('tv_form_title');

    await expect(title).toHaveText('Tell us about yourself');                   // the whole text
    await expect(title).toHaveText(/about/);                                    // a pattern
    await expect(title).toContainText('about you');                             // just a part
    await expect(title).toHaveText('TELL US ABOUT YOURSELF', { ignoreCase: true });
  });

  test('value — what is typed inside a box', async ({ screen }) => {
    const email = screen.getByPlaceholder('Email Address');
    await email.fill('learner@example.com');

    await expect(email).toHaveValue('learner@example.com');
    await expect(email).toHaveValue(/example\.com$/);
  });

  test('count — how many elements match', async ({ screen }) => {
    await expect(screen.getByRole('checkbox')).toHaveCount(4);
    await expect(screen.getByRole('radio')).toHaveCount(2);
  });

  test('not — check the OPPOSITE', async ({ screen }) => {
    await expect(screen.getByText('My Cart')).not.toBeVisible();
    await expect(screen.getByTestId('tv_form_title')).not.toHaveText('Loading');
  });

  test('timeout — wait longer for one slow check', async ({ screen }) => {
    // Normal checks wait up to 5 seconds. This one may wait up to 10.
    await expect(screen.getByText('Tell us about yourself')).toBeVisible({ timeout: 10_000 });
  });

  test('plain values — numbers, text and lists (checked once, no waiting)', async ({ screen }) => {
    const count = await screen.getByRole('checkbox').count();
    const title = await screen.getByTestId('tv_form_title').getText();

    expect(count).toBe(4);
    expect(count).toBeGreaterThan(3);
    expect(count).toBeLessThan(5);
    expect(title).toContain('yourself');
    expect(title).toMatch(/^Tell/);
    expect(['Male', 'Female']).toContain('Female');
    expect({ name: 'Ada', age: 36 }).toEqual({ name: 'Ada', age: 36 });
    expect(0.1 + 0.2).toBeCloseTo(0.3, 2); // computers add decimals a tiny bit wrong!
    expect('').toBeFalsy();
    expect(null).toBeNull();
    expect(undefined).toBeUndefined();
    expect(title.length).toBeTruthy();
  });

  test('resolves / rejects — check what a promise gives back', async ({ screen, device }) => {
    // resolves: "this will finish and give back 'portrait'"
    await expect(device.getOrientation()).resolves.toBe('portrait');

    // rejects: "this will FAIL" — tapping something that doesn't exist times out
    await expect(screen.getByText('No such button').tap({ timeout: 1000 })).rejects.toThrow();
  });

  test('expect.poll — keep asking a question until the answer is right', async ({ device }) => {
    // Useful for things that are not on-screen elements, like "which app is in front?"
    await expect
      .poll(async () => (await device.getForegroundApp()).bundleId, {
        message: 'QA Shop should be the app in front',
        timeout: 10_000,
      })
      .toBe(APP_ID);
  });

  test('expect.soft — note a failure but KEEP GOING', async ({ screen }) => {
    // A normal expect stops the test at the first failure.
    // expect.soft records it, finishes the rest of the test, then reports ALL failures.
    // (These all pass here — change one to see the difference in the report.)
    await expect.soft(screen.getByText('Name')).toBeVisible();
    await expect.soft(screen.getByText('Email')).toBeVisible();
    await expect.soft(screen.getByText('Phone')).toBeVisible();
  });
});
