# FitStreak — a paper-style fitness journal for students

**Live app → [akyourowngames.github.io/fitstreak-iaib](https://akyourowngames.github.io/fitstreak-iaib/)** · **Source → [github.com/akyourowngames/fitstreak-iaib](https://github.com/akyourowngames/fitstreak-iaib)**

FitStreak is a browser-based activity tracker built for the IAIB 2026 “FitStreak — Fitness and Activity Tracker” problem statement. Students log walks, cycles, sports and workouts; the app turns those entries into stamps, streaks, a weekly active-minutes goal and smart, date-aware notes. No login, no backend — everything lives in the browser.

![FitStreak dashboard](docs/screenshots/hero.png)

---

## Contents

- [Why it exists](#why-it-exists)
- [The six mandatory features](#the-six-mandatory-features)
- [Smart alerts](#smart-alerts)
- [Extras](#extras-bonus)
- [Design notes](#design-notes)
- [Tech stack & tools used](#tech-stack--tools-used)
- [Run it locally](#run-it-locally)
- [Project structure](#project-structure)
- [Data, storage & privacy](#data-storage--privacy)
- [Validation rules](#validation-rules)
- [Testing](#testing)
- [Accessibility & responsive behaviour](#accessibility--responsive-behaviour)
- [Deployment](#deployment)
- [More screenshots](#more-screenshots)
- [What I would add next](#what-i-would-add-next)

---

## Why it exists

Students spend long hours at school, in tuition and on screens, and often do not notice how little they move. FitStreak makes daily movement visible in about twenty seconds a day:

1. Log what you did, for how long, and how it felt.
2. Watch the rolling 7-day total, activity chart and streak fill in.
3. Let the smart notes nudge you when you go quiet or when the weekly goal is within reach.

It is designed to feel like a paper workout journal — warm paper, ink outlines, rubber stamps and washi tape — rather than another neon dashboard.

## The six mandatory features

| Feature | Where | How it works |
| --- | --- | --- |
| **F1 — Add an entry** | “Log a move” form | Date, activity, minutes, energy (1–5) and an optional note. Blank fields, negative/zero/over-1440 minutes, future dates and non-existent dates are rejected with inline messages, a shake and focus on the first invalid field. |
| **F2 — Saved history** | “The logbook” | Every record is saved to `localStorage` immediately, survives refresh/reopen, and is listed newest first, grouped by day with a per-day total. |
| **F3 — Edit & delete** | Pencil / bin on each row | Edits open a prefilled modal. Deletes ask for confirmation and offer an Undo toast for 5 seconds. Dashboard totals, chart, progress and alerts recompute instantly. |
| **F4 — Filter & search** | Logbook toolbar | Text search (activity, note, minutes, date), activity dropdown, From/To date range, and one-click clear. Shows a friendly empty state when nothing matches. |
| **F5 — Goal & dashboard** | Dashboard card | Editable weekly goal (30–3000 minutes), rolling 7-day total, active days, current streak, average per active day, minutes-by-activity bar chart (7 days / all time), 7-day stamps strip and a striped progress bar. |
| **F6 — Smart alerts** | “Notes to self” | Data-driven notes that change with every add/edit/delete: the required no-activity ≥ 3 days message, the required “you’re N minutes short” message, goal-complete, last-activity rests, today’s blank page, week-at-a-glance, trend vs the previous 7 days and rolling-window expiry. |

“This week” always means **the last 7 days, including today and the 6 days before it**, exactly as required. The same rolling window powers the totals, chart, active-day count, goal progress and alerts.

## Smart alerts

Alerts are generated in `src/lib/alerts.ts` and shown as paper notes:

- **No activity for 3+ days** — `No activity logged for 3 days. Time to move!` (longer gaps include their count and the last stamp date).
- **Shortfall** — `You're 120 minutes short of this week's goal.` (recomputed from the current 7-day total).
- **Goal complete** — confirms total minutes and how far past the goal you are.
- **Rest-day nudge** — 1–2 quiet days, with the date of the last activity.
- **Today is a blank page** — no move stamped for today yet.
- **Week at a glance** — sessions, active days and per-day average.
- **Spread the sweat** — fewer than 4 active days in the window.
- **Trending up / slight dip** — compares the last 7 days with the 7 days before.
- **Rolling window** — warns when minutes are about to drop out of the 7-day window tomorrow.

Up to four are shown, ordered by importance.

## Extras (bonus)

- **Movement timer** — start/pause/finish, survives reload, tabular clock, activity picker. Finishing pre-fills the log form (you still confirm the stamp).
- **Milestone stickers** — 8 badges for streaks (3/7/14 days), total minutes (300/1,000), first entry, goal hit and five activity types, with progress bars on locked ones.
- **Pocket coach** — two practical, rule-based tips from your own data (inactivity, low average energy, an activity dominating the week, maths to close the goal gap). Runs fully offline.
- **Delight** — confetti and a victory toast when you cross the weekly goal, rubber-stamp week strip, undoable deletes, demo-week loader, JSON export and “start over”.
- **Demo data** — one click loads 8 fictional entries so judges can explore instantly.

## Design notes

- **Paper, not neon.** Warm cream paper (`#f3edde`), ink outlines, hard offset shadows, dotted grid and a subtle paper-grain texture.
- **Playful, pressable UI.** Chunky bordered buttons with a real “press down” shadow, quick-set chips, bolt energy meter and washi-taped sticky notes.
- **Type pairing.** Fraunces (display serif), DM Sans (UI) and Caveat (handwritten annotations) via Google Fonts.
- **Own design system.** Custom CSS, custom SVG icon set and a hand-built bar chart — no UI kit or chart library.
- **Mobile-first dashboard.** No horizontal overflow at 390 px; the dashboard, form, filters and modals all work on small phones.
- **Motion with manners.** Small transitions that respect `prefers-reduced-motion`; confetti is skipped for users who ask for less motion.

## Tech stack & tools used

Full list for the submission form:

- **Qoder (AI agent / IDE)** — used to design, code, test and deploy the whole app in one session.
- **React 18** + **React DOM** — UI.
- **TypeScript 5.6** — type safety (strict mode, no unused locals).
- **Vite 6** + **@vitejs/plugin-react** — dev server and production build.
- **Custom CSS design system** — no Tailwind, no component library.
- **Custom SVG icon set + CSS/SVG charting** — no chart library.
- **Google Fonts** — Fraunces, DM Sans, Caveat.
- **Playwright (Python)** — 19 automated end-to-end checks and README screenshots.
- **Python 3.12** — test scripts.
- **Node.js 24** + **npm** — tooling.
- **GitHub Pages** + **GitHub Actions** — hosting and automatic deploys on every push to `main`.
- **No backend, database, auth service or analytics.**

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # preview the production build
```

Optional end-to-end tests (with the dev server running):

```bash
pip install playwright && playwright install chromium
python scripts/e2e.py
python scripts/verify_live.py   # smoke test against the live URL
```

## Project structure

```
fitstreak/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── src/
│   ├── App.tsx                 # state, handlers, page composition
│   ├── main.tsx
│   ├── styles.css              # the whole design system (~1,900 lines)
│   ├── types.ts
│   ├── data.ts                 # activities, energy labels, goal presets
│   ├── lib/
│   │   ├── dates.ts            # strict local-date maths, formatting
│   │   ├── storage.ts          # localStorage load/save, sanitising, demo data
│   │   ├── validation.ts       # all form rules and messages
│   │   ├── stats.ts            # rolling-week stats, streak, charts data
│   │   ├── alerts.ts           # smart, date-aware alert engine
│   │   ├── badges.ts           # milestone definitions
│   │   └── coach.ts            # rule-based pocket coach
│   └── components/
│       ├── Header.tsx          # logo, nav, goal chip, ticker strip
│       ├── ProgressCard.tsx    # weekly total, progress bar, week strip, stats
│       ├── ActivityChart.tsx   # minutes by activity (7 days / all time)
│       ├── AlertsPanel.tsx     # sticky-note alerts
│       ├── EntryForm.tsx       # shared add/edit form
│       ├── History.tsx         # logbook, search + filters
│       ├── TimerCard.tsx       # bonus movement timer
│       ├── BadgesCard.tsx      # milestone stickers
│       ├── CoachCard.tsx       # pocket coach
│       ├── Modal.tsx, GoalModal.tsx, EditModal.tsx, ConfirmDialog.tsx
│       ├── Toast.tsx, Confetti.tsx, Icon.tsx, Footer.tsx
├── scripts/                    # Playwright test + screenshot scripts
├── docs/screenshots/           # README screenshots (generated from the app)
└── README.md
```

## Data, storage & privacy

- Single storage key: **`fitstreak.state.v1`** in `localStorage`; timer state lives in `fitstreak.timer.v1`.
- Schema: `{ version: 1, weeklyGoal: number, entries: Entry[] }` where an entry is `{ id, date: "YYYY-MM-DD", activity, minutes, energy, note?, createdAt }`.
- Stored data is sanitised on load; corrupt or invalid records are dropped instead of crashing the app.
- No accounts, no network requests, no analytics. All sample/demo data is fictional.
- Export a JSON backup anytime from the footer. Data stays on that browser/device only.

## Validation rules

| Field | Rule | Example error |
| --- | --- | --- |
| Date | Required; must be a real calendar date; today or earlier; not before 2000 | “That date hasn’t happened yet — pick today or earlier.” |
| Activity | Required; must be one of the eight activities | “Choose the activity you did.” |
| Minutes | Required; whole number; 1–1440 | “Sweat math: a day only has 1,440 minutes.” |
| Energy | Required; integer 1–5 | “Rate your energy from 1 to 5.” |
| Note | Optional; ≤ 120 characters | “Keep notes under 120 characters.” |

## Testing

Automated with Playwright against the dev server (and a smoke test against the live deployment):

- All six mandatory features, including every validation path, edit/delete/undo, filters and goal crossing.
- All 19 checks pass; zero console errors; no horizontal overflow at 390 px.
- Screenshots in this README are captured from the running app.

```
PASS  empty dashboard renders with progress bar
PASS  F1 blank activity + minutes rejected
PASS  F1 negative minutes rejected
PASS  F1 future date rejected
PASS  F1 impossible minutes rejected
PASS  F2 entry saved, dashboard updates, history shows it
PASS  F1/F2 second entry added (different day + activity)
PASS  errors clear after valid submit
PASS  F3 edit updates totals and history immediately
PASS  F3 delete + undo work, dashboard recalculates
PASS  F4 search, activity filter, date range + clear work
PASS  F5 goal edit updates target and shortfall alert
PASS  F6 goal-hit alert + confetti + progress complete
PASS  F6 date-based inactivity-style alert switches with data
PASS  F2 data persists across refresh
PASS  bonus timer pre-fills and logs the form
PASS  demo data loader works with confirmation
PASS  mobile: no horizontal overflow, log CTA + goal modal work
PASS  modal closes with Escape
```

## Accessibility & responsive behaviour

- Semantic landmarks and headings, labelled inputs, `aria-invalid` + described errors, `role="progressbar"` with values.
- Dialogs use `role="dialog"`, `aria-modal`, Escape to close, focus into the dialog and restore on close.
- Toasts announce via `role="status"`; alerts are readable content, not colour-only.
- Visible focus rings, 44 px-ish touch targets, 16 px inputs (no iOS zoom), sticky header with anchor scroll margins.
- Tested at 1440 px, 1024 px, 760 px, 540 px and 390 px widths.

## Deployment

The app is a static site deployed on **GitHub Pages** and redeployed automatically on every push to `main` by GitHub Actions (`.github/workflows/deploy.yml`):

```bash
npm run build               # typecheck + static build into dist/
# push to main -> workflow installs, builds and publishes dist/ to GitHub Pages
```

The build uses a relative base (`base: './'` in `vite.config.ts`), so `dist/` also works on any static host or sub-path. You can publish manually with `gh-pages -d dist` or by uploading `dist/` anywhere.

Live: **https://akyourowngames.github.io/fitstreak-iaib/**

## More screenshots

| Logbook & filters | Bonus extras |
| --- | --- |
| ![Logbook](docs/screenshots/logbook.png) | ![Extras](docs/screenshots/extras.png) |

| Mobile dashboard | Full desktop page |
| --- | --- |
| ![Mobile](docs/screenshots/mobile-hero.png) | ![Full page](docs/screenshots/full-page.png) |

## What I would add next

- Import for the existing JSON backup (export already works).
- Optional service worker for true offline use and installability.
- Week-over-week comparison chart and per-activity personal bests.
- Optional gentle notifications, only with explicit permission.

---

Built for **IAIB 2026** · sample data only · no passwords, API keys or secrets in this repository.
