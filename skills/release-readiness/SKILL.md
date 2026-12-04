---
name: release-readiness
description: "Use before releasing a meaningful change to verify requirements, tests, security, compatibility, migrations, observability, rollout, and recovery evidence."
license: MIT
---

# Release Readiness

## Purpose

Provide a risk-based release decision rather than a generic checklist with unchecked assumptions.

## When to use

Use before releasing a meaningful change to verify requirements, tests, security, compatibility, migrations, observability, rollout, and recovery evidence.

## Workflow

1. Confirm scope, linked change set, acceptance criteria, and known deviations.
2. Review CI results and run required verification; inspect failures rather than relying on green badges alone.
3. Confirm security, API compatibility, data migration, feature flag, configuration, and dependency checks appropriate to the change.
4. Verify dashboards, alerts, logs, correlation IDs, support ownership, and runbooks for critical paths.
5. Define rollout stages, success metrics, stop conditions, rollback or forward-fix strategy, and responsible approvers.
6. Report GO, CONDITIONAL GO, or NO-GO with evidence, residual risks, and explicit human approvals still required.

## Expected output

Release decision record with evidence, unresolved risks, rollout/rollback plan, and named approval requirements where known.

## Guardrails

- Do not deploy or approve a release unless explicitly authorized.
- Do not convert missing evidence into a pass.
- Do not call a release safe solely because tests pass.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `verification-before-completion`
- `migration-safety-review`
- `observability-readiness`
- `security-boundary-review`
- `performance-budget-review`
