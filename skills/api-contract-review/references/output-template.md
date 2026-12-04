# API contract review template

```markdown
**Change:** <API/event/schema and what changes>

**Verdict:** <Compatible | Compatible with risks | Breaking for N consumers>

**Deltas**
| # | Delta | Class | Breaks which consumer | Evidence |
|---|---|---|---|---|
| 1 | `GET /rooms` adds `capacity` (optional int) | Additive-safe | none known | `api/rooms.yaml:31` |
| 2 | `price` becomes nullable | Breaking (quiet) | typed mobile client | `clients/ios/Room.swift:12` |

**Consumers**
| Consumer | Where | Status |
|---|---|---|
| Web app | `web/src/api.ts:40` | Confirmed in repo |
| Generated SDKs | `sdk/gen.config` | Confirmed; regenerate and diff |
| Partner integrations | outside repo | UNVERIFIED -- owner: <who> |

**Quiet-break check:** nullability / defaults / enums / ordering / pagination / errors / units -- <findings>

**Strategy:** <additive | new field alongside old | new version | opt-in> -- <how consumers choose>

**Deprecation plan:** announce <where>; measure <metric/log query>; remove when <usage condition>; notify <who>.

**Required tests:** <schema-diff in CI; old-client fixture; test per quiet break>

**Not checked / limits:** <external code, usage data not available>
```
