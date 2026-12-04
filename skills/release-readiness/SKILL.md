---
name: release-readiness
description: "Use before releasing, deploying, merging a release branch or flipping a flag to production, and whenever asked 'are we good to ship?', 'is this ready for release?', 'go/no-go?', 'what's our rollback?' or 'can we deploy Friday?'. Produces an explicit GO, CONDITIONAL GO or NO-GO from evidence: CI, migrations, compatibility, rollout and rollback plan, monitoring and an on-call owner. Not for checking that a single code change works locally (use verification-before-completion)."
license: MIT
---

# Release Readiness

## Purpose

Decide, from evidence, whether a change can reach production safely and be undone if it misbehaves. Green CI says the code compiled and the tests you wrote passed; it does not say the rollout is safe.

## When to use

- A release, deploy, release-branch merge or feature-flag ramp is about to happen.
- Someone asks "are we good to ship?", "go or no-go?" or "what is the rollback?".
- The change includes a migration, config change, new dependency, or touches payments, auth or data deletion.

**Not for:** confirming that one change works locally (use `verification-before-completion`).

## Workflow

1. **Pin the release.** Record the exact commit or tag, the list of changes included (`git log <last-release>..<candidate> --oneline`), and the acceptance criteria. Anything not traceable to a request is a question.
2. **Read CI, do not trust the badge.** Open the run: count of tests passed, skipped and quarantined, and whether the pipeline ran the candidate commit. Cite the run. A skipped or red-but-ignored job is a finding.
3. **Classify the risk.** Use the [gate checklist](references/gate-checklist.md): schema or data change, API or event contract, new dependency or config, security or money path, performance-sensitive path. Higher risk needs more evidence in the next steps.
4. **Check ordering and compatibility.** State the deploy order (migration, backend, clients, jobs) and confirm each step is safe while old and new versions run side by side. A mobile or partner client you cannot update is an external constraint.
5. **Verify the rollback is possible.** Name the mechanism (redeploy previous artifact, flag off, config revert) and who can run it. For any migration that drops, rewrites or narrows data, rolling back code does not restore data. Require a tested backup, an expand-then-contract split, or a recorded decision to roll forward.
6. **Define the rollout.** Stages (flag, canary percent, region), the metric and number that mean "continue", and the number that means "stop". Name the dashboard and the alert that will fire; hand gaps to `observability-readiness`.
7. **Name the humans.** Release owner, on-call during the window, and approver. No named owner means no GO. Avoid ramps right before an unattended period.
8. **Decide and report** with the [decision record](references/output-template.md):
   - **GO:** every gate has evidence and the rollback is proven.
   - **CONDITIONAL GO:** list each condition, its owner, and the time by which it must hold.
   - **NO-GO:** name the blocking gate and what would flip it.
   Missing evidence is never a pass; it is a condition or a NO-GO.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "CI is green, so it is safe." | CI covers what the tests cover. Migrations, config, scale and rollback are outside it. |
| "We can always roll back." | Not after a destructive migration, a sent notification, or a published event. Show the mechanism. |
| "It is a small change." | Small changes cause large outages when they touch shared config, schema or auth. Risk follows blast radius, not diff size. |
| "We will watch the dashboards." | Watch what number, with what stop threshold, and who is looking? Otherwise nobody is. |
| "Staging worked." | Staging lacks production data volume, traffic and partners. Say what staging did not cover. |
| "Everyone wants this out today." | Pressure is a reason to write conditions down, not to skip gates. |
| "The migration is just adding a column." | Check defaults, locks on large tables, and old code that breaks on the new shape. |
| "I will mark it GO and note risks." | A GO with open blockers is a CONDITIONAL GO at best. Be explicit. |

## Output

A decision record: verdict first, gate table with evidence, rollout and rollback plan, conditions with owners, and approvals still needed. See [references/output-template.md](references/output-template.md), [references/gate-checklist.md](references/gate-checklist.md) and [references/examples.md](references/examples.md).

## Limits

- You can read CI logs, diffs and config; you cannot see production state, data volume or who is actually on call. Label those UNVERIFIED, and checks you could not reach BLOCKED. Do not write PASSED for a pipeline or test you did not see run (use NOT RUN).
- Never deploy, approve or flip a flag yourself. The verdict is advice; approvals belong to the named humans.
- A rollback plan that has never been exercised is a hypothesis; say so.

## Related skills

- `verification-before-completion`
- `migration-safety-review`
- `observability-readiness`
- `security-boundary-review`
- `performance-budget-review`
