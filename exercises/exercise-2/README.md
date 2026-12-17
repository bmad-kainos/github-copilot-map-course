# Exercise 2 — Effective Prompting

> **Version 1:** this is the original CSV activity. Set `.github/course-version`
> to `v1` for the local check and progress badge. Following Version 2? Use the
> [test-report activity](./v2/README.md) instead and select `v2`.

> **Session:** Effective Prompting · **Difficulty:** 🟢 Beginner · **Time:** ~25 min

## Goal
Feel the direct link between **prompt quality** and **output quality**. You'll
solve the *same* problem three times, improving your prompt each time, and
record what changed.

## What you'll work on
`starter/csv-parser.ts` has three functions that must all end up doing the same
thing — filter a CSV of **test run results** where a column equals a value
(e.g. `status` = `"failed"`):

| Function | Prompt style |
|----------|--------------|
| `filterCsvAttempt1` | Minimal — the barest comment |
| `filterCsvAttempt2` | Specific — inputs, outputs, edge cases |
| `filterCsvAttempt3` | Rich — full JSDoc with `@param`/`@returns`/`@example` |

Then complete `RESULTS.md` with your observations.

## Steps
1. Open `starter/csv-parser.ts`.
2. For **Attempt 1**, write a one-line comment and accept Copilot's completion.
3. For **Attempt 2**, describe the edge cases (headers, blank lines, trimming)
   before implementing.
4. For **Attempt 3**, provide the full JSDoc + types, then implement.
5. Fill in every section of `RESULTS.md` — especially which attempt was best
   and *why*.

Ask Copilot to change only the attempt you are working on; review its diff and
undo unrelated edits to the other attempts. Compare each function using the
same example. For input `name,status` followed by `login,passed` and
`checkout,failed`, filtering `status` for `failed` should retain the header
names as keys and return `[{ name: "checkout", status: "failed" }]`. Also try
whitespace and blank lines.

## Copilot features practised
- Prompt engineering via **comments and JSDoc**
- **Inline chat** iteration
- Comparing outputs across prompt qualities

## Recommended model
A **fast / Beginner-tier** model keeps the loop tight so you can iterate on
prompts quickly.

## Tips (not answers)
- Concrete `@example` lines are unreasonably effective — they pin down
  behaviour better than prose.
- Name your edge cases explicitly ("ignore blank trailing lines", "trim
  whitespace"). Copilot rarely invents requirements you didn't state.
- If Attempt 3 isn't clearly better than Attempt 1, your prompt probably isn't
  specific enough yet.

## Definition of done
- All three functions in `starter/csv-parser.ts` are implemented.
- `RESULTS.md` has no unanswered placeholders.

## Check and save your progress

From the repository root, run `npm run check:exercise -- 2`. All three attempts
must filter correctly, trim headers and values, and ignore blank lines. Fill
in every answer field in `RESULTS.md`; the example placeholder in the quoted
instructions can stay. The check verifies the fields are filled in, not the
quality of your observations.
Once it passes, stage your work with `git add exercises/exercise-2`, then follow
[the commit, pull, push, and Actions steps](../../README.md#progress-tracking).

---
Works identically in a **GitHub Codespace** or **locally in VS Code**.
