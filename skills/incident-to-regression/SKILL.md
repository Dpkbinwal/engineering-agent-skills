---
name: incident-to-regression
description: "Use after a production incident, outage or customer-impacting failure when asked to write the postmortem, incident review, RCA or 'what went wrong and how do we stop it happening again?'. Builds an evidence-based timeline, separates facts from hypotheses, finds contributing factors without blame, and turns each into a prevention item with an owner and a verifying test or alert. Not for debugging a failure that is still in progress (use systematic-debugging)."
license: MIT
---

# Incident to Regression

## Purpose

Turn an incident into durable protection: what happened (facts), why it was possible (contributing factors, stated only as strongly as the evidence allows), and what will catch it next time (tests, alerts, safeguards, each with an owner).

## When to use

- After an outage, data problem, bad deploy or customer-impacting failure, when someone asks for a postmortem, RCA or lessons learned.
- When a ticket says "make sure this never happens again".
- When an incident write-up blames a person or names a single "root cause" with no evidence.

**Not for:** a failure still in progress (use `systematic-debugging`) or a routine bug with no operational impact.

## Workflow

1. **Collect sources and list gaps.** Gather alerts, logs, deploy history, chat timeline, tickets and dashboards. Write down what you actually have (file, link, query) and what is missing. No source means no claim.
2. **Build the timeline from facts only.** One row per event: timestamp with timezone, what happened, source. Include detection time and resolution time. Mark gaps ("12 min with no data") instead of filling them.
3. **Quantify impact.** Who was affected, for how long, what failed (errors, wrong data, delays), and how that was measured. Use counts from logs or dashboards; label estimates as estimates.
4. **Split the analysis into four lists:** confirmed facts, hypotheses (each with the evidence that would confirm or reject it), contributing factors, unknowns. Do not move an item up without evidence.
5. **Find contributing factors, not one culprit.** Ask for each layer: what triggered it, why the code or config allowed it, why tests did not catch it, why monitoring was slow, why recovery took as long as it did. Name a single "root cause" only when you reproduced the failure or showed the mechanism in the code (cite file:line or a reproduction command and output).
6. **Write blameless statements.** Describe systems and decisions in context ("the deploy had no pre-check for X"), not people ("Sam forgot X"). Names appear only as role owners of action items.
7. **Capture the regression.** Reproduce the failure at the right layer and add a test that fails on the old behaviour; hand the mechanics to `regression-test-capture`. If it cannot be reproduced, say so and propose the closest guard.
8. **Write prevention items.** Use the [action list format](references/output-template.md): each item has a type (prevent, detect, recover), an owner or "UNASSIGNED", a due date or priority, and a verification (the test, alert, or drill that proves it works). Items without verification are wishes.
9. **Report** with the [incident review template](references/output-template.md). Redact customer data and secrets.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "The root cause is the engineer's mistake." | People act inside systems. Ask why the system let the mistake reach production. Blame ends the learning. |
| "It was obviously the deploy." | Timing is correlation. Show the mechanism, or label it a hypothesis. |
| "One root cause is a cleaner story." | Incidents usually need several conditions. List all contributing factors. |
| "We will add better testing." | Which test, at what layer, owned by whom, failing on which old behaviour? Vague actions do not ship. |
| "Fill the timeline gap with what probably happened." | A guess in a timeline reads as fact later. Mark the gap and name who can fill it. |
| "Action items can be assigned later." | Unowned items are not done. Mark UNASSIGNED visibly and ask. |
| "Paste the failing request so people can see." | Logs and payloads carry personal data and tokens. Quote the shape, redact values. |
| "The fix is deployed, so we are done." | A fix without a regression test or alert is a hope. Verify prevention, not only the patch. |

## Output

An incident review: summary, impact, timeline, facts versus hypotheses, contributing factors, regression protection, and prevention items with owner and verification. See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- You see only the artefacts you are given. If logs have rotated or dashboards are unreachable, label the affected claims UNVERIFIED or BLOCKED and name who holds the evidence.
- Do not report a regression test, alert or drill as done unless its output is in this session (use NOT RUN otherwise).
- Do not assign owners or deadlines that nobody agreed to; propose them and mark UNASSIGNED where unknown.

## Related skills

- `systematic-debugging`
- `regression-test-capture`
- `observability-readiness`
- `verification-before-completion`
- `release-readiness`
