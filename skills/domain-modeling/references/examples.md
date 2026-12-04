# Examples

These scenarios are deliberately different from the eval fixtures.

## 1. "Add a 'waitlisted' status to equipment bookings"

**Bad:** adds `WAITLISTED` to the `BookingStatus` enum, renames UI label "Pending" to "Requested" "for consistency", and adds a `waitlist_position` column.

> Problems: nobody checked which jobs read `status`; the nightly reminder job treats anything not `CONFIRMED` as cancellable; "Pending" is a stored value in the partner calendar sync, so the rename breaks it; no rule says when a waitlisted booking is promoted.

**Good (extract):**

| Concept | Layer A | Layer B | Likely source of truth |
|---|---|---|---|
| "Pending" | enum `PENDING_APPROVAL` (`models/booking.py:14`) | UI "Pending", locale `en.json:88`, calendar sync sends `pending` (`sync/cal.py:52`) | enum; UI and sync are derived |

| # | Invariant | Enforced at | Status |
|---|---|---|---|
| I1 | One unit of equipment has at most one `CONFIRMED` booking per overlapping time range | DB exclusion constraint `bookings_no_overlap` | CONFIRMED |
| I2 | A `WAITLISTED` booking never blocks the unit | nowhere (new) | UNVERIFIED |

| From | Event | Guard | To | Who |
|---|---|---|---|---|
| `PENDING_APPROVAL` | approve | no overlap (I1) | `CONFIRMED` | manager |
| `CONFIRMED` | cancel | any time | `CANCELLED` | owner, manager |
| `WAITLISTED` | slot freed | first in queue | `PENDING_APPROVAL` | system (new, open question) |

Open: should a waitlisted request expire? Who is notified on promotion? Reminder job `jobs/remind.py:20` must exclude `WAITLISTED`.

## 2. Conflict found, not renamed

The API returns `"state": "ACTIVE"` for gym memberships, the admin UI says "Live", the billing job also treats `FROZEN` as billable. Report all three, point out that billing is the only place money depends on the value (so billing semantics anchor the model), and ask the owner whether `FROZEN` is meant to be billable. Do not edit any of them.

## 3. Not needed

"Extract the date-parsing code in `utils/dates.js` into its own module." Technical refactor, no business meaning. Skip this skill.
