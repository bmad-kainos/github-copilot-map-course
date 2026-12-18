# Exercise 8 · Intended safe behaviour

This is the **chosen contract for Version 3**, not a requirement discovered
by an agent. The seeded implementation deliberately violates it. Review
findings and generated tests against these clauses; do not repair the target
during the review exercise.

| Clause | Function / risk | Expected outcome and meaningful evidence |
|---|---|---|
| C1 | Credentials in source (source review only) | Inspect whether a credential is embedded, whether `COURSE_API_KEY` is read from configuration, and whether missing/empty configuration is explicitly rejected without leaking values. Cite locations and describe missing safeguards without reproducing a credential. No configuration-loading API, exception type or error message is specified by this fixture: do not invent one or generate a C1 runtime test. |
| C2 | `findUserQuery(db, name)` / query injection | Reject empty or whitespace-only names with `TypeError`. Pass the name as a bound parameter, not concatenated SQL. The database interface is `query(sql: string, values?: readonly string[]): User[]`; assert a fixed `SELECT * FROM users WHERE name = ?` and a separate one-element values array, including names with apostrophes. Return the rows unchanged. |
| C3 | `calculate(expression)` / code execution | Accept only two finite signed decimal numbers separated by one `+`, `-`, `*` or `/`, with optional whitespace. Return their arithmetic result without evaluating source code. Unsupported syntax raises `TypeError`; zero division or non-finite result raises `RangeError`. Use harmless invalid strings; never execute destructive payloads. |
| C4 | `hashPassword(password)` / weak storage | Reject empty passwords with `TypeError`. Use a fresh cryptographically random salt and Node's `scrypt`; return `scrypt:<salt hex>:<derived-key hex>` using a 16-byte salt and 64-byte derived key. Equal passwords have distinct salts; verify each key with `scrypt`, not only its length. This is a teaching contract, not production authentication guidance. |
| C5 | `getNthItem(items, index)` / invalid bounds | Valid indices are finite integers from zero through `items.length - 1`. Return that item, including `undefined` if explicitly stored. All invalid indices (negative, fractional, non-finite, out-of-range, or any index into an empty array) raise `RangeError`. |
| C6 | `debugAuth()` / sensitive logs | Log only a non-sensitive diagnostic message; never log a credential or configuration value. Capture logs in a test and restore the logger afterwards. |

## Judge a generated test

For each assertion, identify the contract clause and the relevant input,
expected outcome and evidence. A plausible assertion without a clause is a
question about requirements, not automatically a discovered defect.

- **Expected red:** a correctly configured test asserts C5's negative-index
  rule but the seeded function returns `undefined`.
- **Setup failure:** imports cannot resolve, a test cannot compile, or a command
  runs in the wrong directory. Fix the test setup, not the seeded target.
- **Wrong oracle:** a test requires an arbitrary exception or hash format that
  contradicts this contract. Correct the test or explicitly discuss a contract
  change; do not silently change the requirements.

C1's evidence is a source-review finding, not an executable test oracle.
Record the embedded-credential location and the presence/absence of configuration
lookup, non-empty validation and explicit missing-value handling. Do not add a
configuration loader to the target or infer a required exception from C2-C6.

Use behavioural tests for C2-C6 and keep C1's cited findings alongside them.
Neither passing those tests nor finding these six seeded issues establishes
security.
