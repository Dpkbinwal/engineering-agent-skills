---
name: engineering-router
description: "Use at the start of a non-trivial software task (feature, bug, performance problem, schema or API change, UI work, incident, security-sensitive change, release) to classify it, judge its risk, and pick the smallest set of engineering skills to run, in order. Also use when the user asks 'how should we approach this?', 'how should we go about it?', 'what's the plan?' or 'where do we start?' for a change. Not for trivial edits (typos, comments, renames in one file), which should just be done and verified."
license: MIT
---

# Engineering Router

## Purpose

Pick the smallest workflow that covers the task's real risk. Skipping a needed check is costly, and so is running a heavyweight process on a typo. This skill decides which other skills run, in what order, and why.

## When to use

- At the start of a feature, bug fix, performance problem, schema/API change, UI change, incident, security-sensitive change or release.
- When the user asks how to approach a task.

**Not for:** trivial edits (typo, comment, one-line copy change). Do them, then run `verification-before-completion`.

## Workflow

1. **Classify the task** using one primary type from the route table below. If two apply (for example, a bug in a database query), take the higher-risk route and add the other's specialist skills.
2. **Score the risk** from what you can see in the repo (not guesses). Count the risk signals:
   - touches money, auth, permissions or personal data;
   - changes a contract other code depends on (API, event, schema, shared module, config);
   - irreversible or hard to roll back (data migration, deletes, external side effects);
   - unclear requirements;
   - unfamiliar code (no prior exploration this session);
   - production or customer-facing impact.
   0 signals = **low**, 1–2 = **medium**, 3+ = **high**.
3. **Pick the route** from the table. Then trim it:
   - drop `requirements-grill` if the rules are fully specified;
   - drop `codebase-onboarding` if you already know the code;
   - add specialist reviews only for the signals present.
   Low risk uses the short form, high risk the full form.
4. **State the plan in 3–6 lines** before starting: type, risk and signals, the skills in order, and any human decision needed up front. Use the [output template](references/output-template.md).
5. **Run the skills in order.** Each one's output feeds the next. Don't start implementation skills while a blocking question from `requirements-grill` is open.
6. **Always finish with `verification-before-completion`.** That's the only skill every route shares.

## Route table

| Type | Short form (low risk) | Full form (medium/high risk) |
|---|---|---|
| Trivial edit | edit → `verification-before-completion` | n/a |
| Bug | `systematic-debugging` → `regression-test-capture` → `verification-before-completion` | + `change-impact-analysis` (if the fix touches shared code) → `minimal-diff-implementation` → `code-review` |
| Feature | `requirements-grill` → `minimal-diff-implementation` → `verification-before-completion` | `requirements-grill` → `codebase-onboarding` → `domain-modeling` → `change-impact-analysis` → `implementation-planning` → `test-driven-change` → `minimal-diff-implementation` → `code-review` → `verification-before-completion` |
| Contract change (API, event, field rename/removal) | `change-impact-analysis` → `api-contract-review` → `verification-before-completion` | + `implementation-planning` → `observability-readiness` → `release-readiness` |
| Database / ORM / migration | `database-change-review` → `verification-before-completion` | + `query-performance-review` (if latency) → `migration-safety-review` → `security-boundary-review` (if tenant data) → `release-readiness` |
| Performance | `performance-budget-review` → `query-performance-review` (if DB) → `verification-before-completion` | + `change-impact-analysis` → `observability-readiness` |
| UI | `ui-quality-review` → `accessibility-review` → `verification-before-completion` | + `requirements-grill` → `api-contract-review` (if API changes) |
| Security-sensitive | `security-boundary-review` → `verification-before-completion` | `change-impact-analysis` → `security-boundary-review` → `api-contract-review` → `code-review` → `verification-before-completion` |
| Distributed / external calls | `resilience-review` → `verification-before-completion` | + `observability-readiness` → `release-readiness` |
| Incident | `incident-to-regression` → `systematic-debugging` → `regression-test-capture` → `verification-before-completion` | + `observability-readiness` |
| Release | `release-readiness` → `verification-before-completion` | `code-review` → specialist reviews → `migration-safety-review` (if applicable) → `release-readiness` |

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "Run all the skills to be safe." | Process has a cost. Unneeded steps bury the important ones. Route by risk signals. |
| "It's small, skip everything." | Small diffs to money, auth or contracts are high risk. Count the signals, not the lines. |
| "The bug is obvious; skip debugging." | The short bug route is already small. Reproduce first. |
| "Requirements are probably fine." | If you'd be choosing a business rule, they aren't. Use `requirements-grill`. |
| "I'll decide the route as I go." | State it up front so the user can correct it before work starts. |
| "Verification can be skipped on this route." | Every route ends with `verification-before-completion`. |

## Output

A short routing note (type, risk and signals, ordered skills, human decisions needed). See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- Risk scoring uses what is visible in the repo. If you haven't looked yet, say "provisional" and revisit after onboarding.
- Host agents decide whether skills load automatically. This skill can recommend a skill, but can't force it to load.

## Related skills

- `requirements-grill`
- `codebase-onboarding`
- `change-impact-analysis`
- `systematic-debugging`
- `implementation-planning`
- `verification-before-completion`
