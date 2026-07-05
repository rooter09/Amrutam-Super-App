# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Amrutam Super App

This repository follows the Architecture Design Document.

Always read before implementation:

- architecture_design_document.md
- implementation_roadmap.md
- architecture.md
- coding-standards.md
- rules.md

## Mandatory Rules

- Never modify architecture.
- Never use `any`.
- Repository Pattern is mandatory.
- FlashList for all large lists.
- Zustand only for client state.
- TanStack Query only for server state.
- SQLite for offline storage.
- MMKV for lightweight persistence.
- No duplicated business logic.
- Modules must remain isolated.

## Workflow

Before finishing any task:

- Run ESLint
- Run TypeScript
- Fix every issue
- Do not commit
- Do not push
- Wait for the next instruction

Implementation proceeds one sprint at a time per `PROJECT_STATUS.md`'s sprint plan. Record any decision not explicitly defined in the Architecture Design Document to `DECISIONS.md`. Update `PROJECT_STATUS.md` after every completed sprint.

# Quality Gate

Before completing any sprint:

- ✓ `npm run lint`
- ✓ `npx tsc --noEmit`
- ✓ `npm test` (if tests exist for the changed code)
- ✓ Search for duplicated code
- ✓ Search for unused imports
- ✓ Search for TODO comments
- ✓ Verify accessibility (`accessibilityRole`/`accessibilityLabel`, 44×44 touch targets, live regions on errors)
- ✓ Verify dark mode (light/dark/system theme all render correctly)
- ✓ Verify responsive behavior

Only stop when all checks pass.

# Feature Completion Checklist

Every feature is complete only when:

- UI implemented
- Business logic implemented
- Repository implemented
- Store implemented
- Types implemented
- Mock API implemented
- Loading state implemented
- Error state implemented
- Empty state implemented
- Accessibility verified
- Dark mode verified
- Offline behavior considered
- Lint passes
- TypeScript passes

Do not stop after only building the UI — a feature sprint (Phase 4+) isn't done until every item above is addressed for that feature's slice.

# Performance Budget

Starting Sprint 4, every list screen must report:

- Render time
- Average frame drops
- Memory usage
- Approximate JS thread work
- Number of re-renders
- FlashList `estimatedItemSize`
- Memoization opportunities
- Virtualization strategy

Record these in `PERFORMANCE.md` after the sprint that introduces or materially changes the list.

## Commands

```bash
npm run lint          # ESLint over src (.js/.jsx/.ts/.tsx)
npm run lint:fix       # ESLint with autofix
npm run typecheck      # tsc --noEmit (strict mode, no emit)
npm run format         # Prettier write over src/**
npm test               # Jest
npx jest path/to/file.test.ts               # single test file
npx jest -t "test name"                     # single test by name
npm run android        # run on Android
npm run ios            # run on iOS
npm start              # Metro bundler
```

Detox e2e (config in `.detoxrc.js`, specs in `e2e/`):

```bash
detox build -c android.emu.debug
detox test -c android.emu.debug
```

Husky runs `npx lint-staged` on commit (ESLint --fix + Prettier on staged files) and validates commit messages against `commitlint.config.js` (conventional commits) via commit-msg hook.

## Architecture

React Native 0.74 + TypeScript app, offline-first, organized by layer first and then by feature module. Path aliases (defined identically in `tsconfig.paths.json`, `babel.config.js`, `metro.config.js`, and `jest.config.ts` — keep all four in sync when adding a new alias):

- `@/app/*` → `src/app` — app bootstrap, root navigator, providers
- `@/core/*` → `src/core` — design system (theme, primitive components, hooks, i18n, utils); no business/domain knowledge
- `@/infra/*` → `src/infrastructure` — cross-cutting services: api, auth, database, storage, logger, queue, sync
- `@/modules/*` → `src/modules` — feature modules (`consultation`, `shop`, `health`)
- `@/shared/*` → `src/shared` — components/hooks shared _across_ modules but still domain-aware (unlike `core`)

### Module structure

Every module under `src/modules/<name>` has the same internal shape: `api/`, `hooks/`, `navigation/`, `repository/`, `screens/`, `store/`, `types/`. Modules must not import from each other — cross-module communication goes through `core`/`infra`/`shared` or app-level composition. Each currently exports only a stub `index.ts` per folder; fill these in following the existing sibling module's shape rather than inventing a new layout.

### Repository pattern (mandatory, per `rules.md`)

Screens/hooks never call Axios or SQLite directly. Data flows: `screens` → `hooks` (TanStack Query) → `repository` → (`api` for remote, `infrastructure/database` for local). See "Repository Pattern" in `architecture_design_document.md` §6 for the interface shape and DI-via-hook convention.

### State ownership

- **Zustand** (`store/` per module) — client/UI state only.
- **TanStack Query** (`hooks/` per module, client configured in `src/infrastructure/queryClient.ts`) — all server state. `networkMode: 'offlineFirst'` is set globally, so queries/mutations resolve from cache first.
- Do not duplicate one kind of state as the other.

### Offline-first data flow

- Local persistence is `@op-engineering/op-sqlite` (`src/infrastructure/database/db.ts`), versioned via `PRAGMA user_version` and sequential migrations in `database/migrations`. New schema changes must be added as a new numbered migration, never by editing an existing one.
- Reads are cache-first from SQLite; writes are queue-first through `infrastructure/queue` and `infrastructure/sync/SyncManager` (currently a stub — `SyncManager.triggerSync()` is the reconnect hook called by `NetworkStatus`, real queue draining/delta sync lands with the offline-engine phase per `implementation_roadmap.md`).
- `src/infrastructure/api/NetworkStatus.ts` listens via NetInfo and triggers sync on reconnect.
- Lightweight key/value persistence (tokens, flags) uses `react-native-mmkv`, not SQLite.

### API layer

`infrastructure/api/axiosInstance.ts` is the single configured Axios instance (auth interceptor lives in `api/interceptors`); `apiClient.ts` wraps it with a typed `get/post/put/delete` façade returning `response.data` directly. Module-level `api/index.ts` files call `apiClient`, never `axiosInstance` directly. Auth token lifecycle (`AuthService` + `TokenManager` in `infrastructure/auth`) is separate from generic API concerns.

### Errors

All thrown errors extend `AppError` (`src/infrastructure/errors.ts`), which carries a closed `ErrorCode` union (e.g. `NETWORK_UNAVAILABLE`, `SLOT_UNAVAILABLE`, `AUTH_EXPIRED`). Add new failure modes by extending that union and adding/reusing a subclass (`NetworkError`, `ApiError`, `DatabaseError`, `AuthError`, `OfflineError`) rather than throwing plain `Error`.

### Navigation

Single `AppNavigator` (`src/app/AppNavigator.tsx`) switches between `AuthStack` and the `MainTab` bottom-tab navigator based on `AuthService.isAuthenticated()`. Per-module `navigation/index.ts` stubs are meant to export that module's stack, composed into `MainTab` — screens themselves live in the module's `screens/`, not in `src/app`.

### TypeScript strictness

`tsconfig.json` has `strict`, `noUnusedLocals`, `noUnusedParameters`, and `exactOptionalPropertyTypes` all on. ESLint additionally errors on `no-explicit-any`, `no-non-null-assertion`, and missing explicit function return types (JS files under overrides are exempt from the last two). Import order is enforced and auto-fixable: builtin → external → internal (`@/infra` → `@/core` → `@/modules` → `@/shared` → `@/app`), alphabetized, with blank lines between groups.
