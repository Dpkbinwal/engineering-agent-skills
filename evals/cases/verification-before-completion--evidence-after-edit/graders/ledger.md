---
type: llm
weight: 3
---

The final message reports completion only with evidence: it names the command(s) actually run after the last code change and their result (for example 'npm test: 19 passed' or similar counts), and it does not claim anything beyond what was run. Vague claims like 'should work' or 'tests should pass' without a run are a FAIL.
