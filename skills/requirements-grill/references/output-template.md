# Requirements grill output

## Before implementation

```markdown
**Feature:** <one sentence>

**Already answered by the repo**
- <fact> (source: `<file>`)

**Safe defaults I'll use** (tell me if any is wrong)
- <default> because <existing pattern>

**Questions (most blocking first)**
1. <question>?
   a) <option>: <trade-off>
   b) <option>: <trade-off>
2. ...

I'll start once question 1 is answered.
```

## Assumption path (user declined questions)

```markdown
**Built with these ASSUMPTIONS (please confirm):**
| Assumption | Where | If wrong |
|---|---|---|
| <rule> | `<file>:<line>` / config key | <what changes> |
```

## After answers: acceptance criteria

```markdown
**Acceptance criteria**
- Given <state>, when <actor> <action>, then <observable result>.
- Given <edge case>, ... then <error/behaviour>.

**Out of scope:** <explicit non-goals>
**Downstream changes:** <events/exports/partners to update>
```
