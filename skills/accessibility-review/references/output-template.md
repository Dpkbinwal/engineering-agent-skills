# Accessibility findings template

```markdown
**Scope:** <journey and components reviewed; browser, OS and assistive tech used, or "none">

**Verdict:** <N blockers, M serious, K moderate | No findings in what was checked>. Not a conformance statement.

## Findings

| # | Priority | Element (file:line or selector) | User affected | Criterion | Observed how | Fix |
|---|---|---|---|---|---|---|
| 1 | Blocker | `<div class="btn" onclick>` `Hold.vue:30` | Keyboard, screen reader | 2.1.1, 4.1.2 | Read markup; Tab skips it | Use `<button>` |
| 2 | Serious | Modal `Hold.vue:55` | Keyboard, screen reader | 2.4.3 | Manual: focus stays on page behind | Move focus in, return to trigger on close |

## Checks run

| Check | Method | Result | Status |
|---|---|---|---|
| Automated scan | `<axe/pa11y command>` | 3 violations (listed above) | PASSED (ran) |
| Keyboard walkthrough | manual | blocked at step 4 | FAILED |
| Screen reader announcements | not available | needs NVDA/VoiceOver | UNVERIFIED |
| Reduced motion, zoom 400% | manual | not done | NOT RUN |

**Not covered:** <components, pages, assistive tech, languages not tested>
```

## Rules

- Priority: Blocker (cannot finish the task), Serious (finish with major difficulty), Moderate (friction).
- Cite a criterion only for an observed failure. Say how it was observed.
- "Automated scan clean" is never a verdict on its own.
