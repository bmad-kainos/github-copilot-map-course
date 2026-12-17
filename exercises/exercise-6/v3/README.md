# Exercise 6 · Version 3

Use the shared [currency-formatting task](../README.md) and starter, but use
**Copilot Chat for the before/after comparison**, not inline completions.
Custom instructions do not apply to inline suggestions as you type.

1. In a fresh Copilot Ask or Agent chat, attach the starter and request
   `formatCurrency(pence: number): string`, exported and returning GBP strings.
   Save the response before adding instructions.
2. Create `.github/copilot-instructions.md` at the repository root with at
   least three specific standards. Do not overwrite an existing personal
   file: review and adapt it deliberately.
3. Run **Chat: Open Customizations**, select Instructions and confirm discovery.
   Start a fresh chat with the same task and context, without repeating rules.
4. Inspect the response's references where available and compare with your
   standards. Discovery does not prove inclusion or compliance.
5. Review the selected implementation, then apply/insert the exported
   `formatCurrency` function into
   `exercises/exercise-6/starter/src/index.ts`, replacing its TODO, and save
   the file. **Ask returns text, not an edited file.** If Agent already made
   the edit, inspect the diff instead of applying it twice.
6. From the repository root, run
   `npm run typecheck --workspace=exercises/exercise-6/starter`, then
   `npm run check:exercise -- 6`. Check the saved implementation, not just
   the answer in Chat.

Use the same harness, mode and model for the before/after comparison.
`AGENTS.md` is another supported format, but this course intentionally checks
`.github/copilot-instructions.md`.

Run `npm run check:exercise -- 6` from the root. The implementation and
instruction-bullet checks are unchanged and cannot verify model compliance.
Follow the [progress steps](../../../README.md#progress-tracking).
