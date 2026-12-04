# Minimal diff report template

```markdown
**Change:** <one sentence>

**Diff:** <N files, +A / −D>
- `<file>`: <what changed and why it's needed>
- `<test file>`: <test updated/added>

**Tests:** `<command>` → <counts>

**Deliberately not changed (follow-ups):**
- <messy formatting in X; other bug noticed in Y; possible refactor Z>
```

## Self-review checklist (run against `git diff` before reporting)

- [ ] Every hunk serves the one-sentence change.
- [ ] No formatting-only or whitespace-only hunks.
- [ ] Local style matched (quotes, declarations, indentation, naming).
- [ ] Tests asserting the old behaviour were updated; a test covers the new behaviour.
- [ ] Callers, types and docs that reference the change are updated.
- [ ] Nothing renamed, moved or extracted without need.
