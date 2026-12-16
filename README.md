# Little Plates – vegetarian weaning tracker

A single-page Progressive Web App for tracking a baby's first foods: five tries per food, whole-meal logging, reactions, amounts, textures, notes, favourites, allergen introductions with a one-at-a-time check, iron-rich food tracking, daily ideas, **age-staged meal suggestions with allergen filtering**, and a shareable summary. Works offline and installs to an Android home screen.

All data is stored **on the device only** (browser `localStorage`). Nothing is sent anywhere. Use **Progress → Export backup** regularly.

## Deploy to GitHub Pages

1. Create a public repository, e.g. `little-plates`.
2. Upload everything in this folder to the repository root (keep the `icons/` folder and `meals.js`).
3. Repository **Settings → Pages → Build and deployment → Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. After a minute the app is live at `https://<your-username>.github.io/little-plates/`.

All paths are relative, so it works under a project sub-path without changes.

## Install on Android

The manifest `id` (`little-plates-weaning`) must be unique across every PWA on your github.io domain. Relative ids resolve against the domain root, so `./` or `/` would collide with your other apps. If you fork this for another app, change the id.


Open the URL in Chrome → menu (⋮) → **Install app** (or **Add to Home screen**). The app also offers an **Install app** button on the Progress tab when Chrome allows it.

## Updating

1. Edit `index.html` (or `meals.js` for the meal library).
2. In `sw.js`, bump `CACHE_VERSION` (e.g. `littleplates-v4`).
3. Commit. Installed phones pick up the change on the next launch or the one after.

## Configuration

Everything app-specific is in the **CONFIG** block at the top of the `<script>` in `index.html`:

| Setting | What it does |
|---|---|
| `CONFIG.triesTarget` | Number of try circles per food (default 5) |
| `CONFIG.allergenNudgeDays` | Flags an introduced allergen not offered for this many days (default 7) |
| `CONFIG.backupNudgeDays` | Shows a backup reminder after this many days (default 14) |
| `CONFIG.allergenGapDays` | Warns when a new allergen is logged within this many days of another new one (default 3; an app convention, not an NHS figure) |
| `CONFIG.ideasCount` | Number of "Ideas for today" cards (default 5) |
| `IRON_RICH` | Built-in foods tagged iron-rich (Fe badge, filter and weekly count) |
| `AMOUNTS` / `MEALS` | Options in the log sheets |
| `CORE` / `EXTRA` | Built-in food lists per group. `EXTRA` items are tagged "Suggested". Format `'Name'` or `'Name:allergen,allergen'` |
| `TIPS` | Preparation/safety tip shown when logging a food, keyed by food name |
| `ALLERGENS` / `CATEGORIES` | Allergen tracking cards and food groups |

### Meal suggestions (`meals.js`)

| Setting | What it does |
|---|---|
| `RECIPES` | The meal library. `foods` must be names in the `CORE`/`EXTRA` catalogue; allergens and iron are derived from the catalogue, never typed in the meal. `from`/`to` are stage ids (6, 7, 10, 12). `src` is a key in `SOURCES` |
| `STAGES` | Age bands, meals per day, puddings (10 months+), snacks (12 months+), texture and meal-pattern copy, NHS link |
| `SOURCES` | Attribution shown on each meal |
| `VITAMIN_C` | Foods flagged as vitamin C sources (for the "Iron + vitamin C" tag) |
| `MEAL_TIPS` | Safety notes for foods added for the meal library (merged into `TIPS`) |
| `PORTION_NOTE` | Portion guidance copy |

Per-baby settings (stage override, meals a day, snacks, allergens to avoid, introduced-only, reaction exclusion, allergen introduction helper) live in **Meals → Meal settings** and are stored in `state.prefs` and in backups.

How the planner works:
- Stage comes from the date of birth (under 7 months → around 6 months; 7–9; 10–11; 12+), or is set manually.
- Allergen rules, in order: never suggest anything set to **Avoid**; leave out allergens and foods with a logged **Possible reaction**; if **Only suggest allergens already introduced** is on, leave out any meal with an allergen not logged yet, except **one** meal a day that introduces a single new allergen (next in `ALLERGENS` order, waiting `CONFIG.allergenGapDays` after the last new one).
- Ranking favours foods not yet tried and foods part-way through their tries, at least one iron-rich main a day, iron paired with vitamin C, favourites, and vegetables first at around 6 months. It is deterministic per date; **Something else** steps down the ranking for that slot.
- **Log this** opens Log a meal pre-filled with the meal's foods, so every ingredient (and allergen) is tracked.
- Weight is recorded in Progress → Baby for the shared summary. It deliberately does **not** change suggestions: NHS and First Steps Nutrition Trust guidance sets meals by age and appetite, not weight, and gives no weight-based portion sizes.

Changing a built-in food's **name** changes its internal id, so existing tries for that food will no longer show. Add new foods freely; rename with care.

## Version history

| Version | Changes |
|---|---|
| v5 | Meals tab: day plan by age stage (NHS meal patterns), 76-meal vegetarian library (First Steps Nutrition Trust menus, NHS food lists and snacks), allergen avoid list, introduced-only and reaction filtering, one-allergen-at-a-time introduction helper, browse/search library, log a suggested meal in one tap, weight in Baby and summary. 11 foods added to the catalogue so every meal ingredient is tracked. Service worker caches `meals.js` |
| v1 | Initial release |
| v3 | Fix: unique manifest `id` so Chrome no longer confuses it with other PWAs on the same github.io domain; service worker now fetches app files network-first. Meals record reaction, texture, amount and note per food, and the same food can be added twice (e.g. whole and puréed) |
| v2 | Log a meal, allergen one-at-a-time check, amount eaten, meal slot, ideas for today, iron-rich tags, filter counts, share summary, undo, edit custom foods, first-run welcome, sticky save buttons |

Older backups import unchanged; meal settings default when missing.

## Data and backups

- Export: Progress → Export backup (downloads a `.json` file).
- Import: Progress → Import backup (replaces everything on the device).
- Clearing Chrome's site data or uninstalling the app deletes the data — export first.

## Guidance sources

Allergen and safety copy is based on NHS Start for Life weaning guidance. It is a tracker, not medical advice.

- NHS Start for Life, What to feed your baby (around 6 months, 7–9 months, 10–12 months, over 12 months): meal frequency, puddings, snacks, textures, milk amounts, foods list.
- First Steps Nutrition Trust, *Eating well: the first year* (2015): named vegetarian meals in the 7–9 and 10–12 month menus, portion approach (no fixed portions; eat to appetite), vitamin C and iron food tables. Meal names are theirs; preparation notes are this app's own wording.
- `app` meals are simple combinations of foods on the NHS around-6-months list, mainly to give each allergen a single-allergen introduction meal.
