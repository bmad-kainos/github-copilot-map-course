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

  await writeFile(path.join(root, ".github", "course-version"), "v3\n");
  assert.equal(check(root).status, 0, "Version 3 uses the same complete report activity.");
  await writeFile(path.join(root, ".github", "course-version"), "v2\n");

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

test("rejects an invalid course version", async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, ".github", "course-version"), "v99\n");
  const result = check(root);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Set \.github\/course-version to v1, v2 or v3/);
});

async function loginFixture(t) {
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
  return root;
}

test("rejects skipped learner login tests before checking the page object", async (t) => {
  const root = await loginFixture(t);
  const result = check(root, "3");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Replace skipped login tests with real tests/);
});

test("Version 3 reuses the Version 2 report activity without falling back to CSV", async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, ".github", "course-version"), "v3\n");
  await writeFile(path.join(root, "exercises", "exercise-2", "RESULTS.md"), "**Verdict:**\nCSV completed.\n");
  const result = check(root);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /exercise-2.*v2.*report-1/);
});

async function comparisonFixture(t) {
  const root = await loginFixture(t);
  await writeFile(path.join(root, ".github", "course-version"), "v3\n");
  const folder = path.join(root, "exercises", "exercise-3", "v3");
  await mkdir(folder, { recursive: true });
  const reflection = [
    "**Benchmark prompt:**\nComplete the same login task.",
    "**Execution conditions:**\nCopilot harness, Agent mode, approved editing and terminal tools; same conditions for all runs.",
    "**Run 1 evidence:**\nperformed | Option: Auto | Source: self | Evidence: Both tests passed.",
    "**Run 2 evidence:**\nobserved | Option: fast model | Source: host demo | Evidence: Missing error assertion corrected.",
    "**Run 3 evidence:**\nobserved | Option: reasoning model | Source: pair A | Evidence: Both tests passed.",
    "**Verdict and limitations:**\nWorkflow and model differences are confounded.",
  ].join("\n\n");
  const results = path.join(folder, "RESULTS.md");
  await writeFile(results, reflection);
  return { root, results, reflection };
}

test("Version 3 accepts attributed model observations but still rejects skipped login tests", async (t) => {
  const { root, results, reflection } = await comparisonFixture(t);
  assert.match(check(root, "3").stderr, /Replace skipped login tests with real tests/);

  await writeFile(results, reflection.replace("Source: host demo", "Source: self"));
  assert.match(check(root, "3").stderr, /observed needs an attributed/);
  await writeFile(results, reflection.replace("observed | Option: fast model", "unavailable | Option: fast model"));
  assert.match(check(root, "3").stderr, /needs performed\/observed/);
  await writeFile(results, reflection.replace("**Benchmark prompt:**", "**Other:**"));
  assert.match(check(root, "3").stderr, /Keep this RESULTS.md field: Benchmark/);
  await writeFile(results, reflection.replace("**Execution conditions:**", "**Other:**"));
  assert.match(check(root, "3").stderr, /Keep this RESULTS.md field: Execution conditions/);
  await writeFile(results, reflection.replace(/(\*\*Execution conditions:\*\*)\n[^\n]+/, "$1\n"));
  assert.match(check(root, "3").stderr, /Fill in this RESULTS.md field: \*\*Execution conditions/);
  await writeFile(results, reflection.replace("Evidence: Both tests passed.", "Evidence: "));
  assert.match(check(root, "3").stderr, /needs performed\/observed/);
});

test("Version 3 observed comparisons pass with working login tests and independent page-object behaviour", async (t) => {
  const { root } = await comparisonFixture(t);
  const starter = path.join(root, "exercises", "exercise-3", "starter");
  await cp(path.join(sourceRoot, "exercises", "exercise-3", "starter", "app"), path.join(starter, "app"), { recursive: true });
  await mkdir(path.join(starter, "pages"));
  await writeFile(path.join(starter, "pages", "LoginPage.ts"), `
    export class LoginPage {
      constructor(private page) {}
      async goto() { await this.page.goto("/"); }
      async login(user, password) {
        await this.page.locator("#username").fill(user);
        await this.page.locator("#password").fill(password);
        await this.page.locator("#login-button").click();
      }
      welcomeMessage() { return this.page.locator("#welcome"); }
      errorMessage() { return this.page.locator("#error"); }
    }
  `);
  await writeFile(path.join(starter, "playwright.config.ts"), 'export default { testDir: "./tests", use: { baseURL: "http://localhost:4173" } };\n');
  await writeFile(path.join(starter, "tests", "login.spec.ts"), `
    import { test, expect } from "@playwright/test";
    import { readFile } from "node:fs/promises";
    import { LoginPage } from "../pages/LoginPage.js";
    test.beforeEach(async ({ page }) => {
      const body = await readFile(new URL("../app/index.html", import.meta.url), "utf8");
      await page.route("**/*", route => route.fulfill({ contentType: "text/html", body }));
    });
    test("valid login", async ({ page }) => {
      const login = new LoginPage(page); await login.goto();
      await login.login("standard_user", "secret_sauce");
      await expect(login.welcomeMessage()).toContainText("standard_user");
    });
    test("invalid login", async ({ page }) => {
      const login = new LoginPage(page); await login.goto();
      await login.login("invalid", "invalid");
      await expect(login.errorMessage()).toContainText("Invalid credentials");
    });
  `);
  const result = check(root, "3");
  assert.equal(result.status, 0, result.stdout + result.stderr);
});

test("Version 3 requires read-only reviewer tools without changing older agent checks", async (t) => {
  const root = await fixture(t);
  const folder = path.join(root, ".github", "agents");
  await mkdir(folder, { recursive: true });
  const agent = (name, tools = "") => `---\nname: ${name}\ndescription: A defined role.\n${tools}---\n# Role\nReviewer.\n# Instructions\nRead the target.\n`;
  for (const name of ["code-reviewer", "test-writer", "orchestrator"]) {
    await writeFile(path.join(folder, `${name}.agent.md`), agent(name));
  }
  for (const version of ["v1", "v2"]) {
    await writeFile(path.join(root, ".github", "course-version"), version);
    assert.equal(check(root, "8").status, 0);
  }
  await writeFile(path.join(root, ".github", "course-version"), "v3");
  assert.match(check(root, "8").stderr, /read-only tools/);
  const reviewer = path.join(folder, "code-reviewer.agent.md");
  await writeFile(reviewer, agent("code-reviewer", "tools: [read, search, edit]\n"));
  assert.match(check(root, "8").stderr, /read-only tools/);
  await writeFile(reviewer, agent("code-reviewer", "tools: [read, search]\n"));
  assert.equal(check(root, "8").status, 0);
});
