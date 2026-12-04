# Examples

These scenarios are deliberately different from the eval fixtures.

## 1. "Remove `middleName` from the user profile response. The admin UI doesn't show it."

**Shallow answer:** "Only `UserSerializer` sets it and the admin UI doesn't read it, so it's safe."

**Thorough answer:**

| Area | Evidence | Impact | Confirmed? |
|---|---|---|---|
| Profile API | `serializers/user.py:22` | Breaking (external) | Confirmed |
| SSO identity sync | `UserSerializer` is reused in `integrations/okta_push.py:40` | Breaking (external): the identity provider receives the field | Reference confirmed; IdP config not in repo |
| Generated iOS client | `clients/ios/User.swift` marks `middleName` non-optional | Breaking: decoding fails in shipped app versions | Confirmed |
| GDPR export | `jobs/data_export.py` uses its own field list | None | Confirmed |

Verdict: breaking for two external consumers. Make the field optional in the spec first, ship an app version that tolerates it missing, then remove it.

## 2. "Change `LATE_FEE_PERCENT` from 5 to 7. What's affected?"

The key finding is easy to miss: `jobs/recalculate_balances.py` recomputes outstanding balances nightly using the **current** constant, so every invoice already issued at 5% would silently change to 7%. Recommendation: store the fee rate on each invoice when it's issued, and recompute from the stored rate. Also: tests with hard-coded fee amounts, the customer-facing terms page, and the finance export that sums fees.

## 3. "Rename `orgId` to `tenantId`."

Beyond the code references: a Kafka consumer list in `deploy/topics.yaml` shows a `risk-engine` group reading the event; the database column `org_id` sits behind an ORM mapper, so storage can keep its name (no migration needed); the OpenAPI spec drives three generated SDKs. Roll out as: emit both names, migrate consumers, track reads of the old name, then remove it.
