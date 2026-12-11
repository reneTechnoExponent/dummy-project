# Dummy Project (Milestone 1 Test Target)

Small Node.js project used for all milestone demos. NOT a production repo.

- CI: GitHub Actions (`.github/workflows/ci.yml`)
- DeepSource: `.deepsource.toml` (enable the repo at deepsource.io)
- Seeded failing test: `test/cart.test.js` ("applies 10% discount") fails because of a bug in `src/cart.js`.

## Demo flow
1. Push to GitHub, enable Actions + DeepSource, protect `main` (require PR, CI + DeepSource checks, no agent merge rights).
2. Give the agent the task in `TASK.md` on a task branch; it opens a PR.
3. Show CI + DeepSource tied to the evaluated commit.
4. Request a correction (see `TASK.md`) and confirm it lands on the original PR branch.
5. Cancel a run mid-flight (Option B).
6. Controller merges; agent cannot.

## Run
```
npm test
npm run lint
```
