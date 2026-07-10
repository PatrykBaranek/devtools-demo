# How to present this demo

A script for a ~25–30 minute live-code walkthrough. Three acts, one thesis
running through all of them: **you can't optimize what you can't see —
here's how to see it.**

---

## Before you're on stage

- [ ] `npm install && npm run dev` — confirm it's running, close other noisy tabs
- [ ] Install **React DevTools** and **SWR DevTools** browser extensions (links in `README.md`) on the machine you're presenting from — they won't appear otherwise
- [ ] Open the browser DevTools panel once and confirm you see **⚛️ Components**, **⚛️ Profiler**, and **SWR** tabs. Dock DevTools to the bottom, not the side — more room to show the flame graph
- [ ] Zoom the browser to ~125–150% and bump your OS font size if presenting on a projector
- [ ] Do one dry run of each demo end-to-end so the JSONPlaceholder API calls are warm (first load can be slow on conference wifi)

---

## Act 1 — React DevTools (≈8 min)

**Thesis:** unnecessary re-renders are invisible unless you go looking for them.

1. Land on the **React DevTools** tab in the app. Read the intro out loud —
   don't explain memo yet, just frame the problem: "this button ticks a
   number, watch the tree."
2. With the "optimize" switch **off**, open the real **Components** tab in
   browser DevTools, click the gear icon → check **"Highlight updates when
   components render."**
3. Click **tick parent state** 2–3 times. Every row in the app flashes, and
   every render count in the tree climbs together. Point at the in-app
   "renders" badges — they agree with what's flashing.
4. Flip the **optimize with memo + useCallback** switch on. Tick again —
   only the parent's own badge moves now. The rows are untouched.
5. Now open the **Profiler** tab, hit record, tick once with optimization
   on, stop recording. Show the flame graph: the memoized rows render as
   thin/greyed bars (bailed out), the parent is the only full-height bar.
6. Land the lesson: *"memo only pays off if the props are actually stable
   — that's what `useCallback` on `handleSelect` is doing. Without it,
   you'd be creating a new function every render and memo would never
   bail out, no matter how you wrap the child."*
7. Optional aside if someone asks about the render counters seeming to
   jump by exactly 1 (not 2): mention this app deliberately isn't wrapped
   in `<StrictMode>` so the numbers stay clean for the room — StrictMode's
   intentional double-render in dev is still the right default for real
   projects.

**Best practices to state out loud here:**
- Measure with the Profiler before reaching for `memo`/`useMemo`/`useCallback` — don't guess
- Turn on "highlight updates" while developing a complex screen, turn it off when you're done (it's noisy)
- Name your components — anonymous arrow-function components show up as `<Anonymous>` in the tree and make this whole workflow harder
- `memo` is a bailout, not a guarantee — it still re-renders if any prop changed by reference

---

## Act 2 — SWR (≈8 min)

**Thesis:** your cache is a real, inspectable thing — stop guessing whether a request re-fired.

1. Switch to the **SWR** tab. Open the SWR DevTools panel in browser
   DevTools now (separate tab from React's Components/Profiler).
2. Load the page fresh — the **Cache** panel shows a `GET /users` entry
   appear the moment the list renders. Point out the **History** panel
   logging the same call with timing.
3. Click a user to load their posts. Narrate: *"the posts key is `null`
   until you pick someone — SWR just skips the fetch, no `if` statement
   needed in the component."* Show the new cache entry appear for
   `/posts?userId=…`.
4. Click a **different** user, then click back to the first one. The UI
   updates instantly (served from cache) — watch the **Network** panel:
   there's no waterfall bar for the instant part, then a background
   revalidation bar appears a moment later. This is the "stale" then
   "revalidate" half of stale-while-revalidate, visible as two separate
   events.
5. Click the star on a user. Narrate the optimistic update: the UI flips
   before any network round-trip completes. Point at the **Inspector**
   panel's `optimistic mutate` log line and, if you want to show a
   rollback, throttle your network to offline in browser DevTools first.
6. Turn on **live mode**. Watch the Network panel's waterfall get a new
   bar every 4 seconds without any user interaction — this is
   `refreshInterval` polling.
7. Turn on **simulate error state**, hit **revalidate users**. Show the
   error surface in the UI and the failed request in SWR DevTools' History
   panel. Turn it back off and revalidate again to recover, live, in front
   of the room.

**Best practices to state out loud here:**
- Keys should be stable and serializable — an object literal as a key will break caching because it's a new reference every render
- Use `null` as a key for conditional/dependent fetching instead of guarding inside the fetcher
- Prefer `mutate` with optimistic data for anything the user expects to feel instant (likes, favorites, toggles)
- Don't reach for a global loading spinner — `isLoading` vs `isValidating` let you distinguish "no data yet" from "revalidating in the background"

---

## Act 3 — TanStack Form (≈8 min)

**Thesis:** the same render-awareness lesson from Act 1, applied to forms — plus a real devtools panel built for it.

1. Switch to the **TanStack Form** tab. Click the floating **TanStack
   Devtools** trigger (bottom-right corner) and pin the panel open —
   select the **Form** plugin tab if it's not already active.
2. Type in the **project name** field. In the real devtools panel, show
   the field's live value and `isValidating` flipping to true — it's
   running an async "name taken" check with debounce. Type `taken`
   exactly to trigger the failure case, then fix it.
3. Leave **email** blank and blur out of it — show the sync validation
   error appear, and the same field state in the devtools panel's error
   map.
4. Check **"Notify me by SMS"** — a new **phone** field appears, required
   only in this state. This is the cross-field pattern: it's rendered via
   `form.Subscribe` watching `notifyBySms`, not a prop drilled in from a
   parent.
5. Type in the **bio** textarea. Point at two numbers on screen at once:
   the **whole-form renders** badge at the top climbs on every keystroke
   in *any* field, but the **scoped renders** count next to the character
   counter only climbs while you're typing in bio specifically — because
   it subscribes to just `state.values.bio.length` via `form.Subscribe`.
   This is Act 1's memo lesson, restated for forms.
6. Submit a valid form. Show the submit button's disabled state tracking
   `canSubmit` live, and the "submitting…" label tracking `isSubmitting` —
   both driven by `form.Subscribe` so only the button re-renders while
   the rest of the form doesn't.

**Best practices to state out loud here:**
- Colocate validation with the field (`validators` on `form.Field`) instead of one giant function at the top of the component
- Reach for `onChangeAsync` + `asyncDebounceMs` for anything that hits a network — don't hand-roll `useEffect` + `setTimeout` for this
- Scope re-renders with `form.Subscribe`/`useSelector` around anything expensive (a character counter, a live preview) instead of reading `form.state` directly in the parent
- The official devtools panel is free with `@tanstack/react-devtools` + `@tanstack/react-form-devtools` — there's no reason not to have it open while developing a non-trivial form

---

## Wrap-up (≈2 min)

Put all three devtools side by side conceptually:

| Tool | What it's for | Where it lives |
|---|---|---|
| React DevTools | component tree, props/state, render performance | browser extension |
| SWR DevTools | cache contents, fetch history, request waterfall | browser extension |
| TanStack Devtools (Form plugin) | live field/form state, validation, errors | in-app floating panel |

Close on the thesis: all three exist to answer the same question — *"what
is actually happening right now, that I can't see just by reading the
code?"*

---

## Anticipated questions

- **"Does the Inspector panel replace the real devtools?"** No — it's a
  teaching aid built into this demo so the room can follow along even from
  the back row. In a real project you'd rely on the actual extensions/panel,
  not build your own event log.
- **"Why remove StrictMode?"** Purely so the render counters shown live
  stay easy to narrate (see the comment in `src/main.tsx`). Recommend it
  stays on in real applications.
- **"Does SWR DevTools work with SWR v1?"** Only with the `swr-devtools`
  npm package wrapping the app in `<SWRDevTools>` — v2+ (used here) needs
  nothing.
- **"Is TanStack Form's devtools panel included in production builds?"**
  No — treat it like any other dev-only tool and make sure it's excluded
  from your production entry point.
