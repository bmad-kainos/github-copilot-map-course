import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cp, mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const sourceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), "course-check-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, ".github", "checks"), { recursive: true });
  await mkdir(path.join(root, "exercises", "exercise-2", "starter"), { recursive: true });
  await cp(path.join(sourceRoot, ".github", "checks", "check.mjs"), path.join(root, ".github", "checks", "check.mjs"));
  await writeFile(path.join(root, ".github", "course-version"), "v1\n");
  await symlink(path.join(sourceRoot, "node_modules"), path.join(root, "node_modules"), "junction");
  await writeFile(path.join(root, "exercises", "exercise-2", "starter", "csv-parser.ts"), `
    const filter = (_csv: string, _column: string, value: string) =>
      value === "failed" ? [{ testName: _csv.includes("checkout test") ? "checkout test" : "checkout", status: "failed" }] : [];
    export const filterCsvAttempt1 = filter, filterCsvAttempt2 = filter, filterCsvAttempt3 = filter;
  `);
  return root;
}

function check(root, number = "2") {
  return spawnSync(process.execPath, ["--import", "tsx", ".github/checks/check.mjs", number], { cwd: root, encoding: "utf8" });
}

test("ignores an instructional placeholder but rejects unanswered results", async (t) => {
  const root = await fixture(t);
  const results = path.join(root, "exercises", "exercise-2", "RESULTS.md");
  await writeFile(results, "> Replace all _(placeholder)_ text.\n\n**What changed:**\n\nA useful observation.\n");
  assert.equal(check(root).status, 0);

  await writeFile(results, "> Replace all _(placeholder)_ text.\n\n**What changed:**\n\n## Next section\n");
  const empty = check(root);
  assert.notEqual(empty.status, 0);
  assert.match(empty.stderr, /Fill in this RESULTS.md field/);

  await writeFile(results, "> Replace all _(placeholder)_ text.\n\n**What changed:**\n\n_(placeholder)_\n");
  assert.notEqual(check(root).status, 0);
});

test("checks Version 2 reports and reflections without falling back to Version 1", async (t) => {
  const root = await fixture(t);
  const v2 = path.join(root, "exercises", "exercise-2", "v2");
  await mkdir(v2, { recursive: true });
  await writeFile(path.join(root, ".github", "course-version"), "v2\n");
  await writeFile(path.join(root, "exercises", "exercise-2", "RESULTS.md"), "**What changed:**\n\nVersion 1 is complete.\n");
  const reflection = [
    "**Attempt 1 prompt:**\nSummarise the results.",
    "**Attempt 2 prompt and what changed:**\nAdded statuses and reasons.",
    "**Attempt 3 prompt and what changed:**\nRequested a table.",
    "**Which report was most useful, and why?**\nThe table is easier to compare.",
    "**What will you do differently next time?**\nInclude the expected format.",
  ].join("\n\n");
  await writeFile(path.join(v2, "RESULTS.md"), reflection);

  assert.notEqual(check(root).status, 0, "Missing reports must fail even when Version 1 is complete.");
  for (const number of [1, 2, 3]) {
    await writeFile(path.join(v2, `report-${number}.md`), `# Report ${number}\n\nLogin passed.\n`);
  }
  assert.equal(check(root).status, 0);

  await writeFile(path.join(v2, "report-2.md"), "# Report 2\n\n");
  const empty = check(root);
  assert.notEqual(empty.status, 0);
  assert.match(empty.stderr, /report-2\.md needs report content/);
  await writeFile(path.join(v2, "report-2.md"), "A report.\n");

  await writeFile(path.join(v2, "report-3.md"), "# Report\n\n_(placeholder)_\n");
  assert.match(check(root).stderr, /Complete report-3\.md/);
  await writeFile(path.join(v2, "report-3.md"), "A report.\n");

  await writeFile(path.join(v2, "RESULTS.md"), reflection.replace("Summarise the results.", "_(placeholder)_"));
  assert.match(check(root).stderr, /Complete all RESULTS\.md placeholders/);
  await writeFile(path.join(v2, "RESULTS.md"), reflection.replace("**Attempt 3 prompt and what changed:**", "**Other:**"));
  const missingField = check(root);
  assert.notEqual(missingField.status, 0);
  assert.match(missingField.stderr, /Keep this RESULTS\.md field: Attempt 3/);
});

test("rejects an invalid Exercise 2 version", async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, ".github", "course-version"), "v3\n");
  const result = check(root);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Set \.github\/course-version to v1 or v2/);
});

test("rejects skipped learner login tests before checking the page object", async (t) => {
  const root = await fixture(t);
  const starter = path.join(root, "exercises", "exercise-3", "starter");
  await mkdir(path.join(starter, "tests"), { recursive: true });
  await writeFile(path.join(root, "package.json"), JSON.stringify({
    private: true,
    workspaces: ["exercises/exercise-3/starter"],
  }));
  await writeFile(path.join(starter, "package.json"), JSON.stringify({
    name: "login-check-fixture",
    private: true,
    type: "module",
    scripts: { test: "playwright test" },
  }));
  await writeFile(path.join(root, "exercises", "exercise-3", "RESULTS.md"), "**Verdict:**\n\nComparison completed.\n");
  await writeFile(path.join(starter, "playwright.config.ts"), 'export default { testDir: "./tests" };\n');
  await writeFile(path.join(starter, "tests", "login.spec.ts"), `
    import { test } from "@playwright/test";
    test.skip("valid login", () => {});
    test.skip("invalid login", () => {});
  `);
  const result = check(root, "3");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Replace skipped login tests with real tests/);
});
