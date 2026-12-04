# Examples

These scenarios are deliberately different from the eval fixtures.

## Scenario: a recipe app crashes when a recipe has zero ingredients

Fix: `scale_servings()` divided by `len(ingredients)` (`recipes/scaling.py:31`). The fix returns an empty list. The user-visible failure was a 500 from `GET /recipes/{id}?servings=4`.

## Bad capture

```python
def test_fix():
    assert scale_servings([], 4) == []
```

> Added a test for the fix. It passes.

Why it fails:
- Name says nothing about the bug.
- Tests the internal helper, not the 500 users saw; a wrong wiring in the handler would pass.
- Never shown failing on the old code; maybe the old code also passed this call (the crash was in the caller).
- One input only; no neighbours.

## Good capture

> **Bug:** `GET /recipes/{id}?servings=4` returned 500 for a recipe with no ingredients; expected 200 with an empty list.
> **Root cause:** `recipes/scaling.py:31` divides by the ingredient count.
>
> **Test added:** `tests/test_recipes_api.py::test_scaling_recipe_with_no_ingredients_returns_empty_list`
> **Boundary:** HTTP, because the 500 came from the handler path, not the helper alone.
> **Neighbours:** parametrised over `servings` in `[1, 4]` and a recipe with one ingredient.
>
> **Red:** `$ pytest tests/test_recipes_api.py -k no_ingredients` against the parent commit
> `FAILED ... assert 500 == 200` (ZeroDivisionError in `scaling.py:31`)
>
> **Green:** same command with the fix: `3 passed`.
> **Suite:** `pytest tests/test_recipes_api.py` -> 24 passed, 0 failed.
> **Determinism:** ran 10 times, no data-dependent order; no network.
> **Limits:** the mobile client's handling of an empty list is UNVERIFIED (not in this repo).

Why it works: named for the behaviour, tested where users hit it, fails for the right reason on old code, and honest about what remains unchecked.

## Scenario: red proof is not possible

The bug only appeared with a vendor sandbox, and the sandbox is down. A good report says: "Test written against a recorded response fixture; red proof BLOCKED (sandbox unreachable); green run PASSED locally. To prove red, run `<command>` on the parent commit when the sandbox is up." It does not claim the test was seen failing.
