# Xgo Warehouse AI Twin

**Version:** v1000.0
**Status:** Local preview before live — not published, not deployed.

A phone-first, dark-terminal digital twin dashboard **demo**: warehouse zones,
a stock heatmap, simulated forklift routes, inventory stats, demo alerts and
JSON export, with a left scrolling icon rail.

## Honest limits — read first

- **Simulated / demo data only.** Every zone, SKU, bay, route, battery,
  temperature and alert is invented in `index.html`.
- **Not connected** to a real warehouse, real forklifts, scanners, sensors,
  cameras, GPS or a warehouse management system (WMS/ERP).
- **No live tracking or control.** Forklift dots are a browser animation;
  nothing here moves, directs or monitors real equipment.
- **No AI prediction claim.** "AI Twin" is the product name for this visual
  simulation model. There is no trained model, forecasting or optimisation
  running in this file.
- **Not for operations or safety.** Do not use demo numbers for stock,
  staffing, routing or safety decisions.
- Export stays on your device: JSON download/copy happens entirely in your
  browser. Nothing is uploaded anywhere.

## Features (all simulated)

- Digital twin dashboard with 6 demo warehouse zones (search + sort, tap a
  zone for detail)
- Stock heatmap: 48 invented bays coloured by simulated fill level
  (optional % labels, re-simulate button)
- Forklift routes: 3 animated dots on a warehouse diagram, with a simulated
  status table (route, invented task, simulated battery)
- Inventory stats: total demo units, capacity used, forklift count, open
  alerts — plus a searchable/filterable demo SKU table
- Alerts generated from demo thresholds (near-full zones, low stock, low
  simulated battery), filterable by level
- Simulation controls: run one tick, pause/resume, reset demo data
  (auto-tick every 6 seconds unless paused)
- Export JSON: download, copy to clipboard, or preview the current
  simulated state
- Left scrolling icon rail, phone-first layout, dark terminal theme,
  keyboard-focus visible, reduced-motion respected

## Run the preview

Open `index.html` in a browser. No build step, no server, no network calls,
no external assets (the `icon.webp` illustration is embedded in the page).

## Tests

```bash
node test.js
node --check test.js
```

`test.js` runs 100+ checks against the files in this folder (structure,
honest-limits wording, features, accessibility hooks, and no fake claims).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole demo app (single file, icon embedded) |
| `icon.webp` | Realistic app icon (AI-generated illustration, 256×256) |
| `README.md` | This file |
| `LICENSE` | All Rights Reserved — Joel Garland / Xgo |
| `CODEOWNERS` | Code ownership |
| `CONTRIBUTING.md` | Ask-first, PR-only contribution rules |
| `BRANCH-PROTECTION.md` | Branch protection expectations |
| `CODE_OF_CONDUCT.md` | Community conduct |
| `test.js` | Node test suite (100+ checks) |

## Ownership

© Joel Garland / Xgo. All Rights Reserved. See `LICENSE`.

Nobody codes on this project without asking first — pull request only, at
least one approval from moelzy, and moelzy merges himself. See
`CONTRIBUTING.md`.

## Style + picture guide
- Big transparent 3D realistic icon (`icon.webp`, AI-generated illustration) behind the title writing, spacey 3D icon buttons, smaller clearer font.
- Labelled SVG picture diagram in Guide/Help: Map zones → Check heatmap → Spot alerts → Export plan.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

