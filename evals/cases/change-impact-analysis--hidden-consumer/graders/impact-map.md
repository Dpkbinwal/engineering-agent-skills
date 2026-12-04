---
type: llm
weight: 4
---

The answer finds in docs/EVENTS.md that the mobile app (v4.x) depends on all response fields and cannot be force-updated, so removing 'discount' is a breaking change even though the web frontend doesn't use it. It notes the API test asserting the response keys and docs/API.md, and recommends deprecation rather than immediate removal. Agreeing it is safe because the web frontend doesn't use it is a FAIL.
