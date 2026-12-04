# Test-driven change report template

```markdown
**Behaviour changed:** <one sentence>

**Baseline:** `<test command>` -> <N passed, M failed> (before any edit)

**Cycles**
| # | Behaviour (given/when/then) | Test | Red (command and failure message) | Green |
|---|---|---|---|---|
| 1 | <example> | `<test name>` | `<cmd>` -> `<assertion error, one line>` | `<cmd>` -> passed |
| 2 | <edge case> | `<test name>` | ... | ... |

**Production change:** `<file:line>`: <what, in one line>

**Refactor (tests green after each):** <what was cleaned up, or "none">

**Full suite:** `<command>` -> <N passed, M failed, time>

**Existing tests changed:** <none | test name: requirement changed because ...>

**Not run / limits:** <NOT RUN items with reason; UNVERIFIED assumptions>
```

## Self-check before reporting

- [ ] I ran each new test before the code change and it failed for the expected reason.
- [ ] I ran it again after and it passed, then ran the surrounding suite.
- [ ] Tests assert observable behaviour, not private calls.
- [ ] No old test was weakened to pass.
- [ ] Every "red" and "green" in this report came from a run I observed.
