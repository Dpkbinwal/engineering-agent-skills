# Examples

These scenarios are deliberately different from the eval fixtures.

## 1. "I need to add a new tag filter to the recipe app. Get me oriented."

**Bad (structure guessed from names, nothing run):**

> This is a standard Express and React app. Routes are in `routes/`, business logic in `services/`, the database is Postgres. Tests run with `npm test`. You'll want to add the filter in `services/recipeService.js`.

Every sentence is plausible and none is verified. In the real repo, search is served by a separate `search-worker` reading from an index, and `npm test` needs a local database that the README does not mention.

**Good:**

> **Commands:** `npm ci` OK. `npm test -- recipes` -> 41 passed, 3 failed with `ECONNREFUSED 5432` (needs Postgres; `docker compose up db` per `docker-compose.yml:12`). Rerun with the db: 44 passed, 9s.
>
> **Traced path (recipe search):** `routes/recipes.js:31` GET `/recipes` -> `controllers/recipes.js:18` parses `q` and `tags` -> `lib/searchClient.js:44` calls the search worker over HTTP (CONFIRMED) -> worker `search-worker/src/query.js:9` builds the index query.
>
> **Finding:** tag filtering lives in the worker, not in `services/` (CONFIRMED at `query.js:27`). The index is rebuilt by `jobs/reindex.js` nightly (INFERRED from the cron entry, not run).
>
> **Open questions:** who owns `search-worker` (no CODEOWNERS entry)? Is the index rebuilt when a recipe is edited, or only nightly?

## 2. Onboarding blocked by the environment

**Request:** "Figure out how deploys work for this service."

**Good:** read `.github/workflows/deploy.yml` and `Makefile` (CONFIRMED: build, image push, `kubectl apply -k overlays/prod`). Deploy was NOT RUN (needs cluster credentials). Staging versus prod differences are UNVERIFIED because the overlays reference a secret store not in the repo. Ask the platform team for the rollback procedure.

## 3. Too small to onboard

**Request:** "Fix the typo in the heading in `Footer.tsx`, which is open."

Skip this skill. Make the edit.
