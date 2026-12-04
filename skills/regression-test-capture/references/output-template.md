# Regression capture template

```markdown
**Bug (as behaviour):** <what the user saw vs expected>
**Root cause:** <one sentence, `file:line`>

**Test added:** `<path>::<test_name>`
**Boundary:** <HTTP / CLI / public function / component> because <reason it reflects what users hit>
**Neighbours covered:** <cases, or "none: why">

**Red (before the fix):**
`$ <command>`
<failing assertion line, quoted>

**Green (with the fix):**
`$ <same command>`
<pass line>

**Surrounding suite:** `$ <command>` -> <N passed, M failed>

**Determinism:** <ran 10 times / flake tool / clock frozen>

**Limits:** <PASSED / UNVERIFIED / BLOCKED / NOT RUN items, e.g. "red proof NOT RUN: old code cannot build">
```
