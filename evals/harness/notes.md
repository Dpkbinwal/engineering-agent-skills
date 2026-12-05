## How to read these numbers

- **Not yet a v0.5 gate pass.** Of the read-only cases, `requirements-grill--repo-answers-first` and all three trigger cases hit the account's 5-hour usage limit on the final run. The trigger rows come from the earlier baseline, run before the skill rewrites. Errored runs are excluded, not scored as 0.
- **Shell cases are pending.** `verification-before-completion`, `systematic-debugging` and `minimal-diff-implementation` need Bash, which needs the Linux sandbox (WSL2). See `scripts/setup-wsl-evals.sh`.
- **Three runs per arm is a small sample.** Treat differences under about 0.3 on a single case as noise.

## Findings so far

1. **`requirements-grill` is the clearest win.** Without it, the agent implements order cancellation straight away and invents the policy (score 0.14). With it, the agent asks about paid orders and refunds first (1.00, 3 of 3 runs). Before the description named "add/build/implement a feature", the skill never loaded at all. Triggering mattered as much as content.
2. **`change-impact-analysis` adds little on a strong model.** The baseline already finds hidden consumers (Kafka config, partner webhooks, a refund job using the current tax rate). The one gain (+0.38, hidden consumer) is within judge noise. Candidate for `experimental` unless harder cases show a gap.
3. **The router helps on features (+0.27) but missed "how should we go about it?"** It never loaded on that phrasing (0/3). The description now covers it.
4. **The LLM judge was too strict.** Rubrics demanding "ALL of these" failed strong answers (for example, a rename analysis naming all six external consumers). The rubrics are now split: regex graders check each consumer, and the judge checks only the core judgement. The `rename-customer-id` −0.21 is from the old rubric.
5. **No false triggers** on the explain, list-endpoints and typo prompts.

## Data hygiene

The first rewrite of `requirements-grill` had eval prompts in its description ("add order cancellation", "add loyalty points"), and `change-impact-analysis` used the eval's field name. Both were caught by a leakage scan and fixed before the gate run. `CONTRIBUTING.md` now forbids eval content in skills.
