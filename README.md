# GitHub Copilot: From Zero to Agent

The hands-on exercise repository for the **Kainos GitHub Copilot MAP course**.

## Course slides

The Astro presentations live in [`slides/`](./slides/). Version 1 preserves
the original Draft 5 slide text and presenter notes; Version 2 preserves the
participant-feedback edition. **Version 3 is recommended** and applies the
multi-perspective review findings, with versioned exercise guidance.
To run the slides locally, use Node.js **22.22 or later**:

```bash
npm install
npm install --prefix slides
npm run slides:dev
```

Open the address printed by Astro. Use `npm run slides:build` to build the
site. The slides have their own dependencies and lockfile, so the exercises
and their checks still use the Node.js version described below.
The supplied Codespace uses Node.js 20 for exercises and cannot run Astro
without switching to Node.js 22.22 or later and installing the separate slide
dependencies above. Participants do not need to run the slide site.
Use **Open presenter view** for a separate, synchronised window with speaker
notes; share the original presentation window with participants.
The example agenda, start time and presenter are editable in
[`slides/src/data/agenda-v3.json`](./slides/src/data/agenda-v3.json) for Version 3
and [`slides/src/data/agenda.json`](./slides/src/data/agenda.json) for Version 2; their times are
illustrative, not a confirmed event schedule. Add a `presenter` to an item
to override the default presenter for that session. Versions 2 and 3 insert each
agenda break after the original slide number in its `afterSlide` field; edit
`slideLabel` and `minutes` to change the displayed break label and duration.
Local instructor walkthrough files can be kept in the Git-ignored
`.course-examples/` directory. Screenshots used by the slides live separately
in `slides/public/ui-examples/`, so the built site does not depend on those
local files. Refresh screenshots when the examples or product UI change.

Work through **8 numbered exercises** that take you from your first inline
completion all the way to orchestrating custom AI agents. Each session follows
the **MAP** model — **M**aster (short theory) → **A**ccomplish (hands-on) →
**P**rogress (recap + what's next) — and is roughly **70% hands-on**.

The repository defaults to **Version 3**. Set
[`.github/course-version`](./.github/course-version) to `v1`, `v2` or `v3` in your
fork and commit that setting with your work. Local and GitHub Actions checks
use the same selection; invalid values fail explicitly.

- **V3:** use the course-map links below. The guides reuse unchanged starters,
  add a separate Exercise 3 reflection and an Exercise 8 contract/target.
- **V2:** use the original exercise READMEs, except
  [Exercise 2 V2](./exercises/exercise-2/v2/README.md).
- **V1:** use the original exercise READMEs, including
  [Exercise 2's CSV task](./exercises/exercise-2/README.md).

The original READMEs for
[1](./exercises/exercise-1/README.md), [3](./exercises/exercise-3/README.md),
[4](./exercises/exercise-4/README.md), [5](./exercises/exercise-5/README.md),
[6](./exercises/exercise-6/README.md), [7](./exercises/exercise-7/README.md) and
[8](./exercises/exercise-8/README.md) remain available for V1/V2.
Selecting an edition does not replace learner files. Review existing root
instructions/agents before adapting them. The badge records automated results
for the selected edition, not cumulative completion of all editions.

<!-- COMPLETION_BADGE_PLACEHOLDER -->
![Course Progress](https://img.shields.io/badge/GitHub%20Copilot%20MAP%20Course-In%20Progress-lightgrey?style=for-the-badge&logo=github)

Automated results: **v3** (latest recorded run).
<!-- END_COMPLETION_BADGE -->

---

## Before you start

- A **GitHub account** (a personal account is fine — you will fork this repo to it).
- A **GitHub Copilot licence** enabled on your account. Model and workflow
  choices depend on your plan and organisation policy. Exercise 3 provides an
  attributed-observation path for unavailable comparison choices; ask the host
  rather than broadening access.
- **VS Code** with the **GitHub Copilot** and **GitHub Copilot Chat** extensions
  installed, **or** a browser — a one-click Codespace needs nothing local at all.
  Update VS Code and the extensions to a current stable version before the
  course; the Copilot interface may differ between releases.
- For the local VS Code path, install **Node.js 20** (the version used by the
  course checks) and npm. Codespaces supplies these for you.
- Exercises 3 and 5 use Playwright and need its Chromium browser installed
  using the commands in those exercises. If your organisation's network or
  Zscaler certificate blocks downloads, contact IT for the approved
  certificate setup; do not disable certificate verification.

---

## Two ways in — pick either

Both paths provide the exercise environment. Feature availability is not
guaranteed identical: preflight actual model access, agent discovery and
delegation with the host using the [V3 facilitator guide](./docs/v3/FACILITATOR.md).

### Path A — One-click GitHub Codespace (zero local setup)

1. **Fork** this repository into your own GitHub account (top-right **Fork**).
   The fork is your own repository; you do not need to create another one.
2. On **your fork**, select **Code → Codespaces → Create codespace**.
3. The devcontainer installs Node, the Copilot extensions, and all npm
   dependencies automatically.
4. Enable GitHub Actions on your fork and allow workflows to write repository
   contents (see **Progress tracking** below).
   **Follow the exercise READMEs** in order, starting with Exercise 1.

### Path B — Fork & open locally in VS Code

1. **Fork** this repository to your GitHub account. The fork is your own
   repository; you do not need to create another one.
2. **Clone** your fork and open it in VS Code:
   ```bash
   git clone https://github.com/<your-username>/github-copilot-map-course.git
   cd github-copilot-map-course
   code .
   ```
3. When prompted, install the **recommended extensions** (GitHub Copilot +
   Copilot Chat) — they're listed in `.vscode/extensions.json`.
4. Install all dependencies (once, from the repo root):
   ```bash
   npm install
   ```
5. Enable GitHub Actions on your fork and allow workflows to write repository
   contents (see **Progress tracking** below).
6. **Follow the exercise READMEs** in order, starting with Exercise 1.

> Work on your fork's default branch for the simplest experience. Your fork is
> separate from the course repository. Each push runs your fork's checks; when
> all **8 automated checks** pass, its README receives a completion badge.
> Exercise 8 also requires you to run and observe the agents in VS Code; the
> automated check cannot verify that interaction.

---

## Course map — 8 sessions

| # | Exercise | Level | ~Time | What you'll practise |
|---|----------|-------|-------|----------------------|
| 1 | [Your first Copilot suggestions · V3](./exercises/exercise-1/v3/README.md) | 🟢 Beginner | ~15m | Inline completions, alternatives where available, explanations and fixes |
| 2 | [Effective Prompting · V3](./exercises/exercise-2/v3/README.md) | 🟢 Beginner | ~25m | Compare three reports from increasingly specific prompts |
| 3 | [Model choices and workflows · V3](./exercises/exercise-3/v3/README.md) | 🟢 Beginner | ~30m | Fixed benchmark, model/workflow trade-offs and attributed evidence |
| 4 | [Daily workflow · V3](./exercises/exercise-4/v3/README.md) | 🟡 Intermediate | ~40m | Test first, fix, document and verify a summary |
| 5 | [Beyond Functional Testing · V3](./exercises/exercise-5/v3/README.md) | 🟡 Intermediate | ~30m | Accessibility findings, WCAG fixes, defect report |
| 6 | [Context control · V3](./exercises/exercise-6/v3/README.md) | 🟡 Intermediate | ~30m | Project instructions and fresh Chat comparisons |
| 7 | [Agent workflow · V3](./exercises/exercise-7/v3/README.md) | 🔴 Advanced | ~40m | One prompt → REST endpoint + tests + OpenAPI |
| 8 | [Custom agents · V3](./exercises/exercise-8/v3/README.md) | 🔴 Advanced | ~45m | Read-only reviewer, safe contract and actual delegation |

Difficulty ramps **3 Beginner → 3 Intermediate → 2 Advanced**.

---

## Responsible use & security

Copilot accelerates you, but you own what you commit. Before you start, read
**[GUARDRAILS.md](./GUARDRAILS.md)**. In short:

- Always **review** AI-generated code — if you can't explain it, don't ship it.
- **Never** paste secrets, credentials, or PII into prompts.
- Treat output like **third-party code**; give it a security/OWASP once-over.
- Mind **licensing** and your org's AI policy.

---

## Progress tracking

On your fork, open **Actions** and enable workflows if prompted. In **Settings →
Actions → General → Workflow permissions**, allow read and write permissions
so the course can commit your progress. If your organisation prevents this,
ask an administrator; the checks can still report results without writing the
badge, but the **Record progress** job will fail if it cannot push its update.

After each exercise, run its local check from the repository root as shown in
its README:

```bash
npm run check:exercise -- N
```

Replace `N` with the exercise number (1–8). Exercises 3 and 5 also need
Chromium; install it using the command in their READMEs. The same exercise
check command runs locally and in GitHub Actions. Change the exercise files,
not the shared checks, to fix a failed submission.

Once the check passes, stage the files named in the exercise README and run:

```bash
git status
git diff --cached
git commit -m "Complete exercise N"
git pull --rebase
git push
```

Replace `N` in the commit message with the exercise number. Review the staged
changes before committing, and never commit secrets. The pull incorporates
progress commits that Actions may have added to your branch; resolve any
conflicts before pushing.

Open **Actions → Course checks** on your fork and select the latest run. Each
exercise has its own job: unfinished exercises will normally fail, while
completed exercises should pass. Open a failed job to see its error; a setup
or infrastructure failure can also cause a failure. Exercise 8 additionally
requires the manual pipeline run described in its README. If **Verify course
checks** fails, progress is not updated; inspect that job before retrying.

The final job updates `.github/completion/` and the badge from that run's
results, removing markers when checks stop passing. Progress is written to the
branch you pushed; the badge on your fork's main page reflects its default
branch. A newer push cancels an older run so outdated results are not recorded.
If the branch changes while progress is being committed, rerun the checks on
the latest commit.

### What the checks verify

| Exercise | Automated verification |
|----------|------------------------|
| 1 | Utility behaviour, including the average calculation, plus TypeScript checking |
| 2 | Versions 2/3: three non-empty reports and completed reflection in the shared V2 activity; Version 1: CSV filters and reflection |
| 3 | Both active login tests, independent page-object behaviour, and reflection; V3 also requires benchmark, execution conditions and structured performed/observed attribution |
| 4 | The new API operation and JSDoc, at least six passing learner tests without skips or pending tests, and accurate summary output for passing and failing runs |
| 5 | The learner's accessibility tests, an independent critical/serious axe scan, keyboard access and activation of both cart buttons, and a non-empty defect report |
| 6 | At least three instruction bullets, exported GBP formatting behaviour, and TypeScript checking |
| 7 | Independent deletion/status/error checks, at least seven passing learner tests without skips or pending tests, and the OpenAPI delete operation's 204/404 responses |
| 8 | Three root agent definitions, names/descriptions, role/instruction text and no TODOs; V3 also requires the reviewer's read-only tools |

A green check confirms the tested requirements, not every aspect of your work.
Review your generated code, tests, reflections, and reports yourself. In
particular, **Exercise 8's check does not invoke Copilot or any agent**: run the
orchestrator and observe both subagents yourself before calling it complete.
The badge records automated results, not proof of that manual run.

For Versions 2/3 Exercise 2, verify the report content and prompt comparison
yourself: the automated check does not evaluate their accuracy or quality.
V3 Exercise 3's observed comparisons require honest attribution and human review;
the check cannot establish authorship, actual model use, clean baselines,
consistent execution conditions or truth of observations. Follow the V3 guide
to protect your own passing implementation between performed comparisons.
For V3 Exercise 5, complete the keyboard-assertion TODO and demonstrate its
pass/fault/restored-pass behaviour in an isolated copy; a test's name alone
does not establish that its assertion can detect a fault.

### Show it off

When complete, the badge Markdown is:

```markdown
![Course Complete](https://img.shields.io/badge/GitHub%20Copilot%20MAP%20Course-Complete%20%E2%9C%93-brightgreen?style=for-the-badge&logo=github)
```

After passing the automated checks and completing the manual exercise steps,
add it to your **profile README** to show you finished.

---

## Repository layout

```
exercises/
  exercise-1/ … exercise-8/    # one folder per session, each with its own README + starter/
.devcontainer/                 # Codespaces / local devcontainer (Node + Copilot)
.vscode/extensions.json        # recommends the Copilot extensions for local VS Code
.github/
  workflows/                   # coordinated course and exercise checks
  checks/                      # local and GitHub Actions verification
  agents/                      # Exercise 8 custom-agent definitions
  copilot-instructions.example.md   # reference for Exercise 6 (does NOT auto-apply)
  ISSUE_TEMPLATE/              # optional progress-tracking issue
GUARDRAILS.md                  # responsible-use & security guardrails
```

> Reference solutions are **not** included in the exercise folders or linked
> from their READMEs — the checks validate your own work.

---

## Facilitator notes

- For Version 3, use the [preflight, run-of-show and paired breakout protocol](./docs/v3/FACILITATOR.md).
  The older editions remain selectable; do not treat their historical product
  descriptions as the latest guidance.
- Choose a format: run the eight sessions as the illustrative full-day agenda
  (09:00–16:45, including breaks and wrap-up), or spread them over separate
  sessions. For the latter, around a week between sessions gives learners time
  to practise on real work. Adjust timings to the group.
- Participants fork to their **personal** GitHub accounts. The sessions follow
  the MAP structure and aim for roughly **70% hands-on / 30% theory**.
- In the wrap-up, introduce the
  [Kainos AI-QA Framework](https://github.com/KainosSoftwareLtd/ai-qa-framework):
  show its README and an agent or skill, connect them to the course, and invite
  participants to explore a suitable testing task. Kainos GitHub access is
  required. Leave time for questions and feedback.
- Run `npm run test:checks` from the repository root after changing verification
  code. Install Chromium first with
  `npm run test:install --workspace=exercises/exercise-3/starter`.
  The **Verify course checks** job runs these regression tests too.
- Run `npm --prefix slides run test:editions` after presentation changes.
  It builds all three routes and checks the frozen V1/V2 content/notes against
  their pre-V3 baselines, plus the V3 entry points and corrected claims.
- GitHub Actions installs dependencies with `npm ci` and installs Chromium for
  the verification tests and Exercises 3 and 5. Exercise jobs run independently;
  only the final job writes progress, using the results from that run.
- Exercise 8 needs a live demonstration or learner observation of the actual
  delegation. Its green configuration check alone is not evidence that the
  pipeline ran successfully.

Good luck, and enjoy building with Copilot! 🚀
