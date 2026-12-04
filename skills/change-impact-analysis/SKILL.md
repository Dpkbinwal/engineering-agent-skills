---
name: change-impact-analysis
description: "Use before changing or removing a field, function, schema, config value, rate, API response, event or shared module, and whenever asked 'what would this affect?', 'what's the impact/blast radius?', or 'is it safe to change/remove/rename X?'. Searches the whole repo (code, jobs, generated clients, specs, deploy config, SQL, tests) for every consumer, separates confirmed from unverified impact, and flags external consumers that break. Not for brand-new code that nothing uses yet."
license: MIT
---

# Change Impact Analysis

## Purpose

Find everything a change touches, using repository evidence rather than intuition, before anyone edits code. The dangerous consumers are the ones outside the obvious code path: jobs, partner payloads, generated clients, deploy configs and stored data.

## When to use

- Before renaming, removing or changing the meaning of a field, function, config value, rate, schema, API response or event.
- When someone asks "what does this affect?", "is it safe to remove X?", or "what's the blast radius?".
- When the user says a consumer doesn't use something ("the frontend doesn't use it"). Verify they're the *only* consumer.

**Not for:** brand-new code with no callers.

## Workflow

1. **Name the change precisely:** what symbol, field or value, and what changes about it (name, type, meaning, presence, value).
2. **Search wide, not just the call graph.** Run the [search recipe](references/search-recipe.md). At minimum, search:
   - direct references: the exact name in all casings (`invoiceNumber`, `invoice_number`, `INVOICE_NUMBER`);
   - serialisers and shared shapes, and *everything that calls them* (APIs, webhooks, events, exports);
   - background jobs, cron and queue consumers that recompute or read the value;
   - specs and generated code: OpenAPI or GraphQL schemas, generated SDKs and clients, protobufs;
   - infrastructure and config: topic consumer lists, deploy manifests, feature flags;
   - persistence: migrations, SQL, ORM mappings, stored historical data;
   - tests with hard-coded values, fixtures and snapshots;
   - docs that publish the contract.
3. **Trace each hit one level further.** For a shared function, ask who calls it. For a value, ask who recomputes it later. Recomputing old records with a new value is a classic hidden break (for example, balances, fees or reports recomputed with a new constant).
4. **Classify each impact:**
   - **Breaking (external):** consumers you can't change in lockstep, such as partners, shipped apps, other teams' services, warehouses.
   - **Breaking (internal):** code or tests in this repo that must change.
   - **Behavioural:** same shape, different results (rates, rounding, ordering).
   - **Data:** stored records, migrations, historical vs new values.
   - **None:** checked and unaffected. Say why.
5. **Separate confirmed from unverified.** "Confirmed" means you saw the reference (file:line). "Unverified" means it's known to exist but its code isn't in this repo (partner integrations, mobile apps, other services). Never mark something safe because you can't see it.
6. **Recommend a rollout.** For breaking external changes, use expand and contract: add the new form alongside the old, migrate consumers, measure usage, then remove. Name who needs to be told.
7. **Report with the [impact table](references/output-template.md).** Make no code changes unless asked.

## Red flags and rationalizations

| Thought | Reality |
|---|---|
| "I grepped the main code; that's the impact." | Jobs, configs, specs and generated clients are where hidden consumers live. Run the whole recipe. |
| "The user says the frontend doesn't use it." | One consumer not using it doesn't make it unused. Check for every consumer. |
| "It's only used by this serializer." | Then check who uses the serializer: APIs, webhooks, exports, events. |
| "Changing a constant only affects new data." | Look for anything that recomputes old records with the current constant. |
| "Partners/apps aren't in this repo, so not my concern." | They're the most breaking impact precisely because you can't update them. List them as unverified and breaking. |
| "The DB column has to be renamed too." | Check for a mapping layer. Often the storage name can stay, which avoids a migration. |
| "Tests will tell us what breaks." | Tests cover this repo only. External consumers have no tests here. |

## Output

An impact table (area, evidence, classification, confirmed or unverified), a list of external consumers to notify, and a rollout recommendation. See [references/output-template.md](references/output-template.md) and [references/examples.md](references/examples.md).

## Limits

- Text search misses dynamic access (`obj[fieldName]`, reflection, string-built SQL). Say so when the codebase uses those patterns.
- Code outside this repo can only be listed, not analysed. Name who can confirm its impact.

## Related skills

- `codebase-onboarding`
- `api-contract-review`
- `database-change-review`
- `migration-safety-review`
- `implementation-planning`
