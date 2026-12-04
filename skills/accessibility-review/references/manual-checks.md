# Manual checks automation cannot do

Run these in a real browser. Record each as PASSED, FAILED, NOT RUN or BLOCKED.

| Check | How | Criterion |
|---|---|---|
| Unplug the mouse | Complete the whole journey with Tab, Shift+Tab, Enter, Space, Esc, arrows | 2.1.1, 2.4.3 |
| Focus always visible | Tab through; focus ring never hidden or removed (`outline: none` without replacement) | 2.4.7, 2.4.11 |
| Modal contract | Open: focus moves in; Tab wraps; background not reachable; Esc closes; focus returns to trigger | 2.1.2, 2.4.3, 4.1.2 |
| Names make sense out of context | List controls via a screen reader's element list or the accessibility tree: no "button", "click here", duplicate "Edit" | 2.4.4, 4.1.2 |
| Label in name | Visible text appears in the accessible name (for voice control) | 2.5.3 |
| Reading order | Disable CSS or read the DOM order; matches visual order | 1.3.2 |
| Zoom and reflow | 400% zoom or 320 px wide: no horizontal scroll, nothing clipped | 1.4.10 |
| Text spacing | Apply larger line/letter spacing; nothing overlaps | 1.4.12 |
| Announcements | With a screen reader, trigger an error, a toast, a loading change; each is heard once and not stolen focus | 3.3.1, 4.1.3 |
| Reduced motion | Enable the OS setting; animations stop or shorten | 2.3.3, 2.2.2 |
| Contrast beyond tools | States (hover, disabled, focus), text over images, gradients | 1.4.3, 1.4.11 |
| Meaningful alt | Alt text says what the image conveys here, not its filename | 1.1.1 |
