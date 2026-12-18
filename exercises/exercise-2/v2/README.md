# Exercise 2 — Effective prompting (Version 2)

> **Session:** Effective Prompting · **Difficulty:** Beginner · **Time:** ~25 min

## Goal

Compare how three increasingly specific prompts affect a report about the
same test run. Review the output against the evidence: a detailed prompt can
help, but it does not guarantee a better or correct result.

## Before you start

- Open the repository root in VS Code and select Copilot Chat.
- Check that `.github/course-version` contains `v2`. This selects the Version 2
  Exercise 2 check locally and in GitHub Actions.
- Open [`test-results.md`](./test-results.md). It contains fictional results:
  use this same file as context for every attempt.

## Create three reports

For each attempt, start a **fresh chat**, attach `test-results.md`, and use the
prompt below or your own version of it. Review the response and save it as the
named file in this `v2` folder. Use three separate files so that you can compare
the results without overwriting earlier attempts.

1. **Simple** — “Summarise these test results in a Markdown report.”
   Save the response as `report-1.md`.
2. **More detail** — “Write a Markdown report for a tester, listing each test's
   status and any stated reason.” Save it as `report-2.md`.
3. **Structure and constraints** — “Make a Markdown table with each test,
   status and stated reason. Include totals, keep blocked separate from failed,
   and don't invent missing details.” Save it as `report-3.md`.

Check each report against the sample. Are the test names, statuses and reasons
accurate? Does the third report count one passed, one failed and one blocked?
Did Copilot add anything unsupported? If a report is wrong, note the issue in
your reflection; do not silently replace it with a different attempt.

Complete [`RESULTS.md`](./RESULTS.md), recording your actual prompts, what
changed, which report was most useful and why. Different reports may be
equally good; describe what you observed rather than assuming the last wins.

## Check and save your work

From the repository root, run:

```bash
npm run check:exercise -- 2
```

The check confirms that all three report files have content and that the
reflection fields are filled in. It **does not** judge factual accuracy,
report quality, prompt usage or whether Copilot generated the files. Review
those yourself.

Stage `exercises/exercise-2/v2/` and, if you changed it,
`.github/course-version`, then follow the
[commit, pull, push and Actions steps](../../../README.md#progress-tracking).
The GitHub Actions check and badge use the same selected version.

The [Version 1 CSV exercise](../README.md) remains available separately.
