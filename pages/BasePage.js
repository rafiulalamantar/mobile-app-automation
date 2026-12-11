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

  /** Pick from a dropdown: tap its current value, then tap the option. */
  async selectFromSpinner(currentValue, option) {
    await this.tapText(currentValue);
    await this.tapText(option);
  }

  /** Close the keyboard so it can't cover buttons (sends Escape, key 111). */
  async hideKeyboard() {
    adb('input keyevent 111');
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
