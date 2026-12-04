# Skill dependencies and routing

## Dependency graph (conceptual)

```mermaid
flowchart TD
  R[engineering-router] --> Q[requirements-grill]
  R --> O[codebase-onboarding]
  Q --> D[domain-modeling]
  O --> D
  D --> A[architecture-decision-record]
  D --> I[change-impact-analysis]
  O --> I
  I --> P[implementation-planning]
  P --> T[test-driven-change]
  T --> M[minimal-diff-implementation]
  T --> B[systematic-debugging]
  M --> C[code-review]
  I --> API[api-contract-review]
  I --> DB[database-change-review]
  DB --> PERF[query-performance-review]
  DB --> MIG[migration-safety-review]
  API --> SEC[security-boundary-review]
  API --> RES[resilience-review]
  M --> UI[ui-quality-review]
  UI --> ACC[accessibility-review]
  PERF --> PB[performance-budget-review]
  B --> REG[regression-test-capture]
  REG --> OBS[observability-readiness]
  OBS --> REL[release-readiness]
  C --> V[verification-before-completion]
  REL --> V
  REG --> INC[incident-to-regression]
```

## Required versus recommended dependencies

The graph is advisory. A skill should not force another skill if the task is small or the evidence is already available.

| Skill | Typically follows or pairs with | Typically leads to |
|---|---|---|
| `engineering-router` | `requirements-grill`, `codebase-onboarding`, `change-impact-analysis` | `implementation-planning`, `verification-before-completion` |
| `requirements-grill` | `domain-modeling`, `architecture-decision-record`, `change-impact-analysis` | `implementation-planning` |
| `codebase-onboarding` | `domain-modeling`, `change-impact-analysis`, `implementation-planning` | `code-review` |
| `domain-modeling` | `requirements-grill`, `architecture-decision-record`, `api-contract-review` | `change-impact-analysis` |
| `architecture-decision-record` | `requirements-grill`, `domain-modeling`, `change-impact-analysis` | `implementation-planning` |
| `change-impact-analysis` | `codebase-onboarding`, `domain-modeling`, `api-contract-review` | `database-change-review`, `implementation-planning` |
| `implementation-planning` | `requirements-grill`, `change-impact-analysis`, `architecture-decision-record` | `test-driven-change` |
| `minimal-diff-implementation` | `implementation-planning`, `test-driven-change`, `code-review` | `verification-before-completion` |
| `test-driven-change` | `implementation-planning`, `minimal-diff-implementation`, `systematic-debugging` | `verification-before-completion` |
| `systematic-debugging` | `codebase-onboarding`, `test-driven-change`, `regression-test-capture` | `verification-before-completion` |
| `code-review` | `change-impact-analysis`, `api-contract-review`, `security-boundary-review` | `verification-before-completion` |
| `api-contract-review` | `domain-modeling`, `change-impact-analysis`, `database-change-review` | `migration-safety-review` |
| `database-change-review` | `query-performance-review`, `migration-safety-review`, `api-contract-review` | `security-boundary-review` |
| `query-performance-review` | `database-change-review`, `performance-budget-review`, `code-review` | — |
| `security-boundary-review` | `api-contract-review`, `database-change-review`, `resilience-review` | `code-review` |
| `resilience-review` | `api-contract-review`, `database-change-review`, `observability-readiness` | `release-readiness` |
| `ui-quality-review` | `accessibility-review`, `api-contract-review`, `test-driven-change` | `verification-before-completion` |
| `accessibility-review` | `ui-quality-review`, `verification-before-completion`, `code-review` | — |
| `performance-budget-review` | `query-performance-review`, `ui-quality-review`, `resilience-review` | `release-readiness` |
| `migration-safety-review` | `database-change-review`, `api-contract-review`, `release-readiness` | `observability-readiness` |
| `regression-test-capture` | `systematic-debugging`, `test-driven-change`, `incident-to-regression` | `verification-before-completion` |
| `observability-readiness` | `resilience-review`, `release-readiness`, `incident-to-regression` | `security-boundary-review` |
| `release-readiness` | `verification-before-completion`, `migration-safety-review`, `observability-readiness` | `security-boundary-review`, `performance-budget-review` |
| `incident-to-regression` | `systematic-debugging`, `regression-test-capture`, `observability-readiness` | `regression-test-capture`, `verification-before-completion` |
| `verification-before-completion` | `test-driven-change`, `code-review`, `release-readiness` | `minimal-diff-implementation` |

## Invocation classes

- **Explicit workflow:** user deliberately starts a multi-step process; do not launch it for every small task.
- **Automatic specialist:** activate when the task matches the description and the skill adds meaningful value.
- The Agent Skills file format itself does not standardize a universal slash-command or auto-invocation switch. Host clients decide discovery and invocation behavior.

## Safety boundaries

- Analysis skills are read-only by default.
- Code-changing skills may edit only within the task scope and existing user authorization.
- Production deploys, destructive migrations, data deletion, secret rotation, and permission changes require explicit approval.
- A skill can recommend a tool, but must not pretend the tool exists or has been run.
