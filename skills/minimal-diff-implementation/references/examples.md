# Examples

These scenarios are deliberately different from the eval fixtures.

## 1. Bug fix in a messy file

**Request:** "Usernames with uppercase letters can't log in."

The file `auth/users.py` mixes tabs and spaces, uses `%` formatting and has a 200-line function.

**Bad diff (+180 / −160):** converted to f-strings, re-indented with spaces, split the long function, renamed `usr` to `user`, and changed the lookup to `username.lower()`. The one real line is buried; review takes an hour; two other branches now conflict.

**Good diff (+4 / −1):**
- `auth/users.py`: lookup normalises `username.lower()` (one line, existing style kept).
- `tests/test_auth.py`: new test `test_login_is_case_insensitive`.
- Follow-ups noted: mixed indentation; the 200-line function; usernames are stored case-sensitively, so a data migration may be wanted.

## 2. Small but complete

**Request:** "Change the error 'Cart cannot be empty' to 'Add an item to continue'."

**Too small:** change the string only. `test_checkout.py` asserts the old message, so the suite fails.

**Right size:** the string in `checkout/validate.ts`, the assertion in `test_checkout.ts`, and the copy in `locales/en.json` if the message is also there. Run the tests.

## 3. New endpoint without a refactor

**Request:** "Add `GET /users/:id/avatar`."

**Good:** add one route next to the existing ones, in the same style as its neighbours (even if the router is a long `if/else` chain), plus a test. **Not:** replace the router with a routing table "since we're adding routes anyway". That's a separate, reviewable change, so propose it as a follow-up.
