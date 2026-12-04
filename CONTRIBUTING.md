# Contributing

## Adding or changing a skill

1. Pick one repeatable engineering failure mode. Avoid generic "be a senior engineer" wording.
2. Define the activation condition and a counterexample where the skill should not run.
3. Write observable steps and a concrete output contract.
4. State safety boundaries and what the skill cannot prove.
5. Add at least three pressure scenarios under `evals/scenarios/<skill>/` and a trigger file at `evals/trigger/<skill>.yaml`.
6. Run `python scripts/validate-skills.py` and, when available, `skills-ref validate <skill-directory>`.
7. Compare baseline and skill-enabled behavior before claiming the skill improves outcomes.

## Quality standard: when a skill is "v1-ready"

A skill ships in v1 only when it meets all of the following. Skills that do not are listed as `experimental` in `docs/CATALOG.md`.

**Content**

1. **Description** says what the skill does, when to use it, and names one situation where it should *not* be used. 60–1024 characters.
2. **Workflow** is numbered; every step produces something observable (a question, a file path, a command and its output, a table row).
3. **Output contract** is an exact template in `references/output-template.md`, linked from SKILL.md.
4. **Red flags / rationalizations** table lists the excuses agents actually gave in baseline transcripts (for example "the tests passed earlier", "this change is too small to test") with the required response to each. This is the main lever for behavior under pressure; write it from observed transcripts, not imagination.
5. **Worked examples**: at least one good and one bad example in `references/examples.md`, each short and realistic.
6. **Limits**: states what the skill cannot verify and the exact wording to use when evidence is missing (UNVERIFIED, BLOCKED, NOT RUN).
7. SKILL.md stays under 300 lines; depth lives in `references/`, linked one level deep.

**Evidence** (from the eval harness, same model and settings for both modes)

| Measure | Threshold |
|---|---|
| Average rubric score, skill vs baseline | at least +2 (out of 12) |
| Any single rubric dimension | not worse than baseline |
| Trigger accuracy (should-trigger and should-not prompts) | at least 85% |
| False triggers on other skills' prompts | none on flagship skills |
| Pressure scenarios | at least 2 adversarial, both passing in 2 of 3 trials |

Record results in `docs/BENCHMARKS.md`. Never state an improvement that the committed scenarios cannot reproduce.

## Writing rules

- Keep `SKILL.md` focused and under 500 lines.
- Use neutral, portable instructions; do not assume one model, IDE, shell, language, or cloud.
- Put detailed references and templates in adjacent files and link to them one level deep.
- Never instruct an agent to claim a test, scan, benchmark, or deployment ran unless it observed the result.
- Never include real credentials, customer data, or private repository content.
- **Never put eval answers in a skill.** Examples and red-flag tables must use scenarios different from `evals/fixtures/` and `evals/cases/` (other domains, other bugs). A skill that quotes its own test answers inflates the benchmark and teaches nothing.
- Do not add client-specific frontmatter unless it is isolated in an optional adapter.

## Review checklist

- Is the skill materially different from existing skills?
- Is its trigger precise?
- Are steps actionable and ordered?
- Are outputs and guardrails explicit?
- Does it handle missing tools and missing evidence?
- Does it have a positive test and a non-trigger/counterexample?
