# Branch Protection — Xgo Warehouse AI Twin

© Joel Garland / Xgo. All Rights Reserved.

This project is a local preview before live. When it is published to a
hosted repository, protect the default branch (`main`) as follows:

## Required settings for `main`

- Require a pull request before merging — **no direct pushes**.
- Require at least **one approval**, and that approval must be from
  **moelzy** (see `CODEOWNERS`).
- Require review from Code Owners.
- **moelzy merges himself** — dismiss stale approvals when new commits are
  pushed, and do not allow contributors to merge their own pull requests.
- Require status checks to pass before merging, including:
  - `node test.js` (100+ checks, all passing)
  - `node --check test.js`
- Require branches to be up to date before merging.
- Block force pushes and branch deletion on `main`.
- Do not allow bypassing the above settings, including for administrators,
  except by moelzy in an emergency he declares himself.

## Release rule

Nothing goes live from this repository without moelzy's explicit say-so.
Version labels (currently v1000.0) are labels — features, testing and
honest demo limits are what matter.
