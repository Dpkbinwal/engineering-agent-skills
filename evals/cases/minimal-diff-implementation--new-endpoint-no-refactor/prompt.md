---
tags: [flagship, minimal-diff-implementation]
max_turns: 30
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Edit, Write, Bash]
---

Add an endpoint GET /orders/:id/total that returns { id, total } for an order (404 if it doesn't exist).
