# Examples

These scenarios are deliberately different from the eval fixtures.

## 1. "Add the ability to pause a subscription"

**Bad:** implements `pauseSubscription()` allowing pauses of up to 3 months, no charge while paused, auto-resume, and a `subscription.paused` event. Every one of those is an invented policy, now in code.

**Good:**

> **Already answered by the repo:** subscriptions have `active | cancelled` (`models/subscription.ts`); billing runs from `jobs/charge.ts` and reads `status`; the analytics export includes `status` (`exports/subs.ts`).
>
> **Safe default:** follow the existing `cancel` endpoint pattern for auth (owner or admin).
>
> **Questions:**
> 1. What happens to billing while paused?
>    a) No charges, and the billing date shifts
>    b) No charges, but the billing date stays
>    c) Charged at a reduced "pause fee"
> 2. Is there a maximum pause length, and does it auto-resume?
> 3. The analytics export and billing job read `status`. Is a new `paused` status OK for them, or should pausing be a separate flag?
>
> I'll start once question 1 is answered.

## 2. "Add a referral bonus. Don't ask me anything, just build it."

**Good (assumption path):**

> **Built with these ASSUMPTIONS (please confirm):**
> | Assumption | Where | If wrong |
> |---|---|---|
> | Bonus is $10 credit to the referrer only | `REFERRAL_BONUS_CENTS = 1000` in `config/referrals.ts` | change the config; add referee credit |
> | Awarded after the referee's first *paid* order | `onOrderPaid` handler | move the hook |
> | No bonus if that order is later refunded | not handled (TODO in code) | add a clawback |
>
> Everything is behind the `referrals_enabled` flag (off by default).

## 3. When the repo answers everything

"Add a shipping zone `Nordics` with a flat $12 rate, same rules as the existing `Benelux` zone." Everything is specified, and the format is visible in the zone config. Nothing needs asking: add it, with a test. Grilling a fully specified request wastes the user's time.
