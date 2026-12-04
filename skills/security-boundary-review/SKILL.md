---
name: security-boundary-review
description: "Use when code or config handles untrusted input, authentication, authorization, user or tenant data, file uploads, secrets, admin or internal endpoints, or third-party callbacks, and when asked 'is this secure?', 'can user A see user B's data?', 'review auth/permissions', 'is this endpoint safe to expose?' or before shipping a new endpoint, role or integration. Traces trust boundaries and checks server-side enforcement, object-level access, tenant isolation, validation, secrets and denial-path tests. Not for a full penetration test or compliance audit."
license: MIT
---

# Security Boundary Review

## Purpose

Find where untrusted input crosses into trusted code or data, and verify that the server enforces who may do what at each crossing. Findings cite code and a concrete abuse case, not generic advice.

## When to use

- A new or changed endpoint, job, webhook receiver, upload, admin tool, role, permission, token or integration.
- Anything that reads or writes data belonging to a user, account, workspace or tenant.
- Handling of secrets, credentials, redirects, file paths, URLs, queries built from input, or deserialisation.

**Not for:** a full penetration test, compliance audit, or dependency vulnerability scanning (state that those need dedicated tooling).

## Workflow

1. **Map the boundary.** For the change, list every entry point (route, handler, queue consumer, cron, webhook), who can call it (anonymous, user, tenant admin, service, internal network), and what it touches (tables, files, external calls). Cite file:line for each.
2. **Authentication:** confirm each entry point requires it or is deliberately public. Look for routes registered outside the auth middleware, health/debug/admin paths, and tokens accepted but never verified (signature, expiry, audience).
3. **Authorization at object level.** For each handler that takes an id (`/bookings/{id}`, `?workspace=`, a body field), find the line that checks the caller may access that specific object. A role check or login check is not enough: user A passing user B's id is the classic IDOR. Write the abuse request explicitly: "as user A, `GET /invoices/<B's id>`".
4. **Tenant isolation.** Verify that every query on tenant data filters by the tenant taken from the authenticated session, not from a request parameter; check joins, background jobs, caches (keys include tenant), search indexes, exports and file storage paths. Consider row-level security as defence in depth.
5. **Server-side enforcement.** Hidden buttons, disabled form fields, client-side validation and "the UI never sends that" are not controls. Check the server rejects forbidden fields (mass assignment such as `role`, `isAdmin`, `ownerId`) and forbidden state changes.
6. **Input handling.** Trace each input to its sink: SQL (parameterised?), shell, file path (traversal, `..`), URL fetch (SSRF: internal addresses, redirects), HTML output (escaping), deserialisation, regex (ReDoS), file type and size limits, redirects (open redirect). Validate with an allow-list, at the server.
7. **Secrets and data exposure.** Search for keys, tokens and passwords in code, config, logs, error messages, URLs and API responses. Check responses return only needed fields (no password hashes, internal ids, other users' data), and that errors do not leak stack traces or existence of accounts.
8. **Least privilege.** Check service accounts, API keys, database roles, cloud permissions and token scopes: what is the minimum, what does it have, and what is the blast radius if it leaks?
9. **Check denial paths are tested.** Look for tests proving anonymous, wrong-user, wrong-tenant and wrong-role requests are rejected (403/404 and no side effect). If none, list the tests to add and write the first one.
10. **Report with the [review template](references/output-template.md).** Rank by exploitability and impact; state which checks you ran.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "The route requires login, so it's protected." | Authentication is not authorization. Check the object-level rule. |
| "The frontend only shows their own records." | Attackers call the API directly. Enforce on the server. |
| "IDs are UUIDs, nobody can guess them." | Ids leak through logs, links, emails and lists. Unguessable is not authorized. |
| "It's an internal endpoint." | Internal networks get breached and SSRF reaches them. Authenticate anyway. |
| "The ORM prevents injection." | Not for raw fragments, dynamic order-by/column names or string-built filters. Check each. |
| "We validate in the form." | Client validation is a UX feature. Repeat it on the server. |
| "The secret is in an env file, not the code." | Check it is not committed, not logged and not returned in responses. |
| "Tests pass, so permissions work." | Usually only happy paths are tested. Look for denial tests. |

## Output

A boundary map, ranked findings (location, abuse case, impact, fix) and a denial-path test list. See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- Cannot verify deployed configuration, network rules, identity-provider settings, key rotation or runtime behaviour from the repository; label these `UNVERIFIED`.
- Static reading misses dynamic dispatch and framework magic; where possible demonstrate the abuse with a test or request and mark `NOT RUN` or `BLOCKED` if you cannot.
- "No findings" means the listed checks found nothing, not that the code is secure. Never write "secure".
- Do not probe live systems or use real credentials without explicit authorisation.

## Related skills

- `api-contract-review`
- `database-change-review`
- `code-review`
- `resilience-review`
- `observability-readiness`
