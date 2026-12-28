# Contributing — Xgo Warehouse AI Twin

© Joel Garland / Xgo. All Rights Reserved. See `LICENSE`.

## Ask first

- **Nobody codes on this project without asking first.** Open an issue or
  contact moelzy and wait for a yes before writing code.
- No direct pushes to the main branch, ever.

## Pull request only

- All changes arrive as a **pull request** from a fork or feature branch.
- At least **one approval from moelzy** is required before merge.
- **moelzy merges himself.** Contributors do not merge their own pull
  requests, and nobody merges on moelzy's behalf.
- Keep each pull request small, single-purpose and clearly described:
  what changed, why, and how it was tested.

## Honest limits are non-negotiable

This is a **simulated demo**, not connected to a real warehouse or
forklifts. Contributions must not:

- add fake claims (live tracking, real stock, real telemetry, AI
  forecasting/optimisation) that the code does not actually do;
- remove or weaken the simulated/demo-data notices;
- connect to real equipment, sensors or systems without moelzy's explicit
  written approval and a proper safety/licensing review.

## Before you open a pull request

1. Run the tests: `node test.js` — all checks must pass.
2. Syntax-check: `node --check test.js`.
3. Open `index.html` at phone width and confirm the left icon rail,
   zones, heatmap, forklift routes, alerts and JSON export still work.
4. Update `README.md` if behaviour or limits changed.

## Ownership

Contributing does not transfer ownership. Accepted contributions remain
subject to the All Rights Reserved licence in `LICENSE` unless Joel
Garland / Xgo states otherwise in writing.
