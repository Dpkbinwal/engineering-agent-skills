---
name: security-boundary-review
description: "Use when a change affects authentication, authorization, roles, tenants, secrets, user input, file handling, integrations, or sensitive data."
license: MIT
---

# Security Boundary Review

## Purpose

Review security at trust boundaries and verify that access is enforced server-side.

## When to use

Use when a change affects authentication, authorization, roles, tenants, secrets, user input, file handling, integrations, or sensitive data.

## Workflow

1. Identify actors, assets, trust boundaries, entry points, and sensitive data touched by the change.
2. Trace authentication separately from authorization; verify object-, function-, and tenant-level access checks.
3. Check validation, output encoding, injection surfaces, SSRF, path traversal, deserialization, secrets, and unsafe redirects where relevant.
4. Review logging and error responses for credential, token, personal-data, or internal-detail leakage.
5. Inspect dependency and configuration risks using available project tools; report tool coverage and versions.
6. Create abuse cases and tests for unauthorized, cross-tenant, malformed, replayed, and privilege-escalation attempts.

## Expected output

Threat surface, prioritized findings, abuse cases, remediation guidance, and security-test evidence.

## Guardrails

- Do not claim a system is secure based on a limited code review.
- Do not print or copy secrets into reports.
- Do not perform intrusive testing against systems without authorization.

## Completion check

Before finishing, confirm that:
- The output is grounded in inspected evidence.
- Unknowns and assumptions are explicitly labelled.
- No action was taken outside the user's authorization.
- Verification status is accurate; unrun checks are not described as passed.

## Related skills

- `api-contract-review`
- `database-change-review`
- `resilience-review`
- `code-review`
