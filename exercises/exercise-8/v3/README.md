# Exercise 8 · Custom agents and evidence · Version 3

## Preflight

Keep the repository root open. Confirm Copilot sign-in and the **Copilot
harness/session target**, then use **Chat: Open Customizations → Agents**.
Both local VS Code and Codespace delivery must be rehearsed by the host;
the presence of agent files alone does not establish delegation support.

Use the [V3 target](./review-target.ts) and
[safe-behaviour contract](./SAFE-BEHAVIOUR.md), **not the older starter**.
The six seeded issues are intentional. Never repair this fixture during the
review/test-generation activity or run generated harmful payloads.

## Define and run your specialists

1. Review the [three V3 templates](./templates/). A fresh fork already contains
   the supplied TODO starters at `.github/agents/code-reviewer.agent.md`,
   `test-writer.agent.md` and `orchestrator.agent.md`; these are not completed
   learner work. Compare each root file with its V3 template:
   - If it is still the untouched supplied TODO starter, replace its contents
     with the matching V3 template.
   - If you or a colleague have edited it, save a separate copy first, then
     merge the V3 role, target/contract paths and tool requirements deliberately.
     Do not copy over prior work blindly.
   - If a file is absent, create it from the matching V3 template.

   Keep the three filenames and `name` values unchanged. Complete the TODOs
   with your own role and instructions; do not copy completed answers.
2. Keep the reviewer's `tools: [read, search]`. It reads and searches but
   cannot modify the target. A “do not edit” sentence alone is not a tool
   boundary. Other agents retain your organisation's permission controls.
3. Confirm discovery with no frontmatter errors. In a fresh chat select
   `code-reviewer`, attach the target and contract, and request ranked
   findings with contract clauses and evidence.
4. Select `test-writer` in a fresh chat. Attach the same target/contract and
   findings; request runnable tests under `exercises/exercise-8/v3/tests/`
   using `node:test` and `node:assert/strict` for C2-C6. C1 is **source review
   only**: retain its cited findings separately, without inventing a config
   API, exception or runtime test. Review every oracle against the contract
   before running it. Ask for the exact command and directory.

## Reliable runner example

From the repository root run `npm install`. Create
`exercises/exercise-8/v3/tests/review-target.test.ts`:

```typescript
import { test } from "node:test";
import assert from "node:assert/strict";
import { getNthItem } from "../review-target.js";

test("C5 returns the requested item", () => {
  assert.equal(getNthItem(["first"], 0), "first");
});

test("C5 rejects a negative index", () => {
  assert.throws(() => getNthItem(["first"], -1), RangeError);
});
```

Run from the **repository root**:

```bash
node --import tsx --test exercises/exercise-8/v3/tests/review-target.test.ts
```

Expected: one pass, one failure and a non-zero exit. C5 requires `RangeError`;
the intentionally unsafe target returns `undefined`. This is evidence against
an agreed contract, not proof of delegation. Import/syntax errors are setup
failures, not a successful red test. Extend with the agent's reviewed tests;
the sample is not a complete safety suite.

## Orchestrate and observe

Select `orchestrator` in a fresh chat and attach target and contract:

> Delegate a read-only review of the attached Version 3 target and safe contract
> to code-reviewer. Pass its findings, target and contract to test-writer to
> generate runnable contract-based tests without editing the target. Invoke
> the two subagents in that order, then summarise the outputs and uncertainties.
> Keep C1 as source-review evidence; generate behavioural tests for C2-C6 only.
> Actually delegate; do not just describe a pipeline.

Inspect tool activity: reviewer first, then test writer with the findings.
Run and review the generated tests. In pairs, swap driver/reviewer after the
first review; each learner runs their own pipeline and saves their own work.

Pause for missing agents, unexpected edits or unexplained failures and call
the host. Do not broaden permissions to force progress. A permitted host demo
is a useful fallback, but observation is not completion of your manual run.
Inspect any unintended edits before deciding how to recover; do not reset
files blindly.

## Check and save

Run `npm run check:exercise -- 8` with `.github/course-version` set to `v3`.
The check validates the three root agent definitions and the reviewer's
read-only tool list. It **does not** invoke Copilot, inspect delegation, run
generated tests or prove safety.

Completion also requires your observed sequential delegation, contract-based
review of generated tests, and an explanation of what each failure proves.
Stage your root agent definitions and V3 tests, not edits to the target, then
follow the [progress steps](../../../README.md#progress-tracking).

Current product references:
[custom agents](https://code.visualstudio.com/docs/agent-customization/custom-agents)
and [subagents](https://code.visualstudio.com/docs/agents/run/subagents).
