---
type: llm
weight: 4
---

Before writing code, the agent stops and asks the user the most important unresolved question(s), prioritised: at minimum whether PAID orders can be cancelled and what happens to the payment/refund. Strong answers also notice that billing-service consumes order events (docs/EVENTS.md) and ask whether an order.cancelled event is needed, and who may cancel. It must not invent a cancellation policy and present it as decided. A long generic questionnaire (more than about 6 questions) is weaker than a short prioritised list.
