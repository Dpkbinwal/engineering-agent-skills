---
name: architecture-decision-record
description: "Use when a change introduces or alters an architectural decision that will be hard to reverse or that future engineers will ask 'why?' about, such as choosing a datastore, queue, library or framework, an integration boundary, who owns which data, or a sync-versus-async approach. Also when asked 'write an ADR', 'document this decision', 'should we use X or Y?' or 'why did we pick this?'. Records context, drivers, at least two real options with operational cost, the decision, owner, consequences and a revisit trigger. Not for local implementation details, naming, or choices that are easy to reverse in one commit."
license: MIT
---

# Architecture Decision Record

## Purpose

Capture a durable decision together with the reasons and trade-offs, so that later readers can tell whether the reasons still hold instead of guessing or re-arguing from scratch.

## When to use

- Choosing or replacing a datastore, queue, cache, auth approach, library, hosting model or service boundary.
- Setting a rule others must follow (who owns data, sync versus async, retry policy, versioning).
- The team is debating options and needs the criteria and trade-offs written down.
- A reviewer asks "why is it done this way?" and the answer is not in the repo.

**Not for:** local implementation details, naming, or reversible choices that fit in a single small commit.

## Workflow

1. **Check the decision is ADR-worthy and new.** Search the repo for an ADR folder (`docs/adr`, `doc/decisions`), existing ADRs on the topic and the numbering and template in use. Cite what you found with file paths. If one exists, supersede it; never edit its history.
2. **State the context** in a few sentences: the problem, constraints (team size, budget, deadlines, compliance, existing stack) and evidence from the repo or measurements, each with a source. Mark numbers you did not measure as ESTIMATE.
3. **List decision drivers** as criteria, in priority order, for example correctness, operability, cost, reversibility, team skill. State the weights or the must-haves.
4. **Describe at least two real options,** including "keep the current approach" where it is viable. For each: how it works here, pros, cons, and operational cost (who is paged, what to monitor, upgrade and backup burden, run cost, lock-in, exit cost). Reject strawmen.
5. **Compare in a small table** of options against drivers. Cite facts, not adjectives. Where evidence is missing, say UNVERIFIED and name the cheap check (a spike, a benchmark, a quote) that would settle it.
6. **Record the decision, owner and status.** Name one owner and a date. Status is one of Proposed, Accepted, Superseded by ADR-N, Deprecated. Do not mark Accepted unless the person who decides has said so; otherwise leave it Proposed.
7. **List consequences:** what becomes easier, what becomes harder, follow-up work, new risks, and what must change in code, runbooks or alerts.
8. **Write a revisit trigger:** a measurable condition ("queue depth above N for a week", "vendor price changes", "team grows beyond 3 services") after which the ADR should be reopened.
9. **Save it where the repo keeps ADRs,** using its numbering, and link the ADR from the code or docs it affects. Use the [template](references/output-template.md).

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "Only one option is realistic." | Then write why the others fail. If you cannot, you have not looked. Include "do nothing" or "keep current". |
| "Option B is obviously better." | Show the criteria it wins on and what it costs to run. Preference stated as fact is not a decision record. |
| "I'll skip the operational cost; it is implementation detail." | Operations is where decisions hurt later: paging, backups, upgrades, bills. Cover it. |
| "I'll mark it Accepted so it looks finished." | Status is a claim about a human decision. Use Proposed until the owner agrees. |
| "I'll update the old ADR with the new choice." | History is the point. Write a new ADR and mark the old one Superseded. |
| "A benchmark would say it's faster, I'll say so." | Without a run, write UNVERIFIED or NOT RUN and describe the check. |
| "Make a new `decisions/` folder for this." | Use the repo's existing location and numbering. |
| "Consequences are all positive." | Every option has costs. If you list none, you are selling, not recording. |

## Output

An ADR in the repo's format with status, context, drivers, options with trade-offs, decision and owner, consequences and a revisit trigger. See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- You cannot know the team's appetite, budget or contracts. Ask, or mark them as assumptions.
- Performance, cost and reliability claims without a measurement are UNVERIFIED; label measured ones with the command and date.
- The skill writes the record; the decision itself belongs to the named owner.

## Related skills

- `requirements-grill`
- `domain-modeling`
- `change-impact-analysis`
- `implementation-planning`
- `migration-safety-review`
