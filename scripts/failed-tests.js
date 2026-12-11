/**
 * Reads a Mobilewright JSON report and prints the tests that FAILED,
 * one per line, as "tests/file.spec.js:line" — the format
 * `npx mobilewright test` accepts to run just those tests.
 *
 * Used by the GitHub Actions workflow to re-run only failed tests.
 *   node scripts/failed-tests.js results.json
 */
const fs = require('fs');
const path = require('path');

const reportFile = process.argv[2] || 'results.json';
if (!fs.existsSync(reportFile)) process.exit(0); // no report = nothing to list

const report = JSON.parse(fs.readFileSync(reportFile, 'utf8'));
const testDir = path.relative(process.cwd(), report.config.rootDir) || '.';
const failed = new Set();

function walk(suite) {
  for (const spec of suite.specs || []) {
    for (const test of spec.tests) {
      // "unexpected" = failed even after retries ("flaky" ones passed in the end)
      if (test.status === 'unexpected') failed.add(`${testDir}/${spec.file}:${spec.line}`);
    }
  }
  (suite.suites || []).forEach(walk);
}
report.suites.forEach(walk);

for (const test of failed) console.log(test);
