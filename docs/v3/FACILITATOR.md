# Version 3 · Facilitator guide

## Preflight

- Confirm the learner's signed-in account has Copilot access and the
  organisation permits the required client/harness, tools and agent features.
- Demonstrate **Toggle Chat → Open Chat** in the title-bar menu, an Ask
  response and the model picker. In the Agents window, choose Copilot as the
  session target (harness), then select Ask/Agent and a model separately.
  If a control differs, show the supported route; do not leave novices guessing.
- Rehearse custom-agent discovery and **actual sequential delegation** on
  every entry path you advertise, including Codespaces. Do not assume parity.
- Check selectable models. Prepare an authorised paired/host benchmark for
  unavailable Exercise 3 categories and label observations honestly. Rehearse
  one performed run followed by two observations: retain the learner's own
  passing code, verify baseline inputs and record mode/tools/approvals.
- Install root exercise dependencies; install Chromium for Exercises 3 and 5.
  Resolve network/certificate problems through approved IT support; never
  disable verification.
- Course checks use Node 20; the separate Astro site requires Node 22.22+ and
  its own dependencies. Participants do not need to run Astro.
- Type `/` in the delivery build to inspect commands. Plain-language requests
  are supported alternatives, not learner failures.
- Check authorised AI-QA access before using any internal link, including the
  examples on slides 33/43 and the closing showcase. Point to the on-slide
  example and approved host route without access; do not display extra
  internal material to an unauthorised audience.

## Run-of-show: protect the learning, not the clock

The [V3 agenda](../../slides/src/data/agenda-v3.json) is illustrative, not
validated pacing. The same content can run as separate sessions. Rehearse
with representative beginners before treating any schedule as dependable.

| Session | Demonstrate / core learner outcome | Debrief | Stretch or recovery |
|---|---|---|---|
| 1 · Suggestions | Open Copilot, review a suggestion and verify the average fix | What evidence made the suggestion trustworthy? | Alternative suggestions only where offered; ask the host if sign-in fails. |
| 2 · Prompting | Same evidence, separate reports, check factual grounding | What changed and what was invented? | More prompt variations are stretch, not a replacement for checking totals. |
| 3 · Choices | Same prompt, baseline and execution conditions; labelled evidence; own passing login tests | What changed besides the model, and how did you preserve your working code? | Explain initial not-implemented failures versus setup errors; use attributed observations for unavailable categories without resetting learner work. |
| 4 · TDD | A meaningful red test, implementation, refactor and verified summary | Did it fail for the right reason? | Improve formatting after correctness; protect the failure-evidence discussion. |
| 5 · Accessibility | Save findings, fix/retest, enable the keyboard assertion and prove its sensitivity in an isolated copy | Does the test fail on a controlled keyboard fault? What does a clean scan not prove? | Keep the pass/fault/restored-pass probe separate from the submitted page; manually check Tab/Enter too. |
| 6 · Instructions | Discover instructions; compare two fresh Ask responses; only then apply/save the selected export | Was the file discovered, used and followed? Did the implementation actually reach disk? | Keep Ask mode, harness, model and starter unchanged between requests; only project instructions change. Review/apply/save before running checks. |
| 7 · Agent | Supervise implementation, tests and API docs together | Where did human review change the result? | Request an explicit plan; use a permitted demo for blocked access, without claiming individual execution. |
| 8 · Delegation | Adapt supplied TODO agents safely; source-review C1, test C2-C6; observe actual ordered subagent activity | What proves the hand-off and what does a red test prove? | Preserve learner-modified agent files. Do not invent a configuration API or repair the fixture to get green. |
| Close · Transfer | Connect one framework workflow to a testing task, safe input and verification step | What will you try and how will you judge it? | Use course-authored examples if internal access is unavailable; preserve questions and feedback. |

## Paired breakout protocol

Use pairs for Exercises 5, 7 and 8; other exercises may be individual with an
optional neighbour discussion.

1. **Driver:** shares the editor and supervises requests, tools and diffs.
2. **Reviewer:** checks requirements/assertions, records evidence and challenges
   unsupported conclusions. They are not a passive spectator.
3. Swap after the first fix/re-test (5), first test run (7) or first review (8).
4. Each learner keeps their own fork and saves/checks their own work. If one
   run was only observed, say so; do not duplicate claims of individual work.
5. Pause and call the host for access/setup failures, unexpected edits,
   unclear permissions, unexplained test failures or stalled delegation.

Visit rooms asking: “What are you trying to prove? What happened? What is your
next check?” Diagnose the earliest blocker before proposing changes. Never
ask a learner to reveal secrets, bypass policy or reset unreviewed work.
Bring common blockers back to the main room for an authorised demonstration.

## Honest fallbacks and completion

Observing a permitted demonstration supports learning, but is not evidence
that a learner personally ran Agent or delegated. Keep performed, observed and
blocked outcomes separate. Exercise 3 permits attributed observations of
unavailable choices but still requires the learner's working login tests.
Exercise 8's static check can pass without delegation; individual manual
completion remains outstanding until actual activity is observed.

## AI-QA wrap-up

Open the [Kainos framework](https://github.com/KainosSoftwareLtd/ai-qa-framework)
only for an authorised audience. Briefly show its README and one appropriate
agent or skill, connect them to this course, then ask each learner to identify
a testing task, safe context and a verification step.

Without access, use the course-authored instructions and reviewer templates
to explain the same concepts and direct learners to the host for the approved
access route. Do not fetch, reproduce or invent approved internal materials.
Distinguish a showcase from hands-on framework use. Close with questions and
the existing course feedback link.

## Delivery checks still required

A real beginner pilot, actual delegation on supported clients, keyboard and
assistive-technology checks, and a facilitator rehearsal provide evidence
that a source review cannot. Record limitations honestly; no green course
badge certifies comprehension, access, accessibility or security.
