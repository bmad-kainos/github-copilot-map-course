# Exercise 3 — Choosing the Right Model

> **Session:** Choosing the Right Model · **Difficulty:** 🟢 Beginner · **Time:** ~30 min

## Goal
Run the **same task** through **different Copilot model tiers** and see the
trade-offs for yourself: speed vs. depth vs. cost. You'll do a small
**Playwright "bake-off"** and record which model you'd choose and why.

This exercise follows the course's **Master · Accomplish · Progress** rhythm:
learn about model choices, try them, and reflect on the results.

## The task (same for every model)
Complete a Playwright page object and two end-to-end tests for the sign-in
page of **Kainos Shop** — a small fictional shop app used across this course
(you'll audit its product page for accessibility in Exercise 5).

**New to Playwright?** It drives a browser through test code. A test opens a
page, uses locators to interact with elements, and makes assertions about the
result. A page object groups page-specific actions and locators so tests can
reuse them. This exercise runs against a local fictional app, not a live site.

> **Kainos Shop is not one shared codebase.** Each exercise ships its own
> self-contained copy of the app, so this exercise and Exercise 5 run
> completely independently — see "Running this exercise" below for the exact
> commands for *this* copy.

- `starter/pages/LoginPage.ts` — fill in `goto`, `login`, `welcomeMessage`,
  `errorMessage`.
- `starter/tests/login.spec.ts` — implement the "valid login" and "invalid
  login" tests.

The app under test is served locally (`starter/server.mjs`) — valid credentials
are `standard_user` / `secret_sauce`.

## Model tiers to compare
Run the task **three times**, once per run, starting with the same files each
time. Keep a copy of the original page object and test file before you begin
so you can restore them between attempts without losing other work.

| Run | Tier | When it shines |
|-----|------|----------------|
| 1 | **Auto or Fusion** | Let Copilot select a model or workflow; record which option and tier you used |
| 2 | 🟢 **Fast / lightweight** | Low latency, high volume: boilerplate, page-object methods |
| 3 | 🔴 **Reasoning / deep** | Test strategy, hard root-causes, tricky debugging |

> Auto and Fusion are different: Auto selects a model for a request, while
> Fusion can use different workflows and may coordinate multiple models.
> Availability and usage depend on your account and settings. There is also a
> 🟡 **Balanced** tier for everyday work. Model names change over time — choose
> from the options available to you rather than relying on a fixed list.

## Steps
1. Open `starter/` and read [`RESULTS.md`](./RESULTS.md) in the exercise folder.
   Keep copies of the original `starter/pages/LoginPage.ts` and
   `starter/tests/login.spec.ts` before changing them.
2. **Run 1 — Auto or Fusion**, whichever is available. Record your choice and
   tier, then complete the page object + tests. Note time, quality, and how
   much you had to correct it.
3. Restore the two original files. **Run 2 — a Fast/lightweight model.**
4. Restore the same originals. **Run 3 — a Reasoning model.**
5. Fill in `RESULTS.md` with each run and a final **verdict** (which tier you'd
   reach for day-to-day, and when it's worth stepping up).

## Running this exercise
This exercise's copy of Kainos Shop is entirely self-contained under
`exercises/exercise-3/starter/`. To run it locally:
```
npm install --workspace=exercises/exercise-3/starter
npm run test:install --workspace=exercises/exercise-3/starter
npm test --workspace=exercises/exercise-3/starter
```
Playwright starts `server.mjs` for you automatically (via the `webServer`
config) — you don't need to run it separately.

## Copilot features practised
- The **model picker** and understanding tiers
- Judging **cost/speed/quality** trade-offs
- Driving a real test framework (Playwright) with Copilot

## Tips (not answers)
- Time each run. The fast model is often "good enough" — the point is to feel
  *when* it isn't.
- Give every model the **same prompt** so the comparison is fair.
- More capable ≠ always better: note when a reasoning model was overkill.

## Definition of done
- `LoginPage.ts` and `login.spec.ts` are implemented and the tests pass.
- Both login tests run; neither is skipped or left pending.
- `RESULTS.md` records all three runs and a final verdict — **no
  unanswered placeholders left**.

## Check and save your progress

After installing Chromium as above, run `npm run check:exercise -- 3` from the
repository root. This runs both login tests, rejects skipped tests, checks the
page object independently, and checks that the comparison fields are filled
in. The example placeholder in the quoted `RESULTS.md` instructions can stay.
The check does not verify which models you used or judge the comparison:
complete the three runs and reflection yourself.
Once it passes, stage your work with
`git add exercises/exercise-3`, then follow
[the commit, pull, push, and Actions steps](../../README.md#progress-tracking).

---
Both entry paths work; GitHub Actions runs the same exercise check.
