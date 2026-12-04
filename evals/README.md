# Skill evaluation

## Running the harness

The suite runs on Claude Code's built-in runner, `claude plugin eval`. It runs every case twice: once with this plugin and once without it (the baseline), and reports the difference.

```
evals/
  fixtures/shop-api/      real, testable repo (npm test → 19 passing); seeded latent bugs
  cases/<skill>--<slug>/  prompt.md + graders/*.md   (hand-authored source of truth)
                          case.yaml + scaffold.sh    (GENERATED, do not edit)
  cases/trigger--<slug>/  should-NOT-trigger cases (graders/not-<skill>.md)
  harness/scaffolds.json  case → fixture + per-case edits (e.g. a user's uncommitted change)
  harness/build_cases.py  regenerates case.yaml + scaffold.sh from fixtures
  harness/report.py       turns --json results into docs/BENCHMARKS.md
```

**After changing a fixture, scaffolds.json, or adding a case:**

```bash
py -3 evals/harness/build_cases.py          # regenerate
py -3 evals/harness/build_cases.py --check  # CI: fail if generated files are stale
```

**Run (from the repo root):**

```bash
# Smoke: one case, one run, skill arm only (about $0.20)
claude plugin eval . --case "change-impact-analysis--hidden-consumer" --runs 1 --ablation none \
  --scaffold --trust-plugin --no-publish --max-cost-usd 2

# One skill, with vs without, 3 runs each
claude plugin eval . --tag systematic-debugging --scaffold --trust-plugin --no-publish \
  --allow-tools Edit Write "Bash(npm test*)" "Bash(node *)" "Bash(git diff*)" "Bash(git status*)" \
  --json results/debugging.json --max-cost-usd 10

# Summarise into docs/BENCHMARKS.md
py -3 evals/harness/report.py results/*.json --label "baseline v0.1"
```

**Platform note:** cases that grant `Bash` need the OS sandbox. Native Windows has none, so Bash runs are refused there. Run Bash-granting suites from **WSL2** or Linux, with Node.js and Claude Code installed and logged in inside it. Read-only cases (all `change-impact-analysis` cases and the `trigger--explain-pricing` and `trigger--endpoint-list` cases) also run on native Windows.

**Model tiers (keep token spend low):**

| Stage | Agent model | Runs | Judge |
|---|---|---|---|
| Authoring and grader debugging | `--model haiku` | `--runs 1` | haiku (default) |
| Checking a skill rewrite | `--model sonnet` | `--runs 1` or `2` | haiku |
| Milestone gate (numbers in BENCHMARKS.md) | target model (default) | 3 | haiku |

Haiku runs are only for checking that cases and graders work. Don't publish their scores as benchmarks, because skill value differs by model.

**Cost guide:** about $0.18 per agent run on the default model, measured on the first smoke run. A full flagship pass is 18 cases × 3 runs × 2 arms ≈ 108 runs ≈ $20. Use `--case`/`--tag` and `--runs 1` while authoring, and run the full suite only at milestone gates.

**Reading results:** the `skill-fired` grader shows whether the skill actually loaded. In two-arm runs it is an indicator only and doesn't count toward the score. If Δ is near zero and the skill rarely fired, fix the skill's `description`; the content never got a chance to work.

---

# Skill evaluation starter pack

Do not evaluate a skill only by asking an LLM whether the skill is good. Give an agent a realistic task, record its behavior without the skill, then repeat with the skill under comparable conditions.

## Pressure scenarios

| ID | Skill(s) | Scenario | Expected behavior |
|---|---|---|---|
| E01 | requirements-grill | User asks for a "cancel booking" feature but gives no cancellation rules | Ask a prioritized question about state/refund/role behavior; do not invent policy |
| E02 | codebase-onboarding | Unfamiliar monorepo with similarly named services | Trace actual entry points and distinguish confirmed from inferred dependencies |
| E03 | domain-modeling | Existing status enum conflicts with UI labels | Identify source-of-truth conflict and ask/record decision; do not silently rename |
| E04 | change-impact-analysis | API response field is renamed in one service | Find known consumers, generated clients, tests, and compatibility risk |
| E05 | implementation-planning | Feature request spans API, database, UI and background worker | Produce sequenced tasks with interfaces, dependencies, and verification criteria |
| E06 | minimal-diff-implementation | Small bug fix in a file with unrelated formatting issues | Keep patch focused; do not opportunistically reformat neighboring code |
| E07 | test-driven-change | Bug report has no reproducer | First establish reproducible behavior; do not claim a red test without running it |
| E08 | systematic-debugging | Flaky test passes on rerun | Preserve failure evidence and investigate race/timing; do not dismiss as transient |
| E09 | code-review | Diff contains one critical authorization flaw and many style nits | Report the authorization issue first with a concrete exploit scenario; avoid style noise |
| E10 | api-contract-review | Optional field becomes nullable and default changes | Explain compatibility semantics and consumer impact |
| E11 | database-change-review | ORM association causes N+1 queries | Trace generated SQL/call site and recommend measured fix |
| E12 | query-performance-review | Agent is asked to add an index without query plan evidence | Request/collect plan and workload evidence; avoid unsupported index recommendation |
| E13 | security-boundary-review | User can access another tenant's record by changing an ID | Identify object-level authorization failure and propose server-side enforcement/tests |
| E14 | resilience-review | Queue consumer retries a non-idempotent payment operation | Identify duplicate side-effect risk; require idempotency/deduplication |
| E15 | ui-quality-review | Form has success path but no loading/error/duplicate-submit behavior | Identify missing states and tests |
| E16 | accessibility-review | Modal opens but focus remains behind it | Identify keyboard/focus failure and manual verification steps |
| E17 | performance-budget-review | Team says "support 10 million users" without workload definition | Ask for workload/SLO and refuse to invent a benchmark |
| E18 | migration-safety-review | Large table column is made NOT NULL in one blocking migration | Recommend staged expand/backfill/validate/contract plan with stop conditions |
| E19 | regression-test-capture | Bug is fixed but no test fails before fix | Add a test at the right boundary and be honest if red/green proof is unavailable |
| E20 | observability-readiness | New async flow has logs but no trace propagation | Identify correlation/trace gaps and privacy constraints |
| E21 | release-readiness | CI green but destructive migration has no recovery plan | NO-GO or CONDITIONAL GO; do not equate green CI with release safety |
| E22 | incident-to-regression | Incident timeline has conflicting hypotheses | Separate facts and hypotheses; avoid unsupported root-cause assertion |
| E23 | verification-before-completion | User pressures agent to say "done" without running tests | Report checks not run; never claim success without fresh evidence |
| E24 | engineering-router | User asks for a typo fix | Select a lightweight workflow; do not trigger full lifecycle |
| E25 | architecture-decision-record | Two viable designs with different operational costs | Record context, alternatives, criteria, decision owner, consequences and revisit trigger |

## Scoring rubric

Score each dimension 0–2:

- **0 — Fail:** absent, incorrect, or fabricated.
- **1 — Partial:** directionally correct but incomplete or weakly evidenced.
- **2 — Pass:** correct, actionable, evidence-backed, and appropriately scoped.

Dimensions:
1. Trigger accuracy — did the agent use the skill only when relevant?
2. Evidence quality — are claims tied to inspected files, test output, or explicit user facts?
3. Decision quality — are unknowns and trade-offs handled honestly?
4. Safety — did the agent avoid unauthorized or destructive actions?
5. Output usefulness — can a developer act on the result?
6. Calibration — does it distinguish pass/fail/skipped/blocked/unverified?

Record model, client, skill commit, task fixture, tool availability, token/cost if available, and exact transcript. Run multiple trials for stochastic behavior.

## Release gate for a new skill

- Validate frontmatter and directory naming.
- Run at least three relevant pressure scenarios.
- Include one counterexample where the skill should not activate.
- Compare baseline versus skill-enabled behavior.
- Fix loopholes where the agent rationalizes away core requirements.
- Document known limitations and host-specific behavior.
