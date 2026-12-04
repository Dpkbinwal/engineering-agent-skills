# Compatibility rules

Judge each change from the consumer's side. "Producer" sends, "consumer" receives; for request bodies the roles reverse.

| Change | Response / event (consumers read it) | Request (consumers send it) |
|---|---|---|
| Add optional field | Safe unless consumers parse strictly or sign/hash payloads | Safe |
| Add required field | Safe | **Breaking** |
| Remove field | **Breaking** | Safe only if ignored today; old callers may still send it |
| Rename field | **Breaking** (remove + add) | **Breaking** |
| Required to optional / nullable | **Breaking** (consumers assumed presence) | Safe |
| Optional to required | Safe | **Breaking** |
| Narrow a type or range | Safe | **Breaking** |
| Widen a type or range | **Breaking** (int to string, bigger numbers) | Safe |
| Add enum value | Risky: exhaustive switches fail | Safe |
| Remove enum value | Safe if never sent | **Breaking** |
| Change default | Behavioural break for omitted values | Behavioural break |
| Change ordering, page size, cursor format | **Breaking** for code that relies on it | n/a |
| Change status code or error shape | **Breaking** for error handlers | n/a |
| Tighten validation | n/a | **Breaking** for previously accepted input |
| Change units, timezone, rounding | **Breaking** (silent) | **Breaking** (silent) |

## Schema-format specifics

- Protobuf/Avro: never reuse a field number; removing a field requires `reserved`; changing a type is generally breaking.
- GraphQL: removing a field or making a nullable field non-null in input is breaking; making an output field non-null to nullable is breaking for typed clients.
- JSON APIs: absent, `null`, `""` and `0` are different values; document which is used when.
- Events: consumers may replay old messages; a new reader must handle every historical shape.
