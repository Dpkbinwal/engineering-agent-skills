# Recommended workflows

These are recipes, not mandatory pipelines. Use the smallest workflow that addresses the risk.

## 1. New feature: idea to implementation

`requirements-grill` → `codebase-onboarding` → `domain-modeling` → `architecture-decision-record` (if a material decision exists) → `change-impact-analysis` → `implementation-planning` → `test-driven-change` → `minimal-diff-implementation` → relevant specialist reviews → `code-review` → `verification-before-completion`.

## 2. Small, well-understood bug

`systematic-debugging` → `regression-test-capture` → `minimal-diff-implementation` → `verification-before-completion`.

Use `test-driven-change` where the test-first sequence is practical; the regression-capture skill explains how to preserve the confirmed defect.

## 3. Cross-service change

`codebase-onboarding` → `domain-modeling` → `change-impact-analysis` → `api-contract-review` → `resilience-review` → `implementation-planning` → `test-driven-change` → `code-review` → `observability-readiness` → `release-readiness`.

## 4. Database or ORM change

`codebase-onboarding` → `database-change-review` → `query-performance-review` (if performance-sensitive) → `migration-safety-review` (if schema/data migration) → `security-boundary-review` (if tenant/data access changes) → `test-driven-change` → `verification-before-completion`.

## 5. UI change

`requirements-grill` (if ambiguous) → `ui-quality-review` → `accessibility-review` → `api-contract-review` (if API changes) → `test-driven-change` → `verification-before-completion`.

## 6. Production incident

`incident-to-regression` → `systematic-debugging` → `regression-test-capture` → `observability-readiness` → `verification-before-completion`.

## 7. Pre-release checkpoint

`code-review` → relevant specialist reviews → `migration-safety-review` (if applicable) → `observability-readiness` → `performance-budget-review` (if relevant) → `release-readiness` → `verification-before-completion`.

## 8. Security-sensitive change

`change-impact-analysis` → `security-boundary-review` → `api-contract-review` → `database-change-review` (if persistence is involved) → `resilience-review` (if external boundaries are involved) → `code-review` → `verification-before-completion`.

## Workflow rules

- Do not invoke skills merely because they exist in the catalogue.
- Specialist skills may be run in parallel only when their work does not depend on each other's findings.
- Do not run code-writing and independent review concurrently on the same mutable working tree.
- Human approval is required for destructive operations, production actions, security exceptions, and unresolved product decisions.
