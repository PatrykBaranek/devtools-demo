# Debugging & Data Lab

A live demo app built for a talk on **React DevTools**, **SWR**, and
**TanStack Form** — each section is a real, interactive feature (not
screenshots) designed to be inspected live with the actual devtools during a
presentation.

See **`HOW_TO_PRESENT.md`** for a full walkthrough script: what to click,
in which tool, in which order.

## Stack

- Vite + React 19 + TypeScript
- [`swr`](https://swr.vercel.app/) — data fetching, against the public
  JSONPlaceholder API
- [`@tanstack/react-form`](https://tanstack.com/form) +
  [`@tanstack/react-devtools`](https://tanstack.com/devtools) +
  [`@tanstack/react-form-devtools`](https://www.npmjs.com/package/@tanstack/react-form-devtools)

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Before you present: install the browser devtools

These are **browser extensions**, separate from the app itself:

1. **React DevTools** — [Chrome Web Store](https://chromewebstore.google.com/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi) or [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/). After installing, open your browser's DevTools (F12) — you'll see new **⚛️ Components** and **⚛️ Profiler** tabs.
2. **SWR DevTools** — [Chrome Web Store](https://chrome.google.com/webstore/detail/swr-devtools/liidbicegefhheghhjbomajjaehnjned) or [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/swr-devtools/). Zero config needed for SWR v2 (which this app uses) — open browser DevTools and look for the **SWR** panel.
3. **TanStack Form devtools** — nothing to install in the browser. This app already mounts `<TanStackDevtools plugins={[formDevtoolsPlugin()]} />` globally (see `src/main.tsx`), which puts a floating trigger button on the page itself.

## Project structure

```
src/
  main.tsx                  # mounts <App/> + global TanStack Devtools shell
  App.tsx                   # tab shell (React / SWR / Form) + Inspector layout
  lib/
    inspector.tsx            # shared "Inspector" event log (see below)
    api.ts                   # SWR fetcher + types (JSONPlaceholder)
  hooks/
    useRenderCount.ts         # logs + counts renders of the calling component
  sections/
    ReactDevtoolsDemo.tsx     # naive vs. memoized component tree
    SwrDemo.tsx                # fetching, conditional keys, mutate, polling
    TanStackFormDemo.tsx       # validated form, async validation, form.Subscribe
  components/
    InspectorPanel.tsx         # the always-visible live event log UI
```

### About the "Inspector" panel

The panel on the right of the app is **not** one of the three real devtools —
it's a small in-app event log this project builds itself, so that even
without any browser extension open, the audience can see *when* renders,
fetches, and field changes happen. Treat it as training wheels: point at it
first to explain what should be happening, then open the real devtool to show
the same event from the library's own, more detailed point of view.
