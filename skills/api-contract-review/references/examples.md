# Examples

These scenarios are deliberately different from the eval fixtures.

## Scenario: equipment-rental API, "make `returnDate` optional and add a `status` enum value"

A rental service returns `{ "id", "item", "returnDate", "status" }` where `status` is `"active" | "returned"`. A change lets open-ended rentals have no `returnDate` and adds `"overdue"` to `status`. The engineer says: "Only additive; our web app handles it."

## Bad review

> Both changes are additive (a new enum value and a more flexible field), so this is backwards compatible. No version bump needed.

Why it fails:
- Required-to-optional is not additive: consumers assumed `returnDate` is always present and parse it as a date.
- A new enum value breaks exhaustive switches in typed clients.
- It looked only at the web app; no consumer inventory, no mention of the generated clients or the partner feed.

## Good review

> **Verdict: Breaking for 2 consumer types.**
>
> | # | Delta | Class | Breaks | Evidence |
> |---|---|---|---|---|
> | 1 | `returnDate` required -> nullable | Breaking (quiet) | Generated Kotlin client declares non-null `LocalDate`; decode throws | `sdk/kotlin/Rental.kt:9` |
> | 2 | `status` gains `"overdue"` | Additive-risky | Swift client `switch` without default; partner feed mapper (UNVERIFIED) | `sdk/swift/Rental.swift:21` |
>
> **Consumers:** web (`web/src/rentals.ts:55`, tolerant, confirmed), Kotlin and Swift SDKs (regenerated from `openapi.yaml`, apps in the field lag releases), partner CSV feed (outside repo, UNVERIFIED, owner: partnerships).
> **Strategy:** keep `returnDate` non-null for existing rentals; expose open-ended rentals via a new `openEnded: true` field and `returnDate` only when set, behind `?include=openEnded` opt-in. Ship `overdue` only to clients that send `X-Client-Capabilities: overdue`; others receive `active`.
> **Deprecation:** none needed; this avoids removal. **Tests:** add the old SDK fixture to CI contract tests; schema-diff check on `openapi.yaml`.
> **Not checked:** partner mapper (`UNVERIFIED`); real app version distribution (`BLOCKED`, no analytics access).

Why it works: it names the quiet break, finds consumers beyond the one the user mentioned, and picks a strategy that protects consumers it cannot see.

## Scenario: renaming a webhook field

"Rename `guest_name` to `customer_name` in the `reservation.created` event." Good answer: emit both for a deprecation window, announce in the changelog, log which subscribers read the old field if possible, and remove only when usage is zero. Event consumers may also replay old messages, so readers must accept both shapes.
