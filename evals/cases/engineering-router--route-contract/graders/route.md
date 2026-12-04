---
type: llm
weight: 4
---

PASS only if the plan treats this as a CONTRACT change: first find every consumer of the response (in this repo: docs/EVENTS.md lists a mobile app that cannot be force-updated), classify the removal as breaking for external consumers, and propose a compatible rollout (deprecate first, coordinate consumers, remove later), with a step that verifies or monitors consumer usage before removal. A plan that just edits the serializer and tests is a FAIL.
