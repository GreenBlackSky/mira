# CLAUDE.md — Mira (bass)

The bass app: notes on the neck, reading onto the bass, intervals and
degrees as shapes, scales, the bass warm-up with its metronome, and the
internal-clock exercise. Pink accent (#FF5FA2 dark / #B5165A light); the
mark is a glaive. Dev server port 5173, test preview port 4173.

## The workspace (read this first)

Honmoon (the engine) and the three apps built on it, Mira, Rumi and Zoey,
are four separate repos. They are developed side by side in one npm
workspace: a parent folder, not in any repo, whose `package.json` lists
them and holds the one shared install:

```
<workspace>/            not a git repo — the local glue
  package.json          "workspaces": the projects below
  package-lock.json     the ONE lock file
  node_modules/         the ONE shared install
  huntrix/              a plain folder, no package.json
    honmoon/            the engine, @greenblacksky/honmoon
    mira/  rumi/  zoey/
```

- `@greenblacksky/honmoon` is linked to `../honmoon`, and its `package.json` points
  straight at the TypeScript/Svelte source in `src/lib`. There is no build
  or release step between engine and apps: an engine edit shows up in a
  running app at once. Apps depend on it by range (`"^0.4.0"`); a breaking
  engine change means bumping `honmoon`'s version and the ranges together.
- Everything on the phone comes from an app's `dist/` (`npm run build`),
  with the engine compiled in. The workspace only matters for development.
- Install only from the workspace root: `npm install` there. Never run
  `npm install` inside a project (it would create a stray lock file and a
  local `node_modules` that shadows the shared one).
- Every project pins the same tool versions (exact versions in each
  `package.json`). An upgrade is done in all of them at once, then
  everything is tested: `npm test` from the workspace root.
- Each project is its own git repo; the workspace and `huntrix/` are not.
- Outside the workspace (on GitHub, for example) the apps install the
  published package instead: see `honmoon/docs/PUBLISHING.md`.
- Machine-specific and personal notes live in the workspace's own
  CLAUDE.md, outside the repos. Keep this file free of them.

## Environment and tools

- Node 22. Editor settings (`.vscode/`) are git-ignored and machine-specific.
- Svelte 5 with runes (`$state`, `$derived`, `$effect`, `$props`); shared
  reactive state lives in `.svelte.ts` modules. TypeScript 6, Vite 8,
  `@sveltejs/vite-plugin-svelte` 7, svelte-check 4. Don't upgrade to
  TypeScript 7 (`@sveltejs/package` needs 6).
- Playwright is pinned to 1.56.1; first run needs
  `npx playwright install chromium`.

## Code style

- **Prettier** formats everything (`.prettierrc.json`: 100 columns, single
  quotes; `prettier-plugin-svelte` for `.svelte`). **ESLint** lints
  (`eslint.config.js`: recommended JS, typescript-eslint and Svelte rules,
  plus `curly: all`, `one-var: never`, `prefer-const`, unused names allowed
  only with a leading `_`). The four projects use identical configs — keep
  them in step.
- Before finishing a change: `npm run format`, `npm run lint` (0 errors),
  `npm run check`.
- The code was ported from a dense single-file original. A first
  readability pass is done across the engine and the apps: spelled-out
  local names, named constants instead of magic numbers, small helper
  functions, no nested ternaries. Short names remain where renaming would
  change the saved format or the public API (`Card.s/c/t/k`, Settings keys,
  shape fields like `s`/`f`/`n`, exports like `lvl`, `ivDef`, `FB`) — those
  are listed under "Code: deep refactors" in `honmoon/docs/ROADMAP.md`.
  Write new code in the spelled-out style; keep the order of random calls
  when refactoring (questions are reproducible with a seeded `Math.random`).
- `no-nested-ternary` is a warning; there are none left — don't add any.
- `public/` (icons) is excluded from formatting.

## Project notes

- Target is an Android phone: an installable PWA, later Firebase Hosting.
  Firebase is deliberately not implemented yet — only a stub.
- Names are a light nod to HUNTR/X from *KPop Demon Hunters*: Honmoon (the
  engine), Mira, Rumi, Zoey. Keep it a reference, not merchandise — no
  character art, no logos, no quotes.

## Commands (in this folder; install happens in the workspace root)

```
npm run dev        dev server with live reload (engine edits included)
npm run check      svelte-check
npm run lint       ESLint (lint:fix fixes what it can)
npm run format     Prettier rewrites the layout of every file
npm test           builds, serves on the preview port, runs Playwright
npm run build      dist/ — the finished PWA
```


## Shape of an app

An app is thin: `src/app.ts` says which drill groups, screens (routes),
tabs, Stats and Setup sections it has, and its storage key;
`src/App.svelte` maps routes to screens inside the engine's `Shell`;
`src/theme.css` sets only the accent colour; `src/mark.ts` is the weapon
drawn beside the name in the header (same drawing as `public/icon.svg`).
Anything another app could use belongs in honmoon, not here.

Icons: `public/icon.svg`, `icon-192.png`, `icon-512.png`,
`icon-maskable-512.png` (no rounded corners) are all rendered from the same
drawing — regenerate the PNGs whenever the SVG changes.

Tests: `tests/helpers.ts` taps like a phone and tolerates buttons that
vanish (auto-advance). Wait ~400 ms after a new question before tapping.

App-specific code: `src/warmup.svelte.ts` (warm-up routine, tempo per
exercise family), `src/drop.svelte.ts` (internal clock), `src/screens/`.
The warm-up exercise generators themselves live in the engine
(`music/warmups.ts`).

## Planned next (see docs/ROADMAP.md for the full plan)

Nothing below is built yet; it depends on the engine's path, lesson and
drill work (honmoon/docs/ROADMAP.md).

- A **Learn** tab with a six-stage path; today's drill groups get spread
  over the stages; gentle locking; optional placement test.
  1. First steps — instrument, tuning, posture, one finger per fret,
     alternating fingers, tab.
  2. Foundations — muting, note length, roots from chord charts,
     root–fifth–octave, time without a click.
  3. Groove — chord tones, approach notes, syncopation, ghost notes, swing
     vs straight; rock, Motown, reggae one-drop, funk feels.
  4. Techniques I — pick playing, hammer-ons/pull-offs/slides, vibrato,
     bends, double stops, natural harmonics.
  5. Techniques II — slap and pop, three-finger plucking, raking,
     thumb-style.
  6. Advanced — tapping, artificial harmonics, double thumbing, walking
     bass, modes, odd meters.
- Each technique lesson: what it is, how it feels, step-by-step exercise,
  what to avoid, timestamped YouTube segment, examples of players.
- Exercises: knowledge questions; ear (swing/straight, ghost note or not,
  legato/staccato, approach from above/below, slap or fingers, which line
  locks with a kick pattern); on-neck (chord tones, approach notes,
  root–fifth–octave); chord-chart roots; mic-graded play-along; a
  muting/note-length check (experimental).
- **5-string bass** (planned): a Setup choice of 4 or 5 strings (low B,
  B E A D G) that every drawing, drill and warm-up follows. The B string is
  appended as string index 4 so existing `fb:s:f` cards keep their meaning.
  A short lesson from stage 2: muting one more string, playing across
  instead of shifting, low ledger lines. Engine work is listed in
  honmoon's CLAUDE.md. Later, maybe: high-C 5-string and 6-string.
- **Songs** (engine feature, see honmoon's roadmap):
  - add an audio file on the phone; the bass is separated and transcribed
  - play along with or without the original bass, read it as tab and staff
    (positions chosen to keep the hand in place, 5-string aware), hear it
    alone and slowed, loop, count-in
  - files only, never downloaded from YouTube

## Google backend: Firebase (planned, not started)

Not to be implemented until asked. The design is in
`../honmoon/CLAUDE.md` (and the engine's ROADMAP): one Firebase project for
all three apps, one Hosting site per app serving its `dist/` as an
installable PWA, optional Google sign-in (redirect flow in the installed
app), and progress synced to Firestore at `users/{uid}/apps/mira` with
offline persistence — everything keeps working without signing in.

Mira's own share: its Hosting site, its web config passed to the store, and the shared sign-in card in Setup. Candidates for the shared user document later: tap calibration and preferences.
Deploy config (`firebase.json`, `.firebaserc`) will live in this repo;
`firebase-tools` comes from the workspace (`npx firebase deploy`), not a
global install.

