# Examples

Scenarios are deliberately different from the eval fixtures.

## Scenario: "Create playlist" dialog in a music app

A new dialog lets users name a playlist and save it. The developer says: "Please review. It matches the Figma and I tried it once, it works."

## Bad review

> Looks good and consistent with the design system. Colours and spacing match. One suggestion: rename the button to "Create". LGTM.

Why it fails:
- It judged pixels only; no state was examined.
- It never asked what happens on double-click, on a failed save, or with a 300-character name.
- "LGTM" implies checks that were not run.

## Good review

> **Verdict: Ready after 3 fixes.**
>
> | Component | Loading | Empty | Error | Success | Evidence |
> |---|---|---|---|---|---|
> | Create dialog | button label "Saving..." | n/a | MISSING: failure closes dialog silently | dialog closes, list refreshed | `CreatePlaylist.tsx:22-70` |
> | Playlist grid | skeleton | MISSING: renders blank area | generic toast | grid | `Grid.tsx:15-48` |
>
> | # | Severity | Steps | Actual |
> |---|---|---|---|
> | 1 | Blocking | Click Save twice quickly (`CreatePlaylist.tsx:41`) | Two playlists created; button is not disabled until the response arrives |
> | 2 | Major | API returns 500 | Dialog closes, name is lost, no message |
> | 3 | Major | 120-character name with no spaces | Overflows card by about 80 px at 320 px width |
> | 4 | Minor | Empty library | Blank grid; add an empty state with a Create button |
>
> **Checks run:** `npm test -- CreatePlaylist` 6 passed (none cover failure or double submit: NOT covered). Manual double-click: reproduced in dev build. 320 px layout: reproduced with long name. Server-side name-length rule: UNVERIFIED (backend not in reach).
>
> Fix order: guard in-flight submit and send an idempotency key; keep the dialog open with the entered name on error; truncate with a title tooltip.

Why it works: every claim has a state, a code location and a reproduction; unrun checks are labelled, and the missing tests are named.
