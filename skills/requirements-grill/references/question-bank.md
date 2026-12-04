# Question bank

Use this as a checklist of the decisions a feature can imply. Answer from the repo where possible; ask the human only about what remains.

| Area | Typical decisions | Usually needs a human? |
|---|---|---|
| Actors | Who can do it (customer, admin, system)? On whose behalf? | Yes, if permissions are new |
| States | From which states is it allowed? What new states appear? Can it be undone? | Yes for irreversible transitions |
| Money | Refunds, credits, partial amounts, fees, rounding, currency | **Always** |
| Time | Deadlines, expiry, grace periods, time zones | Yes |
| Limits | Max counts, rate limits, stacking with other features | Usually |
| Notifications | Who is told (customer, staff, partners)? Through what? | Usually |
| Downstream | Which systems consume the affected data (events, exports, webhooks, reports)? Do they need a new event or field? | Check the repo first, then confirm |
| Failure | What happens when a step fails halfway (payment, email, external API)? | Yes for money and external calls |
| Data | Keep, delete or anonymise? Audit trail needed? | Yes if legal/compliance |
| Compatibility | Old clients, old data, existing records | Check the repo first |
| Success | How will we know it works (metric, support tickets down)? | Nice to have |

## Prioritising

1. Money and irreversible actions.
2. Anything that changes data other systems consume.
3. Permissions.
4. Everything else, often with safe defaults.

## Phrasing

Give options, not open questions:

> Can customers cancel **paid** orders?
> a) No: only unpaid orders can be cancelled (simplest; no refund flow)
> b) Yes, with an automatic full refund (needs the payment provider's refund API)
> c) Yes, but staff approve the refund (needs an admin step)
