# 📱 Mobile App Automation — a beginner's project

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
10. [When something goes wrong](#-when-something-goes-wrong)
11. [Lessons learned in this project](#-lessons-learned-in-this-project)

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
│   └── checkout.e2e.spec.js      A full order, start to finish (1 @e2e test)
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
| Open the **results report** | `npm run report` |
| List connected phones/emulators | `npm run devices` |

The whole suite (5 tests) takes about 1.5 minutes.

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

**Tip, finding the right words for a locator:** run `npx mobilewright inspect`.
It opens a browser view of the phone screen, and you can click any element to see its text
and label. Or run `npx mobilewright codegen`, tap around the app, and it writes test code for you.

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

---

Happy testing! 🎉
