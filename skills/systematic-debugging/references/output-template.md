# Debug report template

```markdown
**Symptom:** <input → expected vs actual, who/when>

**Reproduction:** `<command or call>` → <observed output>   (or: "Could not reproduce, see below")

**Hypotheses checked:**
| Hypothesis | Evidence | Result |
|---|---|---|
| <cause A> | <what you looked at / ran> | ruled out / confirmed |

**Root cause:** <one sentence, with file:line>

**Explains every symptom because:** <why this cause produces the reported failure AND any related ones>

**Blast radius:** <other inputs, dates, users or features hit by the same cause>

**Fix:** <what changed and why it is at the cause, not the symptom>

**Evidence:**
- Regression test `<name>`: failed before the fix, passes after
- Full suite `<command>`: <counts>

**Not done / follow-ups:** <workarounds rejected, cleanup, monitoring>
```

## Cannot-reproduce variant

```markdown
**Could not reproduce.** For <stated inputs> the code produces <value> (`<command>` → <output>), which matches the expected behaviour.

**What I checked:** <paths, inputs, environments>

**To reproduce, I need:** <order/invoice id, the exact value the customer saw, time, logs, app version>

No code changed.
```
