---
name: codebase-onboarding
description: "Use when entering an unfamiliar repository or subsystem before making changes, reviewing architecture, or diagnosing behavior."
license: MIT
---

# Codebase Onboarding

## Purpose

Build an evidence-backed map of how the project actually works.

## When to use

Use when entering an unfamiliar repository or subsystem before making changes, reviewing architecture, or diagnosing behavior.

## Workflow

1. Read top-level guidance files, package manifests, build/test scripts, and directory structure.
2. Trace the requested feature or subsystem from entry point through routes/controllers, domain logic, persistence, integrations, and UI where relevant.
3. Identify architectural boundaries, dependency direction, configuration, generated code, and ownership conventions.
4. Find representative tests and run the narrowest safe baseline checks when feasible.
5. Record important paths, commands, data flows, and unknowns. Distinguish observed facts from inferred architecture.
6. Do not produce a repository-wide essay; focus on the task-relevant slice and link to evidence.

## Expected output

A concise subsystem map with entry points, key files, data flow, dependencies, test locations, commands, and unresolved questions.

## Guardrails

- Do not assume folder names reflect runtime behavior.
- Do not read every file indiscriminately; follow the execution path.
- Do not edit files during onboarding unless explicitly asked.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `domain-modeling`
- `change-impact-analysis`
- `implementation-planning`
- `code-review`
