# Exercise 5 · Version 3

Follow the [original accessibility task](../README.md), sharing its starter
and commands, with these Version 3 clarifications:

- Automated scans detect only some accessibility issues. Do **not** rely on
  the older guide's unscoped “30–40%” estimate. Complement the scan with
  keyboard and manual review; no passing scan establishes full compliance.
- Ask for the defect report in plain language using your saved findings and
  actual fix/re-test evidence; no `/doc` command is required.
- In pairs, the driver runs the scan and the reviewer captures evidence.
  Swap after the first fix/re-test. Each learner saves a report and working
  changes in their own fork.
- Pause and ask the host for setup/network failures or unexpected edits;
  do not disable certificate checks or broaden permissions.

## Complete and challenge the keyboard test

In `starter/tests/accessibility.test.ts`, find the test named
`interactive elements are keyboard-accessible`. After the diagnostic/fix
loop, complete its TODO by enabling the strict
`assert.equal(results.violations.length, 0, ...)` assertion. Do not leave a
logging-only, skipped or empty test and treat it as keyboard evidence.
Keep the separate manual Tab/Enter checks: axe cannot prove all keyboard use.

Check that the assertion can fail, using an isolated local copy of the starter
under the ignored `.course-examples/exercise-5/` folder. Copy its package file,
tests and app, but not dependencies or test output. Do not change or overwrite
your working exercise to run this probe.

1. In the copy only, with the strict assertion enabled, temporarily use this
   harmless `app/index.html` fixture:

   ```html
   <!doctype html>
   <html lang="en">
     <head><title>Keyboard assertion probe</title></head>
     <body><main><button type="button">Continue</button></main></body>
   </html>
   ```

2. From that copied starter directory run:

   ```bash
   node --import tsx --test --test-name-pattern="interactive elements are keyboard-accessible" tests/accessibility.test.ts
   ```

   The selected keyboard test should pass. Other tests are outside this
   targeted probe; do not skip them in your submitted suite.
3. In the copied fixture only, replace the button with
   `<button type="button">Continue <a href="#details">Details</a></button>`.
   Repeat the command: the `nested-interactive` violation must make the
   assertion fail with a non-zero exit. If it stays green, inspect the
   assertion, test selection and fixture path with the host.
4. Restore the simple button in the copy and confirm the test passes again.
   Keep the probe's before/fault/after evidence. Return to your real starter,
   run its complete suite and manually check keyboard interaction there.
   Do not submit the probe fixture as the accessibility fix.

Run `npm run check:exercise -- 5` and follow the
[progress steps](../../../README.md#progress-tracking). Check report accuracy
yourself; the automated report check only establishes that content exists.
The course check also runs tests and independent page checks, but cannot prove
that a learner-written assertion is meaningful just from its name or presence.
