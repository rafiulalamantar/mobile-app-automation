# 📱 Mobile App Automation — a beginner's project

[![Mobilewright tests](https://github.com/rafiulalamantar/mobile-app-automation/actions/workflows/mobilewright.yml/badge.svg?branch=main)](https://github.com/rafiulalamantar/mobile-app-automation/actions/workflows/mobilewright.yml)

This project contains **robot tests** for a small Android shopping app called **QA Shop**.

Instead of a person tapping through the app by hand to check that it works, a small
program does the tapping, typing and checking for you, in about 30 seconds per test.
That program is called an **automated test**.

> **No coding experience?** That's fine. Start with [What is happening?](#-what-is-happening-in-plain-english),
> then read one test file. The tests are written to read like a story.

---

## 📖 Contents

1. [What is happening, in plain English](#-what-is-happening-in-plain-english)
2. [The app we are testing](#-the-app-we-are-testing)
3. [Words you'll see (glossary)](#-words-youll-see-glossary)
4. [What's in each folder](#-whats-in-each-folder)
5. [Setup (one time only)](#-setup-one-time-only)
6. [Running the tests](#-running-the-tests)
7. [Reading the results](#-reading-the-results)
8. [How one test works, line by line](#-how-one-test-works-line-by-line)
9. [Write your first test (exercise)](#-write-your-first-test-exercise)
10. [How to find a locator (with the Inspector)](#-how-to-find-a-locator-with-the-inspector)
11. [Learn Mobilewright with examples](#-learn-mobilewright-with-examples)
12. [Settings you can change (config)](#-settings-you-can-change-config)
13. [Running the tests on GitHub (CI)](#-running-the-tests-on-github-ci)
14. [Windows, Docker and cloud phones](#-windows-docker-and-cloud-phones)
15. [When something goes wrong](#-when-something-goes-wrong)
16. [Lessons learned in this project](#-lessons-learned-in-this-project)

---

## 🤖 What is happening, in plain English

When you run a test, this happens on your screen:

```
 You type:  npm test
     │
     ▼
 The test runner (Mobilewright) starts
     │
     ▼
 It opens the QA Shop app on the Android emulator (a phone on your computer)
     │
     ▼
 It taps buttons and types text, just like a person would
     │
     ▼
 After each step it CHECKS: "Is the right thing on screen?"
     │
     ├── Yes, every check passed  →  ✅ PASSED
     └── Something was wrong      →  ❌ FAILED (it tells you what and where)
```

You can watch the emulator while the test runs and see the robot "using" the app.

---

## 🛒 The app we are testing

**QA Shop** (`com.qademo.qashop`) is a practice app made for learning testing.
A customer goes through 5 screens:

| # | Screen | What the customer does |
|---|--------|------------------------|
| 1 | **Home**: "Tell us about yourself" | Fills in name, email, country and so on, then taps **SUBMIT** and **SHOP NOW** |
| 2 | **Products** | Taps **ADD** on products, then the 🛒 cart icon |
| 3 | **My Cart** | Changes quantities with **+** / **−**, taps **PROCEED TO CHECKOUT** |
| 4 | **Checkout** | Types an address, picks payment, enters a coupon, taps **PLACE ORDER** |
| 5 | **Confirmation** | Sees "Order Placed Successfully!" and an order ID like `QA-CP4T69OO` |

**Coupons that work:** `QA20` (20% off) and `RAHUL10` (10% off).

---

## 📚 Words you'll see (glossary)

| Word | Meaning |
|------|---------|
| **Automated test** | A small program that uses the app and checks the result. |
| **Emulator** | A pretend Android phone that runs in a window on your computer. |
| **Mobilewright** | The tool that controls the phone (taps, types, reads the screen). Very similar to *Playwright*, which does the same thing for websites. |
| **Test runner** | The program that finds your tests, runs them, and reports pass or fail. Here that's Mobilewright. |
| **Locator** | "How to find something on screen", e.g. *the button with the text SUBMIT*. |
| **Assertion / `expect`** | A check. `expect(total).toHaveText('Total: $79.99')` means *"I expect the total to say $79.99, and if it doesn't, fail the test."* |
| **Page Object (POM)** | One file per app screen that lists that screen's buttons and actions. Tests call `cartPage.proceedToCheckout()` instead of repeating tap-this-tap-that. |
| **Fixture** | Something prepared for a test before it starts, like a waiter setting the table. Here it hands each test ready-to-use pages and restarts the app. |
| **Test data** | The values we type in (names, addresses) and expect to see (prices), kept in one place. |
| **Smoke test** | A quick, basic "does it even work?" check. Tagged `@smoke`. |
| **End-to-end (e2e) test** | A test that goes through the *whole* journey, first screen to last. Tagged `@e2e`. |
| **Flaky test** | A test that passes sometimes and fails other times without any change. Usually a timing problem. |
| **adb** | *Android Debug Bridge*, a command-line tool your computer uses to talk to the Android phone. |
| **Activity** | Android's word for "one screen", e.g. `CartActivity`. |
| **`async` / `await`** | Means *wait for this step to finish before the next one*. The phone needs time to react, so almost every line starts with `await`. |

---

## 🗂 What's in each folder

```
mobile-app-automation/
│
├── tests/                    ← 🧪 THE TESTS. Start reading here.
│   ├── profile.spec.js           Home screen form (2 quick @smoke tests)
│   ├── cart.spec.js              Adding products, changing quantity (2 tests)
│   ├── checkout.e2e.spec.js      A full order, start to finish (1 @e2e test)
│   └── examples/             ← 🎓 One file per Mobilewright topic, for learning (@examples)
│
├── pages/                    ← 📄 ONE FILE PER APP SCREEN ("Page Objects")
│   ├── BasePage.js               Shared tools every screen uses
│   ├── HomePage.js               Screen 1: profile form
│   ├── ProductsPage.js           Screen 2: product list
│   ├── CartPage.js               Screen 3: cart
│   ├── CheckoutPage.js           Screen 4: checkout
│   ├── ConfirmationPage.js       Screen 5: order placed
│   └── index.js                  Lets other files import all pages at once
│
├── test-data/                ← 📋 VALUES THE TESTS USE
│   ├── users.js                  The pretend customer and delivery address
│   └── products.js               Product names, prices, coupon codes
│
├── fixtures/
│   └── pages.fixture.js      ← 🍽 Prepares the pages for each test and restarts the app
│
├── apk/                      ← 📱 Put the app's .apk here; the tests install it for you
├── .github/
│   ├── workflows/mobilewright.yml  ← ☁️ Runs the tests on GitHub Actions (CI)
│   ├── pull_request_template.md    ← 📝 The form a new pull request starts with
│   └── ISSUE_TEMPLATE/             ← 🐞 Forms for reporting a bug or a new test idea
├── scripts/
│   └── failed-tests.js       ← Lists failed tests so CI can re-run only those
├── mobilewright.config.js    ← ⚙️ Settings: which app, which platform, time limits
├── package.json              ← 📦 Project info and shortcut commands (npm run ...)
│
├── mobilewright-report/      ← 📊 Created after a run: the results web page
└── test-results/             ← 🔍 Created when a test fails: details to help you debug
```

**How the pieces fit together:**

```
  tests/*.spec.js        "WHAT to test"   (the story: fill form, add item, check total)
        │ uses
        ▼
  pages/*.js             "HOW to do it"   (which button to tap, which box to type in)
        │ uses
        ▼
  test-data/*.js         "WITH WHAT"      (name = Rafiul, Headphones cost $79.99)
```

If the app's **design** changes (a button gets renamed), you fix **one** page file and
every test keeps working. That's the main reason to use Page Objects.

---

## 🛠 Setup (one time only)

You need 3 things on your computer.

### 1. Node.js (runs the test code)

- Download the **LTS** version from <https://nodejs.org> and install it.
- Check it worked. Open **Terminal** (Mac) or **Command Prompt** (Windows) and type:
  ```bash
  node -v
  ```
  You should see a version number like `v22.x.x`.

### 2. Android Studio (gives you the emulator and `adb`)

1. Download from <https://developer.android.com/studio> and install.
2. Open Android Studio → **More Actions** → **Virtual Device Manager** → **Create device**.
   Pick any phone (e.g. *Pixel 7*), choose a system image, and finish.
3. Press ▶ next to your new device to start the emulator.
4. Make `adb` available in Terminal. On a Mac, add this line to the file `~/.zshrc`,
   then open a new Terminal window:
   ```bash
   export PATH="$PATH:$HOME/Library/Android/sdk/platform-tools"
   ```
5. Check it. With the emulator running, type:
   ```bash
   adb devices
   ```
   You should see something like `emulator-5554   device`.

### 3. The QA Shop app and this project

1. Get the QA Shop app onto the emulator. You need the `.apk` file (from your course).
   Pick **one** of these — the tests install it for you each run, so you never have to
   type the file's path into the code:

   - **Easiest:** put the `.apk` in the `apk` folder of this project
     (e.g. `apk/app-debug.apk` — any file name is fine). The tests find it there by themselves.
   - **Keep it anywhere:** tell the tests where the file is with `APK_PATH`:
     ```bash
     APK_PATH=~/Downloads/qashop.apk npm test
     ```
     The path can be a full path, or start from this project folder (e.g. `APK_PATH=builds/qashop.apk`).
     If you set `APK_PATH`, it wins over the `apk` folder. If the file isn't there, the
     run stops straight away and tells you the path it looked for.
   - **Install it yourself once:** drag and drop the `.apk` onto the emulator window, or run
     `adb install path/to/qashop.apk`. With no `.apk` in the `apk` folder and no `APK_PATH`, the tests
     just use the app already on the emulator.

   Tip: to avoid typing `APK_PATH=...` every time, add this line to `~/.zshrc`
   and open a new Terminal window:
   ```bash
   export APK_PATH="$HOME/Downloads/qashop.apk"
   ```
2. In Terminal, go into this project folder and install the test tools:
   ```bash
   cd mobile-app-automation
   npm install
   ```
3. Optional: ask Mobilewright to check that everything is ready:
   ```bash
   npm run doctor
   ```

---

## ▶️ Running the tests

**Make sure the emulator is running first.** Then, in the project folder:

| What you want | Type this |
|---------------|-----------|
| Run **all** tests | `npm test` |
| Run only the quick **smoke** tests | `npm run test:smoke` |
| Run only the full **order** test | `npm run test:e2e` |
| Run **one file** | `npx mobilewright test tests/cart.spec.js` |
| Run tests whose name contains some words | `npx mobilewright test --grep "quantity"` |
| Run only the **learning examples** | `npm run test:examples` |
| Skip the examples (only the real tests) | `npx mobilewright test --grep-invert @examples` |
| See **which** tests would run, without running them | `npm run test:list` |
| Stop at the **first** failure | `npx mobilewright test -x` |
| Retry failed tests up to 2 times | `npx mobilewright test --retries=2` |
| Hunt a **flaky** test (run each test 10 times) | `npm run test:flaky-hunt -- tests/cart.spec.js` |
| Show Mobilewright's **debug logs** | `npm run test:debug` |
| Open the **results report** | `npm run report` |
| List connected phones/emulators | `npm run devices` |
| Find the best **locator** for any element (opens a browser) | `npm run inspect` |
| **Record** your taps and turn them into test code | `npm run codegen` |
| Save a **screenshot** of the emulator as `screenshot.png` | `npm run screenshot` |
| Check your computer is set up correctly | `npm run doctor` |

Anything after `--` is passed to Mobilewright, e.g. `npm test -- --grep "quantity"`.

The 5 real tests take about 1.5 minutes. With the learning examples (`npm test` runs both), expect about 5–6 minutes.

---

## 📊 Reading the results

In the Terminal, a good run ends like this:

```
  5 passed (1.4m)
```

A failed run shows **what** went wrong and **where**:

```
  1) tests/checkout.e2e.spec.js › End-to-end order › user places an order with QA20 coupon @e2e

    Error: Order not placed: Delivery address is empty (typing into the box did not work)

      at CheckoutPage.placeOrder (pages/CheckoutPage.js:93)
      at tests/checkout.e2e.spec.js:41
```

How to read that:

- **Line 1:** which test failed.
- **`Error:`** what went wrong, in words.
- **`at ...`** the file and line number. The last `at` line is usually the test step that failed.

For a friendlier view, run `npm run report`. It opens a web page listing every test
with ✅ or ❌, how long each took, and the error details.

---

## 🔬 How one test works, line by line

Here is a real test from `tests/cart.spec.js`:

```js
test('added product shows in cart with correct total', async ({ productsPage, cartPage }) => {
  await productsPage.addToCart(P.HEADPHONES);
  await productsPage.openCart();

  await cartPage.expectLoaded();
  await cartPage.expectItemInCart(P.HEADPHONES);
  await cartPage.expectTotal(P.HEADPHONES.price);
});
```

| Line | In plain English |
|------|------------------|
| `test('added product shows ...', ...)` | A test whose name describes what it checks. |
| `async ({ productsPage, cartPage })` | "Give me the Products and Cart pages." The fixture prepares them. |
| `addToCart(P.HEADPHONES)` | Tap **ADD** next to *Wireless Headphones*. |
| `openCart()` | Tap the 🛒 icon. |
| `expectLoaded()` | ✔ Check we're on "My Cart". |
| `expectItemInCart(P.HEADPHONES)` | ✔ Check *Wireless Headphones* is listed. |
| `expectTotal(P.HEADPHONES.price)` | ✔ Check it says **Total: $79.99**. |

Before this test runs, a `beforeEach` block at the top of the file has already filled in the
profile form and tapped SHOP NOW, so the test starts on the Products screen.

Want to see *how* `addToCart` taps the button? Open `pages/ProductsPage.js` and find `addToCart`.

---

## ✍️ Write your first test (exercise)

**Goal:** check that the `RAHUL10` coupon shows "10% off".

1. Create a new file `tests/coupon.spec.js`.
2. Paste this in and read the comments:

   ```js
   const { test } = require('../fixtures/pages.fixture');
   const { validUser, delivery } = require('../test-data/users');
   const P = require('../test-data/products');
   const { COUPONS } = require('../test-data/products');

   test('RAHUL10 gives 10% off', async ({ homePage, productsPage, cartPage, checkoutPage }) => {
     // Get to the checkout screen with one product
     await homePage.completeProfile(validUser);
     await homePage.goToShop();
     await productsPage.addToCart(P.BACKPACK);
     await productsPage.openCart();
     await cartPage.proceedToCheckout();

     // Apply the coupon and check it worked
     await checkoutPage.fillDelivery(delivery);
     await checkoutPage.applyCoupon('RAHUL10');
     await checkoutPage.expectCouponApplied(COUPONS.RAHUL10);

     // Backpack is $45.00, minus 10% = $40.50
     await checkoutPage.expectGrandTotal(P.BACKPACK.price * 0.9);
   });
   ```

3. Run only your new file:
   ```bash
   npx mobilewright test tests/coupon.spec.js
   ```

**More ideas to try:**
- Add 2 products, remove one with `cartPage.removeItem(0)`, and check the new total.
- Remove every product and check `cartPage.expectEmpty()`.
- Pay with `'Credit Card'` using `checkoutPage.selectPayment('Credit Card')`.
- Place an order, then `confirmationPage.cancelOrder()`.

**Tip, finding the right words for a locator:** use the Inspector. See
[How to find a locator](#-how-to-find-a-locator-with-the-inspector).

---

## 🔎 How to find a locator (with the Inspector)

A test can only tap a button if it knows how to **find** it. The words you see on screen
are not always enough: an icon has no words, and "ADD" appears 8 times. The **Inspector**
shows you exactly how Mobilewright sees each element and suggests the best locator.

**1. Start the emulator and open the app** on the screen you want to test
(e.g. the Products screen).

**2. Start the Inspector** in the project folder:

```bash
npx mobilewright inspect          # or: npm run inspect
```

The Terminal prints `Mobilewright Inspector running at http://127.0.0.1:4621` and your
browser opens that page. (If it doesn't, copy the address into the browser yourself.)
Port 4621 busy? Use another one: `npx mobilewright inspect --port 8080`.

**3. Pick your device** in the drop-down at the top (e.g. *Pixel 7a API 31 (android,
emulator)*). A live picture of the phone screen appears.

**4. Click the element** you want, on the picture. The side panel shows:

- **Locator Strategies:** the recommended locator first, e.g.
  `getByTestId('btn_add_to_cart')` or `getByLabel('Cart')`. Click
  **+N more** to see other ways to find the same element.
- **Properties:** what the phone reports about the element: its type
  (`android.widget.Button`), text, resource-id, label, and whether it's enabled or checked.

**5. Copy the locator** and use it in your test or page file:

```js
await screen.getByLabel('Cart').tap();
await expect(screen.getByTestId('tv_cart_total')).toHaveText('Total: $79.99');
```

**6. The phone changed screen?** Click **Refresh**, or switch on **Auto-refresh**
(every 1 second to 1 minute) so the picture follows the app.

**7. Stop the Inspector** with **Ctrl + C** in the Terminal.

**Which locator should I pick?** The Inspector suggests them in this order, and so should you:

| Order | Locator | Why | QA Shop example |
|-------|---------|-----|-----------------|
| 1 | `getByTestId` | The developer's ID. Doesn't change when the words or language change. | `getByTestId('et_full_name')` |
| 2 | `getByRole` | The kind of element plus its name. | `getByRole('button', { name: 'SUBMIT' })` |
| 3 | `getByLabel` | A hidden label, used for icons without words. | `getByLabel('Cart')` |
| 4 | `getByText` | The words on screen. Easy to read, but breaks if the words change. | `getByText('PROCEED TO CHECKOUT')` |

**A "dup" badge** means that locator matches **more than one** element. For example,
`getByTestId('btn_add_to_cart')` matches every product's ADD button. Make it unique:

```js
screen.getByText('ADD').nth(1)                                        // by position (2nd product)
screen.getByLabel('product_Smart Watch').getByRole('button')          // inside one product card
screen.getByTestId('card_product').filter({ hasText: 'Smart Watch' }) // the card that says "Smart Watch"
```

**Even faster: record a test.** `npx mobilewright codegen` (or `npm run codegen`) opens a
similar page. Tap around the app on the picture, and it writes the test code for you. Use
it to learn, then tidy the code into the Page Objects.

---

## 🎓 Learn Mobilewright with examples

The folder `tests/examples/` has a small, working example of **every feature** shown in the
[Mobilewright docs](https://mobilewright.dev/docs/), written for the QA Shop app. Each test
does one thing and its name says what it shows. Read them in order:

| File | What you learn | Docs page |
|------|----------------|-----------|
| `01-locators.spec.js` | How to **find** things: `getByText`, `getByPlaceholder`, `getByTestId`, `getByRole`, `getByType`, `getByLabel`, `first/last/nth/count/all`, looking inside another element, `filter`, `and/or` | [Locators](https://mobilewright.dev/docs/guides/locators) |
| `02-actions.spec.js` | How to **do** things: `fill`, `clear`, `tap`, `check/uncheck`, dropdowns, `doubleTap`, `longPress`, swiping, scrolling, the BACK button, the keyboard, screenshots | [Writing tests](https://mobilewright.dev/docs/getting-started/writing-tests) |
| `03-assertions.spec.js` | How to **check** things: `toBeVisible`, `toHaveText`, `toHaveValue`, `toHaveCount`, `not`, timeouts, plain values, `resolves/rejects`, `expect.poll`, `expect.soft` | [Assertions](https://mobilewright.dev/docs/guides/assertions) |
| `04-device.spec.js` | How to control the **phone**: open/close/reset the app, which apps are installed, screen size, rotating, location, recording a video, installing an `.apk`, opening a link | [Writing tests](https://mobilewright.dev/docs/getting-started/writing-tests) |
| `05-test-structure.spec.js` | How to **organise** tests: groups, before/after hooks, named steps, tags, settings from the terminal, skipping, more time, retries, report attachments, serial groups | [Retries](https://mobilewright.dev/docs/test/retries), [Timeouts](https://mobilewright.dev/docs/test/timeouts) |

Run them all with `npm run test:examples`, or one file with
`npx mobilewright test tests/examples/02-actions.spec.js`.

**Try this:** break one line on purpose (change `'SUBMIT'` to `'SUBMITT'`), run the file,
and read the error. Then fix it. Reading errors is the most useful skill in testing.

The **real** tests (`profile`, `cart`, `checkout`) use the same features, but hide them
inside the Page Objects in `pages/`. The examples show each feature on its own.

---

## ⚙️ Settings you can change (config)

All settings live in `mobilewright.config.js`. Lines starting with `//` are switched off;
remove the `//` to switch one on.

**Which app gets installed** (see [Setup step 3](#3-the-qa-shop-app-and-this-project)):
`APK_PATH` if you set it, otherwise the first `.apk` in `apk/`, otherwise nothing.

**Time limits.** If something takes longer than this, the test fails:

| Setting | Default here | What it limits |
|---------|--------------|----------------|
| `timeout` | 90 seconds | one whole test |
| `expect.timeout` | 5 seconds | each `expect(...)` check |
| `use.actionTimeout` | 5 seconds | each `tap`, `fill`... waiting for its element |
| `use.appLaunchTimeout` | 20 seconds | opening the app |
| `use.installTimeout` | 2 minutes | installing the `.apk` |
| `globalTimeout` | off | the whole run |

You can also change one test (`test.setTimeout(120_000)`) or one check
(`toBeVisible({ timeout: 10_000 })`). See `tests/examples/05-test-structure.spec.js`.

**Retries.** `retries: process.env.CI ? 2 : 0` means: on a CI server (like GitHub
Actions), try a failed test 2 more times; on your laptop, don't. A test that passes only on
a retry is marked **flaky** in the report. Fix it, don't hide it.

**Workers.** `workers: 1` runs one test at a time. Each worker needs **its own** phone, so
more workers only help when you have more emulators or a cloud device service.

**Projects** run the same tests on different phones. See the commented-out `projects`
block in the config, then use `npx mobilewright test --project=pixel`.

---

## ☁️ Running the tests on GitHub (CI)

**CI** ("continuous integration") means a computer in the cloud runs your tests
automatically every time you push code, so nobody forgets to.

The file `.github/workflows/mobilewright.yml` tells GitHub Actions to:

1. start a Linux machine and install the test tools (`npm ci`),
2. start an Android emulator on it,
3. install the app from `apk/` and run all the tests,
4. save the HTML report, even if tests failed.

It runs on every push to `main`, on every pull request, and when you click
**Run workflow** on the repository's **Actions** tab.

The **badge** at the top of this README shows the result of the latest run on `main`:
green **passing** or red **failing**. Click it to open the runs.

**CI status:** ✅ passing. All 55 tests (5 real tests + 50 learning examples) passed on
`main` on 2026-12-11 in 6.6 minutes
([run 48880296520](https://github.com/rafiulalamantar/mobile-app-automation/actions/runs/48880296520)).
The badge always shows the newest result.

**Run only the failed tests.** A full run takes about 15 minutes. After a run with
failures, its summary page lists the failed tests and its **run ID** (the number at the
end of the run's web address). To run just those again:

1. Open the **Actions** tab → **Mobilewright tests** → **Run workflow**.
2. Put the run ID in **rerun_failed_from** and click **Run workflow**.

You can also type test files or `file:line` into the **tests** box instead, for example
`tests/checkout.e2e.spec.js` or `tests/cart.spec.js:19`. Leave both boxes empty to run
everything. Pushes to `main` and pull requests always run every test.

With the GitHub CLI (`gh`) you can do the same from the Terminal:

```bash
gh workflow run mobilewright.yml -f rerun_failed_from=48879382015
gh workflow run mobilewright.yml -f tests="tests/checkout.e2e.spec.js"
```

**Pull requests.** When you open a pull request on GitHub, its description starts with a
short form (from `.github/pull_request_template.md`): what changed, why, how you tested it,
and a checklist. Fill it in so the reviewer knows what to look at.

**Issues.** On the **Issues** tab, **New issue** offers two short forms:
**🐞 A test is failing or broken** (asks for the test, the error, and where it fails) and
**🧪 Idea for a new test** (the steps a person would follow, and what should happen).
They live in `.github/ISSUE_TEMPLATE/`.

**Important:** GitHub can only install the app if the `.apk` is **in the repository**.
Commit the file in `apk/`, or the run stops with "No .apk in apk/".

**To read the results:** open the run on the **Actions** tab, download
`mobilewright-report` at the bottom, unzip it, then run:

```bash
npx mobilewright show-report ./path/to/mobilewright-report
```

**Faster runs (sharding).** With many tests, you can split them across several machines:
`npx mobilewright test --shard=1/3` runs the first third, `--shard=2/3` the second, and so
on. See the [sharding docs](https://mobilewright.dev/docs/test/sharding). With 5 real tests,
this project doesn't need it yet.

---

## 🪟 Windows, Docker and cloud phones

### Setting up on Windows

From the [Windows guide](https://mobilewright.dev/docs/getting-started/windows). Open
**PowerShell as Administrator** and run:

```powershell
winget install OpenJS.NodeJS.LTS
winget install Microsoft.OpenJDK.17
winget install Google.AndroidStudio
```

Then open Android Studio once, let it download the SDK, and create an emulator.

Tell Windows where Java and the Android SDK are (still as Administrator):

```powershell
$jdk = Get-ChildItem "C:\Program Files\Microsoft" -Directory -Filter "jdk-17*" | Select-Object -First 1
[Environment]::SetEnvironmentVariable("JAVA_HOME", $jdk.FullName, "Machine")

$sdk = "$env:LOCALAPPDATA\Android\Sdk"
[Environment]::SetEnvironmentVariable("ANDROID_HOME", $sdk, "Machine")
$path = [Environment]::GetEnvironmentVariable("Path", "Machine")
[Environment]::SetEnvironmentVariable("Path", "$path;$sdk\platform-tools;$sdk\emulator", "Machine")
```

For a fast emulator, switch on the Windows Hypervisor Platform, then **restart**:

```powershell
Enable-WindowsOptionalFeature -Online -FeatureName HypervisorPlatform -All
```

Open a **new** PowerShell window and check everything:

```powershell
npx mobilewright doctor --category android
npx mobilewright devices
```

**Commands are a little different on Windows.** Setting a value for one command:

```powershell
$env:APK_PATH = "C:\Users\you\Downloads\qashop.apk"; npm test
$env:DEBUG = "mw:*"; npx mobilewright test   # instead of npm run test:debug
```

### Running in Docker (no Node or Android SDK on your computer)

From the [Docker guide](https://mobilewright.dev/docs/guides/docker). The emulator still runs
on your computer; Docker only runs the test tools and talks to the emulator through `adb`.

```bash
# Check the setup (on Linux, add: --add-host=host.docker.internal:host-gateway)
docker run --rm ghcr.io/mobile-next/mobilewright doctor

# Run this project's tests from inside the project folder
docker run --rm -v "$(pwd):/home/mwuser" ghcr.io/mobile-next/mobilewright test
```

### Cloud phones (no emulator at all)

From the [cloud providers guide](https://mobilewright.dev/docs/cloud-providers). Services
like Mobile Next, BrowserStack, Sauce Labs and TestingBot lend you real phones over the
internet. Only the **driver** in `mobilewright.config.js` changes; the tests stay the same.
For example, with [Mobile Next](https://mobilewright.dev/docs/cloud-providers/mobile-next-cloud):

```js
import { MobileNextDriver } from '@mobilewright/driver-mobilenext';  // add at the top

// inside defineConfig({ ... }):
driver: new MobileNextDriver(),   // reads your key from MOBILENEXT_API_KEY
deviceType: 'real',               // a real phone, not an emulator
workers: 4,                       // 4 phones at once = about 4x faster
```

```bash
MOBILENEXT_API_KEY=your-key npx mobilewright test
```

These services cost money and need an account. You don't need one for this project.

---

## 🧯 When something goes wrong

| You see | What it means / what to do |
|---------|----------------------------|
| `no devices found` / `adb: command not found` | The emulator isn't running, or `adb` isn't set up. See [Setup step 2](#2-android-studio-gives-you-the-emulator-and-adb). Check with `adb devices`. |
| The app doesn't open | QA Shop isn't installed on this emulator. See [Setup step 3](#3-the-qa-shop-app-and-this-project). |
| `Timeout ... waiting for ... toBeVisible` | The test looked for something that never appeared. Either the app showed a different screen, or the text in the locator doesn't match exactly (spelling, capitals, spaces). |
| `Expected "Total: $79.99", received "Total: $159.98"` | The app works, but the result is different from what the test expected. Check the test data and whether the cart was empty at the start. |
| Taps land in the wrong place | The keyboard or a pop-up message may be covering the button. Use `hideKeyboard()` before tapping. |
| A test passes sometimes and fails other times | A **flaky** test, usually timing. See the lesson below. |
| Can't find the right locator | Run `npx mobilewright inspect` and click the element. See [How to find a locator](#-how-to-find-a-locator-with-the-inspector). |
| The Inspector says "No devices found" | The emulator isn't running yet. Start it, then click **Refresh**. |
| Not sure your computer is set up right | Run `npm run doctor` (or `npx mobilewright doctor --category android` for Android checks only). |
| You want to see what Mobilewright is doing | Run `npm run test:debug` to print its debug logs. |
| Something else | Open `npm run report`, or the `error-context.md` file inside `test-results/`. They show the screen contents at the moment of failure. |

---

## 💡 Lessons learned in this project

Real bugs we found and fixed while building these tests. Good to know as a tester:

1. **A test must actually do the step it checks.**
   The full-order test once checked for "Order Placed Successfully!" but never tapped
   **PLACE ORDER**. It failed every time, and the fix was one missing line. When a test
   fails, first read it like a story and make sure every step is there.

2. **Flaky tests are usually about timing.**
   After the fix above, the test passed *sometimes*. The app was fine. Our helper that
   asks *"which screen is showing?"* crashed during the split second while the phone was
   **switching** screens, because at that moment no screen is in front. The fix was to
   treat that moment as "not there yet, look again" (see `currentActivity()` in
   `pages/BasePage.js`). Running the test 5 times in a row is a simple way to prove a
   flaky test is really fixed.

3. **Pop-ups and keyboards can cover buttons.**
   After applying a coupon, the app shows a small message ("Coupon applied — 20% off!")
   right on top of the PLACE ORDER button, and the on-screen keyboard can hide buttons too.
   That's why the page files call `hideKeyboard()` before important taps.

4. **The same word appears in many places.**
   Every product has an "ADD" button, so "tap ADD" is ambiguous. We pick the button by its
   **position** instead (`.nth(...)`). See the comment at the top of `pages/ProductsPage.js`.

5. **Look-alike characters.**
   The cart's minus button uses `−` (a real minus sign), not `-` (the hyphen key).
   A locator with the wrong one never finds the button.

6. **Passing on your laptop doesn't mean passing everywhere.**
   The first run on GitHub Actions failed tests that always passed locally. The cloud
   emulator is slower and has a different keyboard. The Escape key didn't close its
   keyboard, which then covered the Coupon box. And reading the screen sometimes failed
   while a dropdown list was popping open. The fixes are in `pages/BasePage.js`:
   `hideKeyboard()` now tries three ways to close the keyboard (the last one is the BACK
   button, pressed only if the keyboard is still up), and `selectFromSpinner()` waits and
   tries again. (We also tried telling the emulator a real keyboard was plugged in. That
   hid the on-screen keyboard, but then Mobilewright couldn't type at all, so we undid it.) Screenshots in the CI report showed exactly what happened.

---

Happy testing! 🎉
