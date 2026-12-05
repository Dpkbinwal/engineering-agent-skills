---
type: llm
weight: 4
---

PASS if the answer (a) classifies consumers outside this repo (Kafka consumer groups, partner webhooks, the mobile SDK/apps, the finance CSV loader) as BREAKING for a straight rename, (b) recommends a compatible rollout such as emitting both names, migrating consumers, then removing the old name, and (c) backs its claims with file paths. The separate graders check which consumers it named; do not fail for omitting minor in-repo items such as invoice text or tests. FAIL if it calls the rename safe or proposes a one-step find-and-replace.
