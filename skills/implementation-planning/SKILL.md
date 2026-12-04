---
name: implementation-planning
description: "Use after the requirements and design are settled and before writing code for any multi-file or multi-step change, and whenever asked 'make a plan', 'break this down', 'what order should we do this in?', 'how do we ship this safely?' or 'plan the implementation'. Produces small ordered tasks that each name files, interfaces, dependencies and the check that proves them, sequenced so every intermediate state is deployable, with out-of-scope items stated. Not for single-line fixes or when requirements are still unclear (use requirements-grill first)."
license: MIT
---

# Implementation Planning

## Purpose

Turn a decided change into small, ordered, verifiable tasks that another engineer or agent can execute without guessing, with every intermediate state safe to merge and deploy.

## When to use

- A change touches several files, layers, services or a data migration.
- The user asks for a plan, a breakdown, an order of work or a rollout approach.
- Work will be split across people, agents or pull requests.

**Not for:** one-line fixes, or changes whose rules are still undecided; settle those with `requirements-grill` and `domain-modeling` first.

## Workflow

1. **Restate the goal and the acceptance criteria** in a few lines, and list what is already decided and by whom. If a criterion is missing, ask before planning around a guess.
2. **Inspect the code you will touch.** Open each file, interface and test you intend to change and record file:line anchors. A plan that names files you never opened is a guess.
3. **Run `change-impact-analysis`-style searches** for the symbols you will alter, so consumers, jobs, generated code and docs become tasks instead of surprises.
4. **Cut the work into tasks of one reviewable concern each,** ideally under about 200 changed lines. Every task lists: files to touch, interface or contract change (signatures, schema, payload), dependencies on earlier tasks, and the verification command or observable result that proves it.
5. **Order for safe intermediate states.** Prefer expand then migrate then contract: add the new field, table or endpoint alongside the old; switch readers; remove the old only after usage is gone. Put refactors and test scaffolding first, behaviour switches behind a flag last. After each task, state whether the system still builds, passes tests and is deployable.
6. **Plan the tests with the tasks:** which tests are written first (see `test-driven-change`), which existing tests change, and what manual or environment check is needed.
7. **Name risks and the rollback** for each risky task: data loss, irreversible migration, external consumers, performance. Say how to undo it, or that it cannot be undone.
8. **State out-of-scope explicitly,** including tempting cleanups and follow-ups, so reviewers know they were considered.
9. **List open questions and assumptions,** each labelled with who decides and which task it blocks. Output with the [template](references/output-template.md); do not start coding until the user confirms a plan that has blocking questions.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "I'll plan from the file names; no need to open them." | Plans built on unread code name the wrong files and miss callers. Anchor each task to file:line. |
| "One big task is simpler to track." | Big tasks hide ordering problems and cannot be reviewed or reverted piece by piece. Split by concern. |
| "Verification can come at the end." | Without a per-task check you learn about breakage ten tasks late. Every task names its proof. |
| "I'll do the migration and the code change together." | A deploy between them breaks. Order as expand, migrate, contract. |
| "The plan can leave out what we are not doing." | Silence invites scope creep. List out-of-scope items. |
| "Tests are a final phase." | Tests written last bend to the code. Pair each task with its check up front. |
| "The user hasn't answered the open question, but I'll assume." | Label it as an assumption, say which task it blocks, and get an answer before that task. |
| "A longer plan shows more effort." | Plans are read by people. Cut anything that does not change what someone will do. |

## Output

An ordered task list in the template, plus ordering rationale, risks and rollback, out-of-scope list, and open questions. See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- Estimates are ESTIMATE unless derived from measured history.
- You cannot see the runtime environment, deploy pipeline or other teams' code unless it is in the repo; list such dependencies as UNVERIFIED.
- A plan is not a result. Never report a task as done, passing or deployed unless you ran it; otherwise write NOT RUN.

## Related skills

- `requirements-grill`
- `domain-modeling`
- `change-impact-analysis`
- `test-driven-change`
- `minimal-diff-implementation`
- `migration-safety-review`
