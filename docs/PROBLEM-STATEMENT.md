# 📄 Problem Statement — FitStreak (IAIB 2026)

This is a concise reference copy of the brief FitStreak was built for, with where each requirement is implemented.

## The brief

Students spend long hours at school, in tuition, and on screens, and may not notice how little they move. Build a simple activity tracker that makes daily movement visible and encourages consistent activity.

**Task:** Build a browser-based activity tracker that helps students record physical activity, understand their activity patterns, and work towards a weekly active-minutes goal.

- **What the user logs:** Date, Activity (e.g. walking, cycling, sports), Minutes (positive number), Energy after (rating 1–5).
- **Goal:** Active minutes per week.
- **Dashboard must show:** total active minutes in the last 7 days; minutes by activity type (chart); number of active days in the last 7 days; progress towards the weekly target.
- **Smart alerts must include:** “No activity logged for 3 days. Time to move!” (detected from dates) and “You're 120 minutes short of this week's goal.” (remaining minutes from the current week's total).
- **Rules:** works on laptop and phone; no login; data saved in the browser; sample/fictional data only; list every AI tool, app builder and library in the README; no secrets in the repo.
- **“This week”** means the last 7 days, including today and the 6 days before it.

## Requirement → implementation map

| Requirement | Where it lives in the app | Code |
| --- | --- | --- |
| F1 Add an entry + validation | “Log a move” form + edit modal | `src/components/EntryForm.tsx`, `src/lib/validation.ts` |
| F2 Saved history, newest first, survives refresh | “The logbook” | `src/components/History.tsx`, `src/lib/storage.ts` |
| F3 Edit and delete with instant recalculation | Pencil / bin buttons, edit modal, confirm + undo toast | `src/components/EditModal.tsx`, `src/App.tsx` |
| F4 Filter and search | Search box, activity dropdown, From/To dates | `src/components/History.tsx` |
| F5 Goal and dashboard | Weekly total, active days, chart, progress bar, week strip | `src/components/ProgressCard.tsx`, `ActivityChart.tsx`, `GoalModal.tsx` |
| F6 Smart alerts (≥ 2, date-based) | “Notes to self” | `src/lib/alerts.ts`, `src/components/AlertsPanel.tsx` |
| Optional extras | Movement timer, streak badges, milestones, rule-based coach | `TimerCard.tsx`, `BadgesCard.tsx`, `CoachCard.tsx`, `src/lib/badges.ts`, `src/lib/coach.ts` |
| Works on phone and laptop | Responsive layout 390 px → 1440 px | `src/styles.css` |
| No login, browser storage only | No auth, `localStorage` only | `src/lib/storage.ts` |

## Bonus ideas from the brief

- ✅ Activity streak badges — 8 milestone stickers
- ✅ Workout or movement timer — persistent timer that pre-fills the log form
- ✅ Personal activity milestones — total minutes and streak tiers
- ✅ Coach that uses the student's own data — offline, rule-based “pocket coach”

## Screenshots & recordings

Live app: <https://akyourowngames.github.io/fitstreak-iaib/>

All screenshots and GIFs in the main [README](../README.md) are captured from the running app with fictional data.
