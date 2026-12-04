---
name: api-contract-review
description: "Use before changing or releasing an HTTP/GraphQL/RPC API, event or message schema, webhook payload, SDK surface or file format that other code consumes, and when asked 'is this a breaking change?', 'can we rename/remove this field?', 'do we need a new API version?' or 'review this OpenAPI/proto diff'. Classifies each change as additive or breaking for every consumer, checks nullability, defaults, errors and versioning, and plans deprecation. Not for internal functions with no external callers."
license: MIT
---

# API Contract Review

## Purpose

Decide whether a change to something other code depends on is compatible, for every consumer including ones you cannot see. Compatibility is judged against what consumers actually do, not against what the spec says they may do.

## When to use

- Any change to request or response shape, status codes, error bodies, headers, auth requirements, pagination, ordering or rate limits.
- Event, queue-message, webhook or file-format changes; protobuf, Avro, JSON Schema, OpenAPI or GraphQL schema diffs.
- A new endpoint or version, or a deprecation or removal.

**Not for:** private functions with no consumers outside the module (`change-impact-analysis` covers wider repo impact).

## Workflow

1. **Get the before and after contract.** Diff the spec (`git diff` on the OpenAPI/proto/GraphQL file, or generated output). If no spec exists, derive the shape from the handler and serializer and cite file:line. Write the change as a list of field-level deltas.
2. **Inventory consumers.** Search for: first-party clients, generated SDKs and their generation config, mobile app versions in the field, other services, webhook subscribers, event consumers and their topic lists, docs, partner integrations, contract tests. Mark each `Confirmed in repo` or `External / UNVERIFIED`.
3. **Classify every delta** using the [compatibility rules](references/compatibility-rules.md): additive-safe, additive-risky (strict parsers, exhaustive enum switches), or breaking. For each, name the consumer type that breaks.
4. **Check the quiet breaks.** Same shape but different meaning counts as breaking:
   - nullable vs absent vs empty string vs `0` / `false`;
   - a field that was always present becoming optional, or an optional field gaining a server-side default;
   - type widening (int to string, number precision, timestamp format/zone);
   - new enum value sent to clients that switch exhaustively;
   - changed ordering, pagination defaults, page size or cursor format;
   - status code or error-body change; new required request field; stricter validation.
5. **Check idempotency and retries** for writes: is a repeated request safe, and does the new behaviour change what a retry does? Check error contract: stable machine-readable codes, not message text.
6. **Pick the compatibility strategy.** Prefer additive change. For breaking changes: new field alongside old (expand/contract), new version (URL, header or schema version), or consumer-driven opt-in. State how consumers learn which they are on.
7. **Plan deprecation.** Announce (changelog, `Deprecation`/`Sunset` headers or schema `deprecated`), measure old-field usage in logs, set a removal date tied to usage not hope, and name who tells external consumers.
8. **Specify tests:** contract or schema-diff check in CI, a fixture decoded by the old client version, and a test for each quiet break found.
9. **Report with the [review template](references/output-template.md).**

## Red flags and rationalizations

| Thought | Reply |
|---|---|
| "Adding a field is always safe." | Not for strict deserialisers, exhaustive enums, response-size limits or signed payloads. Check them. |
| "Nobody uses that field." | Prove it with usage logs and a consumer search. Silence from consumers is not evidence. |
| "We only have our own frontend." | Mobile apps in the field, cached bundles, generated SDKs and partners lag behind. List them. |
| "Making it optional is more flexible." | Required to optional breaks every consumer that assumed presence. |
| "It's just a typo fix in the field name." | A rename is a remove plus an add. Serve both during migration. |
| "The spec says clients must ignore unknown fields." | Many do not. Spec rules do not bind consumers you cannot change. |
| "We'll version it later." | Without a version or opt-in, the first breaking change is a forced migration. Decide the mechanism now. |
| "The docs will tell people." | Docs are not a rollout plan. Use measurable deprecation. |

## Output

A delta table with classification and affected consumers, a consumer inventory with confirmed/unverified status, a compatibility strategy, a deprecation plan and required tests. See [references/output-template.md](references/output-template.md), [references/examples.md](references/examples.md) and [references/compatibility-rules.md](references/compatibility-rules.md).

## Limits

- External consumers' code is not visible; list them `UNVERIFIED` and name who can confirm. Never mark a consumer safe because you cannot see it.
- Cannot measure field usage without logs or metrics; say `NOT RUN` or `BLOCKED` and give the query or dashboard that would.
- A passing contract test covers only the consumers encoded in it.

## Related skills

- `change-impact-analysis`
- `migration-safety-review`
- `database-change-review`
- `release-readiness`
- `security-boundary-review`
