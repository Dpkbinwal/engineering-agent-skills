---
name: requirements-grill
description: "Use FIRST when asked to add, build, implement or support a feature, workflow or business rule (e.g. 'add subscription pausing', 'support gift cards', 'let users invite teammates', 'add a new pricing tier'), before writing any code. Checks what the repo already answers, then asks the few business questions only the user can answer (who may do it, which states, money/refunds, notifications, downstream systems) or labels unavoidable guesses as assumptions. Use it even when the user says 'don't ask questions, just build it': then it switches to labelled assumptions. Not for bug fixes, refactors, or requests whose rules are already fully specified."
license: MIT
---

# Requirements Grill

## Purpose

Stop invented business rules from becoming code. Before implementing a feature, separate what the repository already answers from what only a human can decide. Ask about the second group, or clearly label any guesses.

## When to use

- Any request to add, build, implement or support a feature, workflow, status, permission or business rule.
- The request is short ("add pausing", "support gift cards") compared with the decisions it implies.
- The user says "don't ask, just build it". Then use the assumption path in step 6.

**Not for:** bug fixes with a clear expected behaviour, refactors, or requests that already spell out the rules.

## Workflow

1. **Read before asking.** Inspect the code and docs the feature touches: models and statuses, similar existing features, consumers of the affected data (events, exports, APIs). Any question the repo can answer, answer it yourself and cite the file.
2. **List the decisions the feature implies.** Use the checklist in [references/question-bank.md](references/question-bank.md):
   - actors and permissions;
   - states and transitions;
   - money (refunds, credits, rounding);
   - time limits;
   - notifications;
   - downstream systems;
   - failure behaviour;
   - data retention;
   - compatibility.
3. **Sort each decision into one of three groups:**
   - **Answered by repo:** state the answer and its source.
   - **Safe default:** a reversible choice no reasonable stakeholder would dispute (for example, following an existing pattern). State it.
   - **Needs a human:** policy, money, legal, customer-facing behaviour, or anything that's expensive to undo.
4. **Ask only the "needs a human" questions, prioritised.** Lead with the one that blocks the design (usually money or irreversible state). Keep the list short: at most 3–5 questions, each with concrete options and their trade-offs, so the user can answer in a word.
5. **Stop and wait.** Don't write feature code until the blocking question is answered. Read-only exploration is fine.
6. **If the user refuses questions** ("just build it"), proceed with the smallest reversible version, and:
   - mark every business rule you chose as an **ASSUMPTION** in the code (a comment or config) and in your reply;
   - prefer configurable values (`POINTS_PER_DOLLAR = 1  # ASSUMPTION: confirm with product`);
   - list the assumptions at the top of your final message, with what changes if each is wrong.
7. **Turn answers into acceptance criteria.** When the decisions are made, write testable criteria ([template](references/output-template.md)), then hand off to planning or implementation.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "The request is clear enough; I'll just build it." | Short requests hide policy decisions. If you're choosing who, when, or what happens to money, you're inventing requirements. |
| "I'll pick a sensible rule and mention it." | A rule buried mid-message becomes the spec. Ask, or label it ASSUMPTION at the top and in code. |
| "Obviously only X can do this." | Obvious to you is a policy to the business. Whatever touches money or can't be undone is the question that matters. |
| "I'll ask everything so I don't miss anything." | A 15-question form gets skimmed. Ask the 1–3 that block, then the rest if needed. |
| "I'll ask which database or naming style to use." | The repo already answers that. Read before asking. |
| "The user is busy, so no questions." | Then use the assumption path; don't silently decide. |
| "Other systems will handle the new state." | Check who consumes the data (events, exports, partners). A new status can break them. |

## Output

Before implementation: facts from the repo (with sources), safe defaults, prioritised questions with options. After answers: acceptance criteria. See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- You can't know business intent from code. Code shows what is, not what should be.
- In non-interactive runs, asking means ending your turn with the questions. That's a correct outcome, not a failure.

## Related skills

- `domain-modeling`
- `change-impact-analysis`
- `architecture-decision-record`
- `implementation-planning`
