/**
 * BasePage — shared helpers every screen gets via "extends BasePage".
 *
 *   screen → finds things on the phone screen (buttons, text, boxes)
 *   device → controls the phone itself (open / close the app)
 */
const { execSync } = require('child_process'); // runs a terminal command from code

const APP_ID = 'com.qademo.qashop'; // the app's Android ID

/** Run an adb command and return its output ('' if it fails). */
function adb(command) {
  try {
    return execSync(`adb shell ${command}`).toString();
  } catch {
    return '';
  }
}

class BasePage {
  constructor(screen, device) {
    this.screen = screen;
    this.device = device;
  }

  /** Find something by the words on it, e.g. text('SUBMIT'). */
  text(value) {
    return this.screen.getByText(value);
  }

  /** Close the app (if open) and reopen it, so every test starts clean. */
  async launchFresh() {
    await this.device.terminateApp(APP_ID).catch(() => {}); // fine if it wasn't open
    await this.device.launchApp(APP_ID);
  }

  /** Tap whatever has these words on it. */
  async tapText(value) {
    await this.text(value).tap();
  }

  /**
   * Pick from a dropdown: tap its current value to open the list, then tap the option.
   *
   * LESSON LEARNED: on slow emulators (like the one on GitHub Actions), reading the
   * screen sometimes fails for a moment while the list pops open. So if picking
   * fails, wait a second and try again (up to 5 times), opening the list again
   * only if it has closed.
   */
  async selectFromSpinner(currentValue, option) {
    await this.tapText(currentValue);              // open the list
    for (let attempt = 1; ; attempt++) {
      try {
        await this.tapText(option);                // pick the option
        return;
      } catch (error) {
        if (attempt === 5) throw error;
        await new Promise((r) => setTimeout(r, 1000));
        // Before picking, the option only shows inside the open list.
        // 0 matches = the list closed, so open it again. (If the screen can't be
        // read, assume the list is still open.)
        const optionsShowing = await this.text(option).count().catch(() => 1);
        if (optionsShowing === 0) await this.tapText(currentValue).catch(() => {});
      }
    }
  }

  /**
   * Close the on-screen keyboard so it can't cover buttons or boxes.
   *
   * LESSON LEARNED: the Escape key alone didn't close the keyboard on the GitHub
   * Actions emulator, and keyboard.isVisible() can say "no" just after typing even
   * when the keyboard is up. So try three ways, from gentlest to strongest:
   *   1. Mobilewright's keyboard.hide() (does nothing if it's already closed)
   *   2. the Escape key (key 111) with adb
   *   3. if the keyboard is STILL showing, the phone's BACK button.
   *      BACK closes an open keyboard. We only press it when the keyboard is
   *      really up, because otherwise BACK would leave the screen.
   */
  async hideKeyboard() {
    await this.screen.keyboard.hide().catch(() => {}); // fine if it was already closed
    adb('input keyevent 111');
    if (await this.screen.keyboard.isVisible().catch(() => false)) {
      await this.screen.pressButton('BACK');
    }
  }

  /**
   * Name of the screen showing now, e.g. "ConfirmationActivity".
   * Returns '' while the phone is switching screens — that brief gap
   * used to make the checkout test flaky, so callers must expect it.
   */
  currentActivity() {
    const out = adb('dumpsys activity activities | grep -m1 mResumedActivity');
    const match = out.match(/\/\.?([\w.]+)\s/);
    return match ? match[1].split('.').pop() : '';
  }

  /** Check every 0.5s until screen `name` appears; fail after `timeout` ms. */
  async waitForActivity(name, timeout = 15_000) {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      if (this.currentActivity() === name) return;
      await new Promise((r) => setTimeout(r, 500));
    }
    throw new Error(`Expected screen ${name}, but current screen is ${this.currentActivity()}`);
  }
}

module.exports = { BasePage };
