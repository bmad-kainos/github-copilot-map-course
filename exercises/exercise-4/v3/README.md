# Exercise 4 · Version 3

Follow the [original test-first task](../README.md) with the shared starter
and unchanged implementation/check requirements.

Replace any unavailable slash command with plain language:

| Intent | Plain-language request |
|---|---|
| `/tests` | Add separate tests for marking an existing ID passed and the chosen unknown-ID behaviour; keep existing tests. |
| `/fix` | Explain the failure and propose a focused fix; preserve intended behaviour. |
| `/doc` | Add JSDoc describing parameters, result and unknown-ID behaviour. |

Watch the new tests fail **before** implementing. A syntax/import error is
not the intended red step: the failure should expose the missing behaviour.
Then run the tests and summary script. Inspect real counts rather than trusting
the generated explanation.

Run `npm run check:exercise -- 4` from the root and follow the
[progress steps](../../../README.md#progress-tracking).
