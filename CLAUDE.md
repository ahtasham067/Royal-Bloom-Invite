# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository

pnpm workspace monorepo (Node 24, TypeScript 5.9). See `replit.md` for the full template overview — this file covers what's specific to this project and not derivable from `replit.md` or the code itself.

The shipped product is `artifacts/wedding-invitation` — a Pakistani wedding invitation animated as a looping multi-scene "video" rendered with React + Framer Motion. The other workspace packages (`api-server`, `db`, `api-spec`, `api-zod`, `api-client-react`, `mockup-sandbox`) come from the Replit template scaffold and are not currently consumed by the wedding-invitation app.

`pnpm` is mandatory — a `preinstall` script rejects npm/yarn. `pnpm-workspace.yaml` enforces a 1-day `minimumReleaseAge` for supply-chain safety; do not disable it.

## Commands

Root:
- `pnpm install`
- `pnpm run typecheck` — `tsc --build` over project references in root `tsconfig.json` (only references `lib/db`, `lib/api-client-react`, `lib/api-zod`; the artifact apps typecheck themselves)
- `pnpm run build` — typecheck, then recursively run `build` in any package that defines it

Wedding invitation (`artifacts/wedding-invitation`) — Vite throws on startup if `PORT` and `BASE_PATH` are missing:
- `PORT=5173 BASE_PATH=/ pnpm --filter @workspace/wedding-invitation run dev`
- `PORT=5173 BASE_PATH=/ pnpm --filter @workspace/wedding-invitation run build`
- `pnpm --filter @workspace/wedding-invitation run typecheck`

`mockup-sandbox` and `api-server` follow the same `PORT`/`BASE_PATH` requirement and `pnpm --filter @workspace/<name> run <script>` pattern.

## Architecture — wedding-invitation

The whole app is `<VideoTemplate />` (`src/components/video/VideoTemplate.tsx`). Three concepts drive it:

1. **Scene timeline.** `SCENE_DURATIONS` in `VideoTemplate.tsx` is an ordered map (`prelude → names → barat → walima → finale`) of millisecond durations. `useVideoPlayer` (`src/lib/video/hooks.ts`) advances `currentScene` on a `setTimeout` chain and loops back to 0 when `loop: true`. **Important:** `durations` must be a stable object — `useVideoPlayer` snapshots it via `useRef` on first render and ignores later changes. To re-time a scene, edit the `SCENE_DURATIONS` literal directly.

2. **Scene rendering.** `VideoTemplate` conditionally renders one of `Scene1`/`Scene3`/`Scene5`/`Scene6`/`Scene7` (note: `Scene2`/`Scene4` exist in `src/components/video/scenes/` but are not wired in). Wrapped in `<AnimatePresence mode="popLayout">` so each scene's `exit` animation runs before the next mounts. `PersistentElements` and a `ceiling-bg` layer sit beneath every scene.

3. **Recording hook.** `useVideoPlayer` calls `window.startRecording?.()` on mount and `window.stopRecording?.()` after the final scene. These globals are injected by external Replit recorder tooling — the app works without them. If you change end-of-video logic, watch the `hasEnded` + `loop` interaction in `hooks.ts` so recording doesn't re-fire on each loop.

Animation primitives (springs, easings, char-by-char text variants, stagger configs) are centralized in `src/lib/video/animations.ts` and re-exported from `src/lib/video/index.ts`. Prefer these over ad-hoc Framer Motion configs to keep scenes visually consistent.

Path aliases: `@/*` → `artifacts/wedding-invitation/src/*`; `@assets/*` → `../../attached_assets` (may not exist locally).

## Architecture — mockup-sandbox

Vite app for previewing standalone mockup components. The custom `mockupPreviewPlugin` (`artifacts/mockup-sandbox/mockupPreviewPlugin.ts`) globs `src/components/mockups/**/*.tsx` (excluding `_*` files/dirs), and writes `src/.generated/mockup-components.ts` — a map of dynamic `import()` loaders. `App.tsx` reads the URL `/preview/<ComponentPath>`, looks up the loader, and picks an exported component (preferring `default` → `Preview` → matching named export → last function export). The plugin watches the directory with `chokidar` and re-runs on add/unlink, plus rescans on dev-server 404s. To add a mockup, drop a `.tsx` file under `src/components/mockups/`.

## TypeScript composite-project rules

`tsconfig.base.json` sets `composite: true`, `moduleResolution: bundler`, and a `workspace` custom condition (so workspace packages resolve to source, not built `.d.ts`). See `replit.md` for the general typecheck-from-root guidance. Project-specific note: the artifact apps (`wedding-invitation`, `mockup-sandbox`, `api-server`) are **not** in the root `tsconfig.json`'s `references` list — they each have their own `tsconfig.json` and typecheck independently via their per-package `typecheck` scripts.
