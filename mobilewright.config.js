// @ts-check
/**
 * ============================================================
 *  Settings for the test runner
 * ============================================================
 */
import { defineConfig } from 'mobilewright';
import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

// this project folder (__dirname is missing when some CLI commands load the config as an ES module)
const projectDir = typeof __dirname === 'string' ? __dirname : process.cwd();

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
  // ---- WHERE the tests are and WHICH app to test ----
  testDir: './tests',             // where the test files live
  platform: 'android',            // we test on an Android phone / emulator
  bundleId: 'com.qademo.qashop',  // which app to open (the app's unique ID)
  ...(apk && { installApps: apk }), // install this build first, if we found one
  // deviceName: /Pixel/,         // pick an emulator by name (see: npm run devices)
  // deviceId: 'emulator-5554',   // ...or by its exact ID

  // ---- HOW the tests run ----
  workers: 1,                     // one emulator = one test at a time (each worker needs its own phone)
  retries: process.env.CI ? 2 : 0, // on a CI server try a failed test 2 more times; on your laptop, don't
  // fullyParallel: true,         // with several phones, spread single tests across them
  // failOnFlakyTests: true,      // treat "failed, then passed on retry" as a failure

  // ---- TIMEOUTS (how long to wait before giving up) ----
  timeout: 90_000,                // a single test may take at most 90 seconds (default 30)
  // globalTimeout: 30 * 60_000,  // the WHOLE run may take at most 30 minutes
  expect: {
    timeout: 5_000,               // expect(...) keeps re-checking for up to 5 seconds
  },
  use: {
    actionTimeout: 5_000,         // tap / fill wait up to 5 seconds for the element
    appLaunchTimeout: 20_000,     // opening the app may take up to 20 seconds
    installTimeout: 120_000,      // installing the .apk may take up to 2 minutes (default is 1)
  },

  // ---- REPORTS ----
  reporter: [['html', { open: 'never' }]], // make a web-page report after each run (npm run report)
  // reporter: process.env.CI ? 'blob' : 'html', // for sharded CI runs, then: npx mobilewright merge-reports

  // ---- PROJECTS: run the same tests on different phones/settings ----
  // projects: [
  //   { name: 'pixel', use: { deviceName: /Pixel/ } },
  //   { name: 'tablet', use: { deviceName: /Tablet/ } },
  // ],
  // Then: npx mobilewright test --project=pixel
});
