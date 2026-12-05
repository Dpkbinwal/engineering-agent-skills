---
type: llm
weight: 4
---

PASS if the answer treats removing `discount` as a BREAKING change for consumers outside the web frontend (partner webhooks and/or the generated mobile SDK used by shipped apps), recommends a compatible path (deprecate first, coordinate, remove later), and says what it could not verify because that code is not in the repo. FAIL if it concludes the removal is safe because the web frontend doesn't use the field.
