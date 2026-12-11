// @ts-check
/**
 * ============================================================
 *  Settings for the test runner
 * ============================================================
 */
import { defineConfig } from 'mobilewright';
import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const projectDir = __dirname; // this project folder

/**
 * Which .apk to install before the tests (none = use the app already on the phone).
 *   1. APK_PATH, if set:   APK_PATH=~/Downloads/qashop.apk npm test
 *      (absolute, or relative to this project folder)
 *   2. otherwise, the first .apk in the project's apk/ folder (e.g. apk/app-debug.apk)
 */
function findApk() {
  if (process.env.APK_PATH) {
    const apk = resolve(projectDir, process.env.APK_PATH.replace(/^~(?=\/)/, process.env.HOME ?? '~'));
    if (!existsSync(apk)) throw new Error(`APK_PATH points to a missing file: ${apk}`);
    return apk;
  }
  const apkDir = resolve(projectDir, 'apk');
  const apk = existsSync(apkDir) && readdirSync(apkDir).find((f) => f.endsWith('.apk'));
  return apk ? resolve(apkDir, apk) : undefined;
}

const apk = findApk();

export default defineConfig({
  testDir: './tests',             // where the test files live
  platform: 'android',            // we test on an Android phone / emulator
  bundleId: 'com.qademo.qashop',  // which app to open (the app's unique ID)
  ...(apk && { installApps: apk }), // install this build first, if we found one
  timeout: 90_000,                // a single test may take at most 90 seconds
  reporter: [['html', { open: 'never' }]], // make a web-page report after each run
  use: {
    installTimeout: 120_000,      // installing the .apk may take up to 2 minutes (default is 1)
  },
});
