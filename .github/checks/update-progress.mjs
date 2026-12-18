import { appendFile, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

const version = (await readFile(".github/course-version", "utf8")).trim();
if (!["v1", "v2", "v3"].includes(version)) {
  throw new Error("Set .github/course-version to v1, v2 or v3.");
}
const results = Array.from({ length: 8 }, (_, index) => {
  const result = process.env[`RESULT_${index + 1}`];
  if (result !== "success" && result !== "failure") {
    throw new Error(`Exercise ${index + 1} has an unexpected result: ${result}`);
  }
  return result;
});

for (let index = 0; index < results.length; index++) {
  const marker = path.join(".github", "completion", `exercise-${index + 1}.complete`);
  if (results[index] === "success") {
    await writeFile(marker, "");
  } else {
    try {
      await unlink(marker);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }
}

const readme = await readFile("README.md", "utf8");
const markers = /<!-- COMPLETION_BADGE_PLACEHOLDER -->[\s\S]*?<!-- END_COMPLETION_BADGE -->/;
if (!markers.test(readme)) throw new Error("Course badge markers are missing from README.md.");
const complete = results.every((result) => result === "success");
const badge = complete
  ? "![Course Complete](https://img.shields.io/badge/GitHub%20Copilot%20MAP%20Course-Complete%20%E2%9C%93-brightgreen?style=for-the-badge&logo=github)"
  : "![Course Progress](https://img.shields.io/badge/GitHub%20Copilot%20MAP%20Course-In%20Progress-lightgrey?style=for-the-badge&logo=github)";
await writeFile("README.md", readme.replace(markers, `<!-- COMPLETION_BADGE_PLACEHOLDER -->\n${badge}\n\nAutomated results: **${version}** (latest recorded run).\n<!-- END_COMPLETION_BADGE -->`));

if (process.env.GITHUB_STEP_SUMMARY) {
  const rows = results.map((result, index) => `| ${index + 1} | ${result === "success" ? "Passed" : "Not passed"} |`).join("\n");
  await appendFile(process.env.GITHUB_STEP_SUMMARY, `## Course progress (${version})\n\n| Exercise | Result |\n| --- | --- |\n${rows}\n\nResults apply to the selected edition only, not all editions. Open an exercise job for details. An incomplete exercise or an infrastructure error can both cause a check to fail. Exercise 8 also requires a manual pipeline run.\n`);
}
