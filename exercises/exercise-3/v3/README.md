# Exercise 3 · Compare model choices and workflows · Version 3

## Goal and files

Compare practical choices, not a pure model-capability experiment. Auto routes
requests; Fusion may choose multiple models and execution patterns. These are
workflow choices, not fixed model classes. Record Fusion's effort level and
any model information shown; availability depends on your account.

**Version 3:** this guide supersedes the shared starter comments' historical
"model tiers" wording. Follow the comparison choices and evidence requirements
below instead.

Use the shared `exercises/exercise-3/starter/` page object and login tests.
Playwright drives a browser against the local app. The page object groups
reusable interactions such as opening the page and signing in; the tests
call those interactions and assert the results.

## Prepare and recognise the initial red

Install dependencies from the **repository root**:

```bash
npm install
npm run test:install --workspace=exercises/exercise-3/starter
```

The local fictional app starts automatically. Do not target a live website.

Before asking Copilot to change anything, keep a local, non-submitted baseline
copy of the whole starter, including `pages/`, `tests/`, `app/`,
`playwright.config.ts` and its `package.json`, excluding `node_modules/` and
generated test output. Also save the root `package.json` and `package-lock.json`
after installation. The ignored
`.course-examples/exercise-3/` folder is suitable; keep baseline and solution
copies in separate subfolders. Do not attach a previous solution to a later run.

Now run from the root:

```bash
npm test --workspace=exercises/exercise-3/starter
```

**Expected initial red:** both active starter test bodies throw
`Error("not implemented")`. This is unfinished exercise code, not broken setup.
A missing browser, unresolved import or server-start error is a setup problem:
pause and ask the host. After implementation, both login tests should pass.

## Keep execution conditions comparable

Use the **Copilot session target (harness)** and select **Agent** for performed
runs if your organisation permits its editing and terminal tools. Review its
diffs and approvals; run the test command yourself if it was not run for you.

If only **Ask** is permitted, use Ask consistently: it returns suggestions,
not file edits or test execution. Review and apply the answer to the two target
files, save them, and run the test command yourself. Do not broaden permissions.

Record the harness, Ask/Agent mode, enabled tools and approval settings in
`RESULTS.md` under **Execution conditions**. Keep those conditions the same
for performed comparisons. For observed runs, record the source's conditions
in the run evidence; record any unavoidable difference and its effect on the
comparison. Do not claim a controlled model comparison when mode/tools differ.

## Identical benchmark prompt

Start a fresh chat for each run, attach the same original page object, test
file, app markup and Playwright config from this starter, then reuse:

> In exercises/exercise-3/starter, complete pages/LoginPage.ts and
> tests/login.spec.ts for the local sign-in page. Implement goto, login,
> welcomeMessage and errorMessage. Test a valid login using standard_user /
> secret_sauce and an invalid login with an error assertion. Keep both tests
> active. Change only pages/LoginPage.ts and tests/login.spec.ts; do not change
> the app, Playwright config or package files, or install packages. Use the
> existing setup and run npm test --workspace=exercises/exercise-3/starter from
> the repository root if tools permit; otherwise provide the code and command
> for me to apply and run. Explain any corrections needed.

Record the exact prompt in [RESULTS.md](./RESULTS.md). Only change it if all
runs are repeated with that revised benchmark.

## Runs and restricted-access path

1. Default routing/workflow: Auto or Fusion, whichever is offered.
2. A selectable fast/lightweight fixed model.
3. A selectable reasoning fixed model.

Use the same task and starting files. Record test evidence, corrections and
time/usage only when actually measured. A workflow comparison does not isolate
model effects; one small run does not establish a general ranking. Prices and
usage change; results are a snapshot, not a promise.

If a choice is blocked by plan/policy, do not invent a run or broaden access.
Use a paired learner's or facilitator's authorised run and label it
**observed**, with an attributed source and concrete observations. Describe the
unavailable choice in the notes. If no authorised observation is available,
record that blocker and ask the host; the comparison is not complete yet.

For each run, fill in one structured line in `RESULTS.md`:

```text
performed | Option: actual choice | Source: self | Evidence: actual test outcome and corrections
observed | Option: actual choice | Source: paired learner or facilitator label | Evidence: observed test outcome and corrections
```

Use only a non-sensitive label for another participant, not contact details.
Complete the benchmark and verdict fields too. Keep your final working login
implementation; your **own** two tests and page object must pass even when
some model comparisons were observed.

## Between runs: protect your work

1. After each performed run, save its code and actual results separately from
   the original baseline. Once your own solution passes, keep a separate
   verified copy of its page object and tests.
2. Before another **performed** run, compare the controlled inputs with your
   baseline: app, Playwright config, starter/root package metadata and lockfile,
   page object and tests. Inspect unexpected edits with the host. Restore only
   the reviewed benchmark inputs from your saved baseline; never reset the
   whole working tree or unrelated exercises.
3. Begin that run with the original two TODO files, unchanged app/config/package
   inputs and a fresh chat. Keep all run evidence outside the starter.
4. For an **observed** run, do not reset your own files. Watch the authorised
   source's clean-baseline run and record its conditions and evidence.
5. After comparisons, restore your own verified implementation if necessary
   and rerun its two tests. Do not submit a host/pair solution or the original
   TODOs as your own work. If your own tests have never passed, complete and
   verify them before claiming completion.

## Check and save

Run `npm run check:exercise -- 3` with `.github/course-version` set to `v3`.
It checks the structured reflection and the same independent login behaviour
as earlier editions. It cannot verify model usage, authorship, attribution or
the truth/quality of observations, or prove that baselines/conditions were
actually kept constant; review those manually.

Stage your starter changes and this folder's `RESULTS.md`, then follow the
[progress steps](../../../README.md#progress-tracking). Do not alter the
older edition's results template.
