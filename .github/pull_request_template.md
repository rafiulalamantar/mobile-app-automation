<!--
  Thanks for your change! Fill in the parts that apply and delete the rest.
  Lines like this one (between <!-- and -->) are hidden on GitHub.
-->

## What does this change?

<!-- One or two sentences, in plain words. e.g. "Adds a test that removes an item from the cart." -->

## Why?

<!-- The reason: a bug, a new test, a broken locator, an app change... Link the issue if there is one: "Fixes #12" -->

## Type of change

- [ ] 🧪 New or changed **test** (`tests/`)
- [ ] 📄 **Page Object** change (`pages/`)
- [ ] 📋 **Test data** change (`test-data/`)
- [ ] 🎓 **Learning example** (`tests/examples/`)
- [ ] ⚙️ **Config / CI** change (`mobilewright.config.js`, `.github/`)
- [ ] 📱 New **app build** (`apk/`)
- [ ] 📖 **Docs** only (`README.md`)

## How did you test it?

<!-- Tick what you ran on your emulator. Paste the last line, e.g. "55 passed (4.9m)". -->

- [ ] `npm test` (everything)
- [ ] `npm run test:smoke`
- [ ] `npm run test:e2e`
- [ ] `npm run test:examples`
- [ ] Only the file I changed: `npx mobilewright test tests/...`

Result:

```
(paste the result here)
```

## Checklist

- [ ] Tests read like a story, and any new Page Object method has a short comment saying what it does.
- [ ] Locators follow the order **getByTestId → getByRole → getByLabel → getByText** (use `npx mobilewright inspect` to find them).
- [ ] No fixed waits (`setTimeout` / sleep) to "fix" timing. Use `expect(...)`, which waits by itself.
- [ ] Names, prices and other values come from `test-data/`, not typed into the test.
- [ ] New tests have the right tag in their name: `@smoke`, `@e2e` or `@examples`.
- [ ] The README is updated if a command, folder or setup step changed.
- [ ] CI is green. If a test failed on CI only, I checked the screenshots in the `mobilewright-report` download.

## Screenshots (optional)

<!-- For app or UI-related changes, drag a screenshot or the HTML report picture here. -->
