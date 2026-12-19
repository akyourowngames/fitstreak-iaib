<div align="center">

# ⚡ FitStreak

### A paper-style fitness journal for students — *move a little, every day.*

Log the walks, cycles and sweaty bits. FitStreak turns them into stamps, streaks, a weekly active-minutes goal and smart notes that actually notice your dates.

[![Live Demo](https://img.shields.io/badge/LIVE%20DEMO-GitHub%20Pages-47765a?style=for-the-badge&logo=githubpages&logoColor=white)](https://akyourowngames.github.io/fitstreak-iaib/)
[![Source Code](https://img.shields.io/badge/SOURCE-GitHub-27221a?style=for-the-badge&logo=github&logoColor=white)](https://github.com/akyourowngames/fitstreak-iaib)
[![License](https://img.shields.io/badge/LICENSE-MIT-e2572f?style=for-the-badge&logo=opensourceinitiative&logoColor=white)](LICENSE)
[![IAIB 2026](https://img.shields.io/badge/IAIB-2026-27221a?style=for-the-badge&labelColor=e2572f)](docs/PROBLEM-STATEMENT.md)

[![React 18](https://img.shields.io/badge/React-18-27221a?style=for-the-badge&logo=react&logoColor=61DAFB)](#-ai-tools-and-libraries-used)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](#-ai-tools-and-libraries-used)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](#-ai-tools-and-libraries-used)
[![Tests](https://img.shields.io/badge/TESTS-19%20passed-47765a?style=for-the-badge&logo=playwright&logoColor=white)](#-testing)
[![Mobile](https://img.shields.io/badge/MOBILE-390px%20to%20desktop-27221a?style=for-the-badge&labelColor=e2572f)](#-accessibility-and-responsiveness)
[![Backend](https://img.shields.io/badge/BACKEND-none-5d5343?style=for-the-badge&logo=serverless&logoColor=white)](#-data-model-and-privacy)

**🔗 [Live App](https://akyourowngames.github.io/fitstreak-iaib/)** &nbsp;·&nbsp; **💻 [Source Code](https://github.com/akyourowngames/fitstreak-iaib)** &nbsp;·&nbsp; **📄 [Problem Statement](docs/PROBLEM-STATEMENT.md)**

<img src="docs/gifs/add-entry.gif" alt="Demo: logging a 45-minute cycle ride in FitStreak" width="860" />

<sub>▲ Real recording of the app — no mockups. More GIFs in the [Demo Tour](#-demo-tour).</sub>

</div>

---

## 📖 Table of Contents

| | | |
| --- | --- | --- |
| [💡 The Idea](#-the-idea) | [🎬 Demo Tour](#-demo-tour) | [🧩 Mandatory Features](#-mandatory-features) |
| [🎁 Bonus Extras](#-bonus-extras) | [🔔 Smart Alerts](#-smart-alerts) | [📅 The Rolling 7-Day Window](#-the-rolling-7-day-window) |
| [🏗️ Architecture](#-architecture) | [💾 Data Model and Privacy](#-data-model-and-privacy) | [✅ Validation Rules](#-validation-rules) |
| [🎨 Design Direction](#-design-direction) | [📸 Screenshots](#-screenshots) | [🧪 Testing](#-testing) |
| [♿ Accessibility and Responsiveness](#-accessibility-and-responsiveness) | [🤖 AI Tools and Libraries Used](#-ai-tools-and-libraries-used) | [🛠️ Run Locally](#-run-locally) |
| [☁️ Deployment on GitHub Pages](#-deployment-on-github-pages) | [🗺️ Roadmap](#-roadmap) | [📄 License](#-license) |

---

## 💡 The Idea

> **Problem statement (IAIB 2026):** Students spend long hours at school, in tuition and on screens, and may not notice how little they move. Build a simple activity tracker that makes daily movement visible and encourages consistent activity.

**FitStreak** is a browser-based activity tracker that takes about twenty seconds a day:

1. **Log it** — what you did, how many minutes, and how it felt.
2. **See it** — a rolling 7-day total, minutes by activity, active days, a stamp strip and a streak on one paper-like dashboard.
3. **Feel nudged** — smart notes written from your own dates: *"No activity logged for 3 days. Time to move!"*, *"You're 120 minutes short of this week's goal."*

**Who it helps:** school and coaching students who want to move more without a wearable, an account or a subscription. It runs on a laptop in a hostel room or on a phone between classes, works with no login, and keeps everything on the device.

**Why a paper journal?** Fitness apps drift toward neon dashboards and guilt graphs. FitStreak instead looks like a workout logbook you would actually want to open: cream paper, ink outlines, rubber stamps, washi tape, striped progress bars and a handwritten coach note.

---

## 🎬 Demo Tour

Every clip below is a real recording of the running app, captured by [`scripts/gifs.py`](scripts/gifs.py) (Playwright CDP screencast + Pillow).

### 1️⃣ Log a move in twenty seconds

Click **Log a move** in the header, pick an activity, tap a quick minute chip, rate your energy and stamp it in. The progress bar, week strip, chart, history and smart notes all move together.

<img src="docs/gifs/add-entry.gif" alt="Logging a 45-minute cycle ride: form fills, progress jumps from 150 to 195 of 300 minutes, toast confirms" width="860" />

### 2️⃣ Hit the weekly goal 🎉

Crossing the weekly target flips the progress bar to sage green, stamps it **DONE**, fires confetti and swaps the shortfall alert for a goal-complete note.

<img src="docs/gifs/goal-celebration.gif" alt="Adding a 150-minute yoga session to reach 300 of 300 minutes: confetti, goal complete toast and green progress bar" width="820" />

### 3️⃣ Search, filter, edit, delete and undo in the logbook

Filter by activity, search notes, edit minutes in a modal, tear an entry out and bring it back with **Undo** — totals update instantly.

<img src="docs/gifs/logbook.gif" alt="Logbook: filtering by Walk, searching park, editing minutes to 35, deleting an entry and undoing" width="860" />

### 4️⃣ It fits in a pocket

<p align="center">
  <img src="docs/gifs/mobile-tour.gif" alt="Mobile tour of FitStreak at 390 pixels wide" width="300" />
</p>

> **Try it yourself → [akyourowngames.github.io/fitstreak-iaib](https://akyourowngames.github.io/fitstreak-iaib/)** — no login, no setup. Open the footer and press **Load demo week** to explore instantly.

---

## 🧩 Mandatory Features

All six required features are implemented, responsive, and covered by automated Playwright checks.

| | Feature | Where it lives | What it does |
| :---: | --- | --- | --- |
| **F1** | ➕ **Add an entry** | “Log a move” form | Date, activity, minutes, energy (1–5) and an optional note. Rejects blank fields, negative/zero/decimal minutes, more than 1,440 minutes a day, future dates and impossible dates — with inline messages, a shake animation and focus on the first invalid field. |
| **F2** | 💾 **Saved history** | “The logbook” | Every record is saved to `localStorage` on the spot, survives refresh/reopen, and lists **newest first**, grouped by day with a per-day total. |
| **F3** | ✏️ **Edit and delete** | Pencil / bin on every row | Edits open a prefilled modal; deletes ask for confirmation and offer a 5-second **Undo** toast. Dashboard totals, chart, progress bar, streak and alerts recalculate immediately. |
| **F4** | 🔎 **Filter and search** | Logbook toolbar | Text search (activity, note, minutes, date, energy), an activity dropdown, a **From → To** date range and one-tap clear, with friendly empty states. |
| **F5** | 🎯 **Goal and dashboard** | Dashboard card | Editable weekly goal (30–3,000 min), rolling 7-day total, active days, current streak, average per active day, **minutes-by-activity chart** (7 days / all time), 7-day stamp strip and a striped **progress bar** with a DONE stamp at 100%. |
| **F6** | 🔔 **Smart alerts** | “Notes to self” | Up to four live notes generated from your entries every render — including the required inactivity alert (date-based) and the required shortfall alert (remaining minutes from the current week's total). |

---

## 🎁 Bonus Extras

| Extra | What it does |
| --- | --- |
| ⏱️ **Movement timer** | Start / pause / finish with a tabular clock and activity picker. State survives refresh; **Finish & log** pre-fills the form (you still confirm the stamp). |
| 🏅 **Milestone stickers** | 8 badges — First Stamp, Warm-Up (3-day streak), Week Warrior (7), Fortnight Fuel (14), 300 Club, Kilo-Mover (1,000 min), Goal Getter and Variety Pack (5 activity types) — with progress bars on locked stickers. |
| 🧑‍🏫 **Pocket coach** | Two practical, rule-based tips from your own data: inactivity, low average energy, one activity dominating the week, or the gentle maths to close the goal gap. Fully offline. |
| 🎉 **Delight** | Confetti + victory toast when you cross the weekly goal, rubber-stamp week strip, undoable deletes, a one-click **demo week** (8 fictional entries), JSON backup export and a “start over” reset. |

---

## 🔔 Smart Alerts

Generated in [`src/lib/alerts.ts`](src/lib/alerts.ts) and shown as taped paper notes. Every message recalculates when data changes.

| Tone | Title | Trigger | Message |
| :---: | --- | --- | --- |
| 🟥 Danger | **Time to move** | No entry for **3+ days** (date maths) | `No activity logged for 3 days. Time to move!` (longer gaps include the day count and last stamp date) |
| 🟨 Warning | **Goal in sight** / **So close!** | 7-day total is under the goal | `You're 120 minutes short of this week's goal.` |
| 🟩 Success | **Weekly goal complete** | 7-day total ≥ goal | Total minutes, how far past the goal, and a bow |
| 🟦 Info | **Fresh page, fresh start** | No entries at all | Invitation to log a first 10-minute walk |
| 🟦 Info | **Rest day, huh?** / **Two days quiet** | Last entry 1–2 days ago | Last activity date + a gentle nudge |
| 🟦 Info | **Today is a blank page** | Nothing logged today yet | Suggests 15 minutes to keep the week ticking |
| 🟦 Info | **This week at a glance** | Any entry in the window | Sessions, active days and average minutes |
| 🟦 Info | **Spread the sweat** | Fewer than 4 active days in the window | Suggests 4+ active days |
| 🟩🟦 | **Trending up** / **Slight dip** | Previous 7 days had activity | Compares this window with the 7 days before |
| 🟦 Info | **Rolling window** | Minutes logged 6 days ago | Warns which minutes will roll out tomorrow |

---

## 📅 The Rolling 7-Day Window

As the rules require, **“this week” always means the last 7 days, including today and the 6 days before it.** The same window drives the total, the chart, active days, goal progress and every alert.

```
today: 2026-12-19 (Sat)
window: Dec 13 · 14 · 15 · 16 · 17 · 18 · 19   ← 7 day keys, oldest → today
```

- Dates are stored as local `YYYY-MM-DD` keys and parsed strictly (no timezone drift).
- A **streak** counts consecutive days with at least one entry, ending today — or yesterday if you have not stamped today yet.
- The rolling-window alert watches day `today − 6`, the minutes that will expire tomorrow.

---

## 🏗️ Architecture

FitStreak is a fully client-side React app. There is no server: `App.tsx` owns the state, `src/lib/*` holds pure logic, and `localStorage` is the only persistence.

```mermaid
flowchart TB
    subgraph UI["🖥️ UI layer · React components"]
        HDR["Header + Ticker"]
        PRG["ProgressCard<br/>total · goal · week strip · stats"]
        FRM["EntryForm<br/>shared add + edit"]
        CHT["ActivityChart<br/>7 days / all time"]
        ALT["AlertsPanel<br/>taped smart notes"]
        HST["History<br/>search · filters · edit · delete"]
        EXT["Extras<br/>Timer · Coach · Badges"]
        OVL["Modals · Toast · Confetti"]
    end

    subgraph STATE["🧠 App state · App.tsx"]
        ST[("entries<br/>weeklyGoal")]
        HND["Handlers<br/>add · edit · delete + undo<br/>goal · demo · export · reset"]
    end

    subgraph LOGIC["⚙️ Pure logic · src/lib"]
        DAT["dates.ts<br/>local date keys · rolling 7 days"]
        VAL["validation.ts<br/>form rules"]
        STA["stats.ts<br/>totals · chart · streak"]
        ALR["alerts.ts<br/>date-aware notes"]
        GAM["badges.ts · coach.ts"]
        STO["storage.ts<br/>load · sanitize · save"]
    end

    DB[("🗄️ localStorage<br/>fitstreak.state.v1<br/>fitstreak.timer.v1")]

    HDR -->|goal chip + nav| HND
    PRG -->|edit goal| HND
    FRM -->|validated entry| HND
    HST -->|edit / delete| HND
    EXT -->|timer finish| HND
    OVL -->|confirm / undo| HND
    HND --> ST
    ST -->|props| PRG
    ST -->|props| CHT
    ST -->|props| ALT
    ST -->|props| HST
    ST -->|props| EXT
    ST -->|props| OVL
    ST --> STA
    ST --> ALR
    ST --> GAM
    STA --> ALR
    HND --> VAL
    HND --> STO
    ST --> STO
    STO <--> DB

    classDef uiBox fill:#fffaf0,stroke:#27221a,stroke-width:2px,color:#27221a
    classDef stateBox fill:#e2572f,stroke:#27221a,stroke-width:2px,color:#fffaf0
    classDef logicBox fill:#e8b23e,stroke:#27221a,stroke-width:2px,color:#27221a
    classDef storeBox fill:#47765a,stroke:#27221a,stroke-width:2px,color:#fffaf0

    class HDR,PRG,FRM,CHT,ALT,HST,EXT,OVL uiBox
    class ST,HND stateBox
    class DAT,VAL,STA,ALR,GAM,STO logicBox
    class DB storeBox
```

**Data flow when an entry is stamped:**

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant Form as EntryForm
    participant App as App.tsx
    participant Lib as src/lib
    participant LS as localStorage

    Student->>Form: date · activity · minutes · energy · note
    Form->>Lib: validateDraft()
    alt invalid
        Lib-->>Form: field errors
        Form-->>Student: inline messages + shake + focus first error
    else valid
        Form->>App: onSubmit(entry)
        App->>Lib: getWeekStats() · getAlerts() · getBadges() · getCoachTips()
        App->>LS: saveState()
        Lib-->>App: new totals, chart slices, alerts, badges, tips
        App-->>Student: re-render dashboard + toast (+ confetti on goal hit)
    end
```

### 🗂️ Project Structure

```
fitstreak/
├── .github/workflows/deploy.yml    # build + publish dist/ to GitHub Pages on every push to main
├── index.html                      # fonts, meta, inline SVG favicon
├── package.json · package-lock.json
├── tsconfig.json · vite.config.ts  # strict TS · relative base './'
├── src/
│   ├── App.tsx                     # state, handlers, page composition
│   ├── main.tsx
│   ├── styles.css                  # complete custom design system
│   ├── types.ts · data.ts          # models · activities, energy labels, goal presets
│   ├── lib/
│   │   ├── dates.ts                # strict local-date parsing, rolling windows, formatting
│   │   ├── validation.ts           # form rules and error messages
│   │   ├── storage.ts              # load / sanitize / save, demo data, uid
│   │   ├── stats.ts                # week stats, streak, activity slices, trends
│   │   ├── alerts.ts               # date-aware smart alert engine
│   │   ├── badges.ts               # milestone definitions
│   │   └── coach.ts                # rule-based pocket coach
│   └── components/
│       ├── Header.tsx              # brand, nav, goal chip, ticker strip
│       ├── ProgressCard.tsx        # weekly total, progress bar, week strip, stat tiles
│       ├── ActivityChart.tsx       # minutes by activity (7 days / all time)
│       ├── AlertsPanel.tsx         # taped smart notes
│       ├── EntryForm.tsx           # shared add + edit form
│       ├── History.tsx             # logbook, search, filters, rows
│       ├── TimerCard.tsx           # movement timer
│       ├── BadgesCard.tsx          # milestone stickers
│       ├── CoachCard.tsx           # pocket coach
│       ├── Modal.tsx · GoalModal.tsx · EditModal.tsx · ConfirmDialog.tsx
│       └── Toast.tsx · Confetti.tsx · Icon.tsx · Footer.tsx
├── scripts/                        # Playwright: e2e.py, gifs.py, shots.py, verify_live.py
├── docs/                           # gifs + screenshots + problem statement
├── README.md · LICENSE
```

---

## 💾 Data Model and Privacy

```jsonc
// localStorage["fitstreak.state.v1"]
{
  "version": 1,
  "weeklyGoal": 300,
  "entries": [
    {
      "id": "6a1f…",             // uuid
      "date": "2026-12-19",       // local YYYY-MM-DD
      "activity": "walk",         // walk | run | cycle | sports | yoga | swim | strength | dance
      "minutes": 25,              // whole number, 1–1440
      "energy": 4,                // 1–5
      "note": "Morning loop around the park",  // optional, ≤ 120 chars
      "createdAt": 1797696000000  // epoch ms, used to sort entries within a day
    }
  ]
}
```

- 🔐 **No accounts, no backend, no network calls, no analytics.** Everything lives in the browser; the timer also persists under `fitstreak.timer.v1`.
- 🧹 **Sanitised on load** — corrupt JSON or invalid records are dropped instead of crashing the app.
- 📦 **Backup** — the footer exports a JSON snapshot (`fitstreak-backup-YYYY-MM-DD.json`); “Start over” clears everything after confirmation.
- 🧪 **Sample data only** — the built-in demo week is fictional, and no real personal details are bundled.

---

## ✅ Validation Rules

| Field | Rule | Example error shown inline |
| --- | --- | --- |
| 📅 **Date** | Required · must be a real calendar date · today or earlier · not before 2000 | `That date hasn’t happened yet — pick today or earlier.` |
| 🏃 **Activity** | Required · one of 8 activities | `Choose the activity you did.` |
| ⏱️ **Minutes** | Required · whole number · 1–1,440 | `Sweat math: a day only has 1,440 minutes.` |
| ⚡ **Energy** | Required · integer 1–5 | `Rate your energy from 1 to 5.` |
| 📝 **Note** | Optional · ≤ 120 characters | `Keep notes under 120 characters.` |
| 🎯 **Weekly goal** | Integer · 30–3,000 (presets 150 / 200 / 300 / 400 / 500) | `Keep it under 3,000 minutes — this is a school week, not a Tour de France.` |

---

## 🎨 Design Direction

| Token | Hex | Where it appears |
| --- | --- | --- |
| 🍅 Tomato | `#e2572f` | Primary actions, progress stripes, streak accents, logo stamp |
| 🌿 Sage | `#47765a` | Goal-complete bar, success notes, secondary timer button |
| 🌼 Mustard | `#e8b23e` | Energy bolts, quick-set chips, washi tape, highlights |
| 📒 Paper | `#f3edde` | Page background with a faint dotted ledger grid + paper grain |
| 🧾 Card | `#fffaf0` | Cards and raised surfaces |
| 🖋️ Ink | `#27221a` | Text, 2px outlines and hard offset shadows |

- **Playful but calm:** every button is a chunky ink-outlined key with a hard shadow that physically presses down (`:active`), inspired by playful paper UI kits — no neon, no glow, no glassmorphism.
- **Paper-journal details:** rubber-stamp check marks on the 7-day strip, washi tape on sticky notes and the form card, handwritten Caveat annotations (“how did it feel?”, “ten minutes counts”), folded-corner notes and a ticker strip.
- **Typography:** **Fraunces** (display serif), **DM Sans** (UI) and **Caveat** (handwriting) via Google Fonts.
- **Bespoke everything:** hand-written CSS design system, custom inline SVG icon set (34 icons) and a custom CSS bar chart — **no UI kit, no icon pack, no chart library**.
- **Motion with manners:** transitions on progress bars, buttons, notes and modals; confetti for goal day; everything honours `prefers-reduced-motion`.

---

## 📸 Screenshots

| 🗂️ Logbook with search & filters | 🎁 Bonus extras: timer, coach, badges |
| --- | --- |
| ![Logbook](docs/screenshots/logbook.png) | ![Extras](docs/screenshots/extras.png) |

| 📱 Mobile dashboard (390 px) | 🖥️ Full desktop page |
| --- | --- |
| ![Mobile](docs/screenshots/mobile-hero.png) | ![Full page](docs/screenshots/full-page.png) |

<sub>All screenshots are real captures from the running app (`scripts/shots.py`), taken with the fictional demo week loaded.</sub>

---

## 🧪 Testing

Automated end-to-end checks with **Playwright** against the dev server, plus a smoke test against the live GitHub Pages deployment.

```bash
python scripts/e2e.py          # 19 feature checks (dev server on :5173)
python scripts/verify_live.py  # live production smoke test
python scripts/shots.py        # regenerate README screenshots
python scripts/gifs.py         # regenerate README GIFs
```

| Suite | Result |
| --- | --- |
| `scripts/e2e.py` — mandatory features, validation, persistence, mobile | ✅ **19 / 19 passed** |
| `scripts/verify_live.py` — live demo load, add entry, reload persistence | ✅ passed, 0 console errors |
| Mobile layout audit at 390 px | ✅ 0 px horizontal overflow |
| Production build (`tsc --noEmit && vite build`) | ✅ clean, strict mode |

<details>
<summary><b>See all 19 checks</b></summary>

```text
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

ALL 19 CHECKS PASSED
```

</details>

---

## ♿ Accessibility and Responsiveness

- **Semantics:** header / nav / main / section / footer landmarks, one `h1`, labelled inputs, `<fieldset>` + `<legend>` for activity and energy groups.
- **Errors & state:** `aria-invalid` + `aria-describedby` on invalid fields, `role="alert"` errors, `role="progressbar"` with min/max/now/text, `role="status"` toast.
- **Dialogs:** `role="dialog"`, `aria-modal`, labelled by title, Escape and backdrop click close, focus moves in and returns to the trigger.
- **Keyboard:** every control is a real button/input; visible mustard focus rings; skip link to the dashboard.
- **Touch & zoom:** 16 px inputs (no iOS zoom), generous hit areas, no hover-only actions.
- **Motion:** `prefers-reduced-motion` disables marquee, confetti, smooth scroll and transitions.
- **Responsive:** verified at 390, 540, 760, 900, 1020, 1440 px — the layout collapses from two columns to one, stat tiles restack, filters wrap, the goal chip hides on phones (the Edit goal button stays), and the week strip stays legible.

---

## 🤖 AI Tools and Libraries Used

Complete disclosure for the submission form — every AI tool, app builder, library and other tool used.

### AI tools

| Tool | Role |
| --- | --- |
| **Qoder Desktop** (AI coding agent / IDE) | Used to design, code, test, record GIFs and deploy the entire project in one session — from the first component to this README. |

> **AI disclosure:** the code in this repository was written with an AI coding agent (Qoder) under my direction. FitStreak has **no AI at runtime**: the pocket coach is a deterministic, rule-based function over your own entries that runs offline. No API keys, passwords or secrets exist in this repository.

### Libraries and frameworks

| Library | Version | What it does here |
| --- | --- | --- |
| **React** + **React DOM** | 18.3 | Component UI and state |
| **TypeScript** | 5.6 | Strict typing (`strict`, no unused locals/params) |
| **@vitejs/plugin-react** | 4.3 | JSX transform + fast refresh |

### Build, test and tooling

| Tool | Version | What it does here |
| --- | --- | --- |
| **Vite** | 6.x | Dev server and production build |
| **Node.js** + **npm** | 24 / 11 | Runtime and package manager |
| **Playwright** (Python) | 1.60 | 19 end-to-end checks, live smoke test, screenshots, GIF recording |
| **Python** | 3.12 | Test and capture scripts |
| **Pillow (PIL)** | 11.3 | Assembles the frames from Playwright into README GIFs |
| **Google Fonts** | — | Fraunces, DM Sans, Caveat typefaces |
| **GitHub Actions** | — | Runs `npm ci && npm run build` and publishes `dist/` on every push to `main` (uses `actions/checkout@v4`, `actions/setup-node@v4`, `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, `actions/deploy-pages@v4`) |
| **GitHub Pages** | — | Static hosting |

### Deliberately not used

| Thing | Why not |
| --- | --- |
| Backend / database / auth | Not needed — the brief asks for browser storage with no accounts |
| UI kit (Tailwind, MUI, Bootstrap…) | A bespoke CSS design system carries the paper-journal look |
| Chart library | The bar chart is a handful of styled divs with real data proportions |
| Icon library | 34 hand-drawn-style inline SVG icons in `Icon.tsx` |
| Analytics / trackers | Privacy by default; nothing leaves the browser |

---

## 🛠️ Run Locally

```bash
# 1. Install
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Production build — typecheck + bundle into dist/
npm run build

# 4. Preview the production build
npm run preview
```

**Stack requirements:** Node.js 18+ (tested on 24) and npm. No environment variables, API keys or backend needed.

**Optional test tooling:**

```bash
pip install playwright pillow && playwright install chromium
python scripts/e2e.py        # needs the dev server running
python scripts/gifs.py       # needs the dev server running
```

---

## ☁️ Deployment on GitHub Pages

The live site is deployed on **GitHub Pages** and redeployed automatically on every push to `main`:

```
push to main ──▶ GitHub Actions (.github/workflows/deploy.yml)
                  ├─ npm ci
                  ├─ npm run build   (tsc --noEmit && vite build)
                  └─ upload dist/ ──▶ GitHub Pages ──▶ https://akyourowngames.github.io/fitstreak-iaib/
```

- `vite.config.ts` uses `base: './'`, so the same `dist/` works under the `/fitstreak-iaib/` project sub-path, on a root domain, or offline from a folder.
- Pages is set to **Source: GitHub Actions** in the repository settings; the workflow can also be run manually from the Actions tab.
- **Live → [https://akyourowngames.github.io/fitstreak-iaib/](https://akyourowngames.github.io/fitstreak-iaib/)**

---

## 🗺️ Roadmap

- [ ] Import for the existing JSON backup (export already works)
- [ ] Service worker for true offline use and installability (PWA)
- [ ] Week-over-week comparison chart and per-activity personal bests
- [ ] Optional gentle reminders — only with explicit permission
- [ ] CSV export for sharing a week with a coach

---

## 📄 License

Released under the [MIT License](LICENSE).

---

## 🙌 Credits

- **Problem statement:** *FitStreak — Fitness and Activity Tracker*, IAIB 2026 (see [docs/PROBLEM-STATEMENT.md](docs/PROBLEM-STATEMENT.md)).
- **Typefaces:** [Fraunces](https://fonts.google.com/specimen/Fraunces), [DM Sans](https://fonts.google.com/specimen/DM+Sans) and [Caveat](https://fonts.google.com/specimen/Caveat) from Google Fonts (open-source licences).
- **Built with:** React, TypeScript, Vite, Playwright, Pillow and Qoder.
- **Sample data:** all demo entries are fictional. No real people, no secrets.

<div align="center">

**Move a little. Every day.** ⚡

[⬆ Back to top](#-fitstreak)

</div>
