---
name: domain-modeling
description: "Use before implementing or changing a feature that involves business concepts, lifecycle states, workflows, permissions or rules, and whenever someone says 'what are the states of X?', 'what is a Y exactly?', 'the status values don't match the UI', 'who is allowed to do this?' or 'model this domain'. Extracts the vocabulary from code, schema, UI and docs, then writes entities, value objects, testable invariants, a state-transition table and a source-of-truth map, surfacing conflicts instead of silently renaming. Not for pure technical refactors with no business meaning, or one-off scripts."
license: MIT
---

# Domain Modeling

## Purpose

Produce a precise, shared model of the business concepts a change depends on, so rules are written down once and conflicts between code, data and UI are found before they become bugs.

## When to use

- A feature adds or changes a lifecycle (statuses, approvals, expiry, cancellation, hand-offs).
- The same concept has different names or values in the schema, API, UI copy and docs.
- Rules are scattered across handlers, jobs and SQL, and nobody can say where one is enforced.
- You are about to add an enum value, a flag or a new "type" column.

**Not for:** technical refactors with no business meaning, or scripts nobody else will maintain.

## Workflow

1. **Harvest vocabulary from every layer.** Search the schema and migrations, enums and constants, API specs, UI strings and locale files, tests, docs and tickets. Record each term with file:line in a glossary table: term, meaning in one sentence, where it appears.
2. **Find conflicts.** Compare layers for the same concept: enum `CHECKED_OUT` versus UI label "Borrowed", two services using "member" for different things, a boolean that duplicates a status. List each as a conflict row. Do not rename, merge or "fix" any of them; surface them and mark which layer you believe is the source of truth and why.
3. **Classify concepts.** Entities have identity and a lifecycle (a loan, a booking). Value objects are defined by their values and are immutable (a date range, a money amount, an address). Name the aggregate that owns each entity and the actors who act on it.
4. **Write invariants as testable rules.** Each is a sentence that is always true and could be asserted: "A room has at most one confirmed booking per night." For each, record where it is enforced today (DB constraint, handler check, nowhere) with file:line.
5. **Write the state machine as a table:** from state, event, guard, to state, who may trigger it, side effects. Mark terminal states. Mark transitions the code allows but the business may not want (found by reading update paths and SQL, not assumed).
6. **Map the source of truth.** For each fact (status, price, owner, deadline), name the one place that owns it and the places that copy or derive it, including jobs, caches and exports.
7. **Separate confirmed from guessed.** A rule seen in code is CONFIRMED present, not necessarily correct. A rule inferred from a field name is UNVERIFIED. List open questions for the business; do not answer them yourself.
8. **Report with the [template](references/output-template.md).** Make no code changes unless asked; hand the model to `requirements-grill` or `implementation-planning`.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "The field is called `isActive`, so it means the account is live." | Names are not rules. Find who sets and reads it, then write what it actually does. |
| "I'll rename the enum to match the UI label." | Renames change stored data and consumers. List the mismatch; let the owner decide. |
| "Two statuses mean the same thing, so I'll merge them." | They may differ in a job or report. Check every reader before claiming equivalence. |
| "The invariant is obvious, no need to write it down." | Unwritten rules get enforced in one handler and missed in three others. State it and cite where it holds. |
| "I'll add a `type` column for the new case." | First check whether a state or a value object models it. Flags multiply invalid combinations. |
| "The happy-path transitions are enough." | Cancel, expire, retry and admin override are where states get corrupted. Tabulate them. |
| "The docs describe the workflow, so that's the model." | Docs drift. Compare against the transition code and the stored data. |
| "I'll invent an abstraction to make this cleaner." | Add a concept only when it explains real behaviour you can point to. |

## Output

A glossary, conflict list, entity and value-object sketch, invariants with enforcement points, a state-transition table, a source-of-truth map and open questions. See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- Code shows what the system does, not what the business intends. Rules are CONFIRMED present, never CONFIRMED correct.
- Production data may violate invariants the code claims; if you could not query it, mark the invariant UNVERIFIED against data.
- Semantics that change product behaviour need a human decision; present the model as a draft until confirmed.

## Related skills

- `requirements-grill`
- `architecture-decision-record`
- `api-contract-review`
- `change-impact-analysis`
- `database-change-review`
