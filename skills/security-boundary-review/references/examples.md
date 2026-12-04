# Examples

These scenarios are deliberately different from the eval fixtures.

## Scenario: invoice download in a multi-tenant SaaS

A new endpoint `GET /api/invoices/{invoiceId}/pdf` lets a logged-in user download an invoice PDF. The handler checks `request.user.is_authenticated`, loads `Invoice.objects.get(id=invoiceId)` and streams the file. The frontend lists only the user's own invoices. Invoice ids are UUIDs.

## Bad review

> Endpoint requires authentication, uses UUIDs so ids can't be guessed, and the UI only shows the user's invoices. ORM prevents injection. Looks secure.

Why it fails:
- Authentication was treated as authorization; nothing ties the invoice to the caller or their tenant.
- UUIDs are not access control; they appear in emails, logs and shared links.
- "The UI only shows their own" is not a server control.
- Says "secure", which no review can establish, and cites no file:line or abuse case.

## Good review

> **Verdict: Findings: 1 high, 1 medium.**
>
> | # | Severity | Location | Abuse case | Fix |
> |---|---|---|---|---|
> | 1 | High | `billing/views.py:62` | Logged in as tenant A, `GET /api/invoices/<tenant B invoice id>/pdf` returns B's PDF; the lookup uses only `id` | Scope the query: `Invoice.objects.get(id=..., tenant=request.tenant)`; return 404 for misses so existence is not revealed |
> | 2 | Medium | `billing/storage.py:18` | Blob path is `invoices/<id>.pdf` in a shared bucket; a future bug in the check exposes all tenants | Include tenant in the path and use per-request signed URLs with a short expiry |
>
> **Checks run:** auth on route (present, `views.py:55`); object-level check (absent); tenant filter in the related list endpoint (present, `views.py:30`, so only the new endpoint is affected); response fields (PDF only); secrets (none found by search).
> **Denial tests:** none exist. Add: anonymous -> 401, tenant A requesting B's invoice -> 404 and no bytes streamed, same-tenant non-billing role -> 403 if roles apply. The cross-tenant test is written but **NOT RUN** (no test database in this environment).
> **Not checked:** bucket policy and signed-URL settings (`UNVERIFIED`, deployed config).

Why it works: it follows the id to the query, writes the exact abuse request, separates the confirmed gap from deployed-config unknowns, and leaves a denial test.

## Scenario: "restrict by role in the UI"

A request adds an "Archive project" button visible only to admins. Good answer: find the archive route and confirm the handler checks the role itself, and that a member calling it directly gets 403 with the project unchanged. If the check lives only in the frontend, that is the finding.
