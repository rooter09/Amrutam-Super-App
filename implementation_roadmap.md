# Amrutam Super App — Complete Implementation Roadmap
## Engineering Manager & Tech Lead Specification Document

**Version**: 1.0.0  
**Author**: Engineering Manager / Tech Lead  
**Date**: July 2026  
**Status**: Ready for Execution  
**Source of Truth**: `architecture_design_document.md`  

> ⚠️ **CRITICAL INSTRUCTION FOR ALL IMPLEMENTORS**: This document is derived directly from the Architecture Design Document (ADD). No architectural decisions may be changed during implementation. If a conflict arises, the ADD takes precedence. Raise a flag to the Tech Lead — do NOT make autonomous design decisions.

---

## Table of Contents

- [Phase 1 — Project Initialization](#phase-1--project-initialization)
- [Phase 2 — Core Infrastructure](#phase-2--core-infrastructure)
- [Phase 3 — Shared Design System](#phase-3--shared-design-system)
- [Phase 4 — Consultation Module](#phase-4--consultation-module)
- [Phase 5 — Shop Module](#phase-5--shop-module)
- [Phase 6 — Health Records Module](#phase-6--health-records-module)
- [Phase 7 — Offline Engine](#phase-7--offline-engine)
- [Phase 8 — Bonus Features](#phase-8--bonus-features)
- [Phase 9 — Performance Optimization](#phase-9--performance-optimization)
- [Phase 10 — Testing](#phase-10--testing)
- [Phase 11 — Documentation](#phase-11--documentation)
- [Gemini Execution Guide](#gemini-execution-guide)
- [Master Implementation Checklist](#master-implementation-checklist)

---

# Phase 1 — Project Initialization

## Objective
Bootstrap a production-grade React Native CLI project with TypeScript, enforced code quality tooling, absolute path imports, and the exact folder structure defined in the Architecture Design Document.

## Estimated Complexity
Low–Medium

## Estimated Development Time
1–2 days

## Dependencies
- Node.js 20 LTS
- JDK 17 (Android)
- Xcode 15+ (iOS)
- Ruby (for CocoaPods)
- No prior phases

---

## Folders to Create

```
amrutam-super-app/
├── src/
│   ├── app/
│   ├── core/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── theme/
│   │   ├── i18n/
│   │   └── utils/
│   ├── infrastructure/
│   │   ├── api/
│   │   │   └── interceptors/
│   │   ├── database/
│   │   │   └── migrations/
│   │   ├── storage/
│   │   ├── queue/
│   │   ├── sync/
│   │   ├── auth/
│   │   ├── notifications/
│   │   └── logger/
│   ├── modules/
│   │   ├── consultation/
│   │   │   ├── api/
│   │   │   ├── repository/
│   │   │   ├── store/
│   │   │   ├── hooks/
│   │   │   ├── screens/
│   │   │   ├── navigation/
│   │   │   └── types/
│   │   ├── shop/
│   │   │   ├── api/
│   │   │   ├── repository/
│   │   │   ├── store/
│   │   │   ├── hooks/
│   │   │   ├── screens/
│   │   │   ├── navigation/
│   │   │   └── types/
│   │   └── health/
│   │       ├── api/
│   │       ├── repository/
│   │       ├── store/
│   │       ├── hooks/
│   │       ├── screens/
│   │       ├── navigation/
│   │       └── types/
│   └── shared/
│       ├── components/
│       └── hooks/
├── e2e/
└── __tests__/
    ├── infrastructure/
    ├── modules/
    └── core/
```

---

## Files to Create

| File | Purpose |
|------|---------|
| `package.json` | Dependencies and scripts |
| `tsconfig.json` | TypeScript strict config |
| `tsconfig.paths.json` | Path alias definitions |
| `babel.config.js` | Babel with module resolver |
| `metro.config.js` | Metro bundler config |
| `.eslintrc.js` | ESLint rules |
| `.prettierrc` | Prettier config |
| `.editorconfig` | Editor normalization |
| `.env.development` | Dev environment variables |
| `.env.staging` | Staging environment variables |
| `.env.production` | Production environment variables |
| `.env.example` | Template for env vars |
| `.gitignore` | Git ignore rules |
| `.husky/pre-commit` | Pre-commit hook |
| `.husky/commit-msg` | Conventional commit validator |
| `lint-staged.config.js` | Lint-staged config |
| `jest.config.ts` | Jest configuration |
| `.detoxrc.js` | Detox E2E config |
| `index.js` | RN entry point |
| `src/app/App.tsx` | Root App component (placeholder) |
| `src/app/AppProviders.tsx` | Provider composition (placeholder) |
| `src/app/AppNavigator.tsx` | Root navigator (placeholder) |
| `src/app/navigation.types.ts` | All navigation param list types |

---

## Dependencies to Install

### Production Dependencies
```json
{
  "@react-navigation/native": "^6",
  "@react-navigation/native-stack": "^6",
  "@react-navigation/bottom-tabs": "^6",
  "zustand": "^4",
  "@tanstack/react-query": "^5",
  "axios": "^1",
  "op-sqlite": "^latest",
  "react-native-mmkv": "^2",
  "@shopify/flash-list": "^1",
  "react-native-config": "^1",
  "react-native-safe-area-context": "^4",
  "react-native-screens": "^3",
  "react-native-gesture-handler": "^2",
  "@react-native-community/netinfo": "^11",
  "react-native-fast-image": "^8",
  "react-native-vector-icons": "^10",
  "uuid": "^9",
  "date-fns": "^3",
  "zod": "^3"
}
```

### Development Dependencies
```json
{
  "@types/react": "^18",
  "@types/react-native": "^0.73",
  "@typescript-eslint/eslint-plugin": "^7",
  "@typescript-eslint/parser": "^7",
  "eslint": "^8",
  "eslint-plugin-react": "^7",
  "eslint-plugin-react-hooks": "^4",
  "eslint-plugin-import": "^2",
  "prettier": "^3",
  "husky": "^9",
  "lint-staged": "^15",
  "@commitlint/cli": "^19",
  "@commitlint/config-conventional": "^19",
  "jest": "^29",
  "@testing-library/react-native": "^12",
  "detox": "^20",
  "babel-plugin-module-resolver": "^5",
  "typescript": "^5"
}
```

---

## TypeScript Configuration

```
tsconfig.json must set:
- "strict": true
- "noImplicitAny": true
- "strictNullChecks": true
- "noUnusedLocals": true
- "noUnusedParameters": true
- "exactOptionalPropertyTypes": true
- paths must reference tsconfig.paths.json

Path Aliases (tsconfig.paths.json):
- @/app    → src/app
- @/core   → src/core
- @/infra  → src/infrastructure
- @/modules → src/modules
- @/shared → src/shared
```

---

## ESLint Rules

```
Required rules:
- no-console: "error" (use Logger instead)
- no-any (via @typescript-eslint/no-explicit-any): "error"
- import/order: enforce import ordering as per ADD section 25
- react-hooks/rules-of-hooks: "error"
- react-hooks/exhaustive-deps: "warn"
- @typescript-eslint/explicit-function-return-type: "error"
- @typescript-eslint/no-non-null-assertion: "error"
```

---

## Environment Variables

```bash
# All three .env files must define these keys:
API_BASE_URL=
SENTRY_DSN=
ENABLE_FLIPPER=
LOG_LEVEL=
APP_NAME=AmrutamSuperApp
APP_VERSION=1.0.0
```

---

## Tests
- No feature tests in Phase 1
- Verify ESLint passes on empty project
- Verify TypeScript compiles with zero errors
- Verify Prettier formatting passes
- Verify Husky pre-commit hook fires correctly

---

## Acceptance Criteria
- [ ] `npx react-native run-android` boots successfully on emulator
- [ ] `npx react-native run-ios` boots successfully on simulator
- [ ] `npx tsc --noEmit` returns zero errors
- [ ] `npx eslint src/` returns zero errors
- [ ] `npx prettier --check src/` returns zero errors
- [ ] Husky pre-commit hook runs lint-staged
- [ ] All folder structure matches ADD Section 3 exactly
- [ ] All path aliases resolve correctly in IDE

---

## Possible Edge Cases
- Windows path separator issues in metro.config.js — use `path.resolve` everywhere
- `react-native-config` requires native rebuild after `.env` changes
- Husky may require `chmod +x` on Linux/Mac CI environments

---

## Expected Deliverables
1. Runnable React Native project skeleton
2. Zero TypeScript errors
3. Zero ESLint errors
4. Pre-commit hook functional
5. All 30+ folders created per ADD structure

---

## Verification Checklist
- [ ] Folder structure matches ADD Section 3 exactly
- [ ] `src/app/navigation.types.ts` contains all 5 param list types from ADD Section 5.2
- [ ] All `.env` files have the same keys (only values differ)
- [ ] `tsconfig.json` has strict mode enabled
- [ ] All path aliases configured and working

---

# Phase 2 — Core Infrastructure

## Objective
Implement all foundational technical infrastructure: database initialization with migrations, MMKV storage wrapper, Axios instance with all interceptors, TanStack Query singleton, Zustand devtools configuration, Logger, NetworkStatus service, error class hierarchy, and all root providers.

## Estimated Complexity
High

## Estimated Development Time
3–4 days

## Dependencies
- Phase 1 complete and verified

---

## Files to Create

### Infrastructure — API
| File | Content |
|------|---------|
| `src/infrastructure/api/axiosInstance.ts` | Axios singleton with baseURL from Config |
| `src/infrastructure/api/apiClient.ts` | Typed wrapper exposing get/post/put/delete |
| `src/infrastructure/api/interceptors/authInterceptor.ts` | Attaches Bearer token; handles 401 refresh |
| `src/infrastructure/api/interceptors/retryInterceptor.ts` | Exponential backoff per retry table in ADD §18.2 |
| `src/infrastructure/api/interceptors/loggingInterceptor.ts` | Logs request/response via Logger |
| `src/infrastructure/api/NetworkStatus.ts` | NetInfo singleton; triggers SyncManager on reconnect |

### Infrastructure — Database
| File | Content |
|------|---------|
| `src/infrastructure/database/db.ts` | op-sqlite initialization, WAL mode, migration runner |
| `src/infrastructure/database/schema.ts` | Table name constants as TS enums |
| `src/infrastructure/database/migrations/001_initial.sql` | doctors + appointments tables |
| `src/infrastructure/database/migrations/002_shop.sql` | products + categories + orders tables |
| `src/infrastructure/database/migrations/003_health.sql` | health_records + vitals + sync_queue tables |

### Infrastructure — Storage
| File | Content |
|------|---------|
| `src/infrastructure/storage/mmkvStorage.ts` | MMKV instance; typed get/set/delete wrappers; Zustand persist adapter |

### Infrastructure — Auth
| File | Content |
|------|---------|
| `src/infrastructure/auth/TokenManager.ts` | getAccessToken, getRefreshToken, setTokens, clearTokens (MMKV-backed) |
| `src/infrastructure/auth/AuthService.ts` | login, logout, refreshSession — calls TokenManager |

### Infrastructure — Logger
| File | Content |
|------|---------|
| `src/infrastructure/logger/Logger.ts` | debug/info/warn/error with tag; DEV-only console; prod Sentry |
| `src/infrastructure/logger/Sentry.ts` | Sentry init + captureException + captureMessage adapter |

### Infrastructure — Query Client
| File | Content |
|------|---------|
| `src/infrastructure/queryClient.ts` | QueryClient singleton per ADD §7.3 config |

### Infrastructure — Errors
| File | Content |
|------|---------|
| `src/infrastructure/errors.ts` | AppError + all subclasses + ErrorCode union type per ADD §16.1 |

### App Bootstrap
| File | Content |
|------|---------|
| `src/app/App.tsx` | Entry; wraps AppProviders then AppNavigator |
| `src/app/AppProviders.tsx` | GestureHandlerRootView → QueryClientProvider → ThemeProvider → NavigationContainer |
| `src/app/AppNavigator.tsx` | Root Stack with Auth/Main branches (screens are placeholders) |

---

## Database Tables (Phase 2 — Sync Queue only)

```sql
-- 003_health.sql also includes:
CREATE TABLE IF NOT EXISTS sync_queue (
  id              TEXT PRIMARY KEY,
  operation_type  TEXT NOT NULL,
  payload         TEXT NOT NULL,
  retry_count     INTEGER DEFAULT 0,
  max_retries     INTEGER DEFAULT 5,
  status          TEXT DEFAULT 'pending',
  created_at      TEXT NOT NULL,
  last_attempted_at TEXT
);
```

All other tables (doctors, products, health_records) are created in migrations but populated in their respective module phases.

---

## MMKV Keys to Define

```typescript
// src/infrastructure/storage/mmkvStorage.ts — define as constants

export const MMKV_KEYS = {
  ACCESS_TOKEN:         'auth:accessToken',
  REFRESH_TOKEN:        'auth:refreshToken',
  USER_ID:              'auth:userId',
  THEME_MODE:           'app:themeMode',
  BIOMETRIC_ENABLED:    'auth:biometricEnabled',
  QUEUE_DEPTH:          'queue:depth',
  DOCTORS_LAST_SYNCED:  'doctors:lastSyncedAt',
  PRODUCTS_LAST_SYNCED: 'products:lastSyncedAt',
  RECORDS_LAST_SYNCED:  'records:lastSyncedAt',
  ONBOARDING_DONE:      'app:onboardingDone',
} as const;
```

---

## Types to Define

```typescript
// src/infrastructure/api/apiClient.ts
interface ApiResponse<T>        // Generic wrapper
interface PagedApiResponse<T>   // Paged generic wrapper
interface ApiError              // Error body from server

// src/infrastructure/errors.ts
type ErrorCode                  // Full union of all error codes
class AppError
class NetworkError
class OfflineError
class ApiError
class DatabaseError
class AuthError
```

---

## Services

| Service | Key Methods |
|---------|------------|
| `TokenManager` | `getAccessToken()`, `setTokens(access, refresh)`, `clearTokens()`, `refreshToken()` |
| `AuthService` | `login(email, password)`, `logout()`, `isAuthenticated()` |
| `NetworkStatus` | `initialize()`, `isConnected` (getter) |

---

## Tests

```
__tests__/infrastructure/api/
  axiosInstance.test.ts        — base URL, timeout, headers set correctly
  authInterceptor.test.ts      — 401 triggers refresh; logout on refresh fail
  retryInterceptor.test.ts     — 5xx retries 3 times; 4xx no retry

__tests__/infrastructure/database/
  db.test.ts                   — migration runner increments user_version
  migrations.test.ts           — all tables created after migrations run

__tests__/infrastructure/storage/
  mmkvStorage.test.ts          — get/set/delete round-trip; typed accessors

__tests__/infrastructure/
  errors.test.ts               — error subclass instanceof checks; code field correct
  TokenManager.test.ts         — set/get/clear token round-trip
```

---

## Acceptance Criteria
- [ ] SQLite opens with WAL mode (`PRAGMA journal_mode=WAL`)
- [ ] All 3 migrations run in order; `PRAGMA user_version` = 3 after fresh install
- [ ] Axios attaches `Authorization: Bearer <token>` when token exists
- [ ] 401 response triggers token refresh exactly once per request
- [ ] NetInfo subscription fires `SyncManager.triggerSync()` stubs on connect
- [ ] Logger.debug produces console output in DEV only
- [ ] Logger.error calls Sentry.captureException
- [ ] `QueryClient` has `networkMode: 'offlineFirst'` and `staleTime: 5*60*1000`
- [ ] All MMKV_KEYS constants exported and typed

---

## Possible Edge Cases
- Migration runner must be idempotent — re-running on same version must be a no-op
- Token refresh race condition — if two 401s fire simultaneously, only one refresh must be in-flight (use a refresh lock flag)
- `op-sqlite` initialization is async; all database callers must await `getDb()`
- MMKV is synchronous — do not wrap in `async` functions

---

## Performance Considerations
- DB connection must be a singleton (create once, share reference)
- Prepared statements are used by op-sqlite by default; do not concatenate SQL strings
- WAL mode allows concurrent reads during writes

---

## Expected Deliverables
1. Working SQLite with 3 migrations
2. Axios instance with 3 interceptors
3. MMKV wrapper with typed keys
4. TanStack Query client configured
5. Logger with Sentry integration
6. Error class hierarchy
7. Infrastructure unit tests passing

---

## Verification Checklist
- [ ] `db.ts` exports a `getDb()` function returning a singleton DB instance
- [ ] `migrations/` has exactly 3 `.sql` files matching ADD §10
- [ ] `TokenManager` uses MMKV_KEYS constants (no raw strings)
- [ ] Retry interceptor respects `Retry-After` header for 429
- [ ] `AppProviders.tsx` composes providers in the order: GestureHandler → QueryClient → Theme → Navigation

---

# Phase 3 — Shared Design System

## Objective
Build the complete `core/components/` design system and `core/theme/` token system. Every component must use theme tokens exclusively — no hardcoded colors, spacing, or font sizes. All components must have `testID` props and accessibility attributes.

## Estimated Complexity
Medium–High

## Estimated Development Time
3–4 days

## Dependencies
- Phase 2 complete (theme tokens needed)

---

## Files to Create

### Theme
| File | Content |
|------|---------|
| `src/core/theme/colors.ts` | `palette` object + semantic mappings |
| `src/core/theme/typography.ts` | Font families, sizes, weights, line heights for each scale variant |
| `src/core/theme/spacing.ts` | Spacing scale: xs(4), sm(8), md(16), lg(24), xl(32), xxl(48) |
| `src/core/theme/shadows.ts` | Elevation 1–5 shadow configs for Android + iOS |
| `src/core/theme/theme.ts` | `lightTheme` + `darkTheme` objects; `Theme` type |
| `src/core/theme/ThemeProvider.tsx` | Context + hook; reads system preference via `Appearance`; persists to MMKV |
| `src/core/theme/useTheme.ts` | `useTheme()` → returns current theme object |
| `src/core/theme/useThemeStyles.ts` | `useThemeStyles(makeStyles)` → memoized StyleSheet |

### i18n
| File | Content |
|------|---------|
| `src/core/i18n/en.json` | All English strings for every screen (no hardcoded strings in components) |
| `src/core/i18n/i18n.ts` | i18n initialization; `t(key)` export |

### Utilities
| File | Content |
|------|---------|
| `src/core/utils/formatters.ts` | `formatCurrency`, `formatDate`, `formatRelativeTime`, `formatRating`, `formatDuration` |
| `src/core/utils/validators.ts` | `isValidEmail`, `isValidPhone`, `isValidDate` |
| `src/core/utils/constants.ts` | `MAX_RETRY_COUNT`, `PAGE_SIZE`, `DEBOUNCE_DELAY_MS`, `SYNC_INTERVAL_MS` |
| `src/core/utils/uuid.ts` | `generateId()` wrapper around uuid v4 |

### Core Hooks
| File | Content |
|------|---------|
| `src/core/hooks/useNetworkStatus.ts` | Consumes NetworkStatus singleton; returns typed status object |
| `src/core/hooks/useDebounce.ts` | Generic debounce hook; returns debounced value after delay |
| `src/core/hooks/usePagination.ts` | Manages cursor/page state for infinite lists |
| `src/core/hooks/useAppState.ts` | Fires `onForeground`/`onBackground` callbacks |
| `src/core/hooks/useKeyboard.ts` | Returns `keyboardHeight`; subscribes to keyboard events |
| `src/core/hooks/index.ts` | Re-exports all hooks |

---

## Components to Build

### Button
```
Props: variant ('primary'|'secondary'|'outline'|'ghost'|'danger')
       size ('sm'|'md'|'lg')
       loading (boolean)
       disabled (boolean)
       leftIcon (ReactNode)
       rightIcon (ReactNode)
       onPress (function)
       testID (string)
       accessibilityLabel (string)

Behavior:
- Shows ActivityIndicator when loading=true and disables press
- Applies opacity when disabled
- Hit slop minimum 44×44 points (accessibility)
- Haptic feedback on press (use Haptics or Vibration)
```

### Text
```
Props: variant ('h1'|'h2'|'h3'|'h4'|'h5'|'h6'|'body'|'bodySmall'|'caption'|'overline')
       color (keyof Theme['colors'] | string)
       weight ('regular'|'medium'|'semiBold'|'bold')
       numberOfLines (number)
       testID (string)

Behavior:
- Maps variant to typography scale from theme
- Never accepts raw color hex — must use theme token or explicit override
```

### Input
```
Props: label (string)
       value (string)
       onChangeText (function)
       error (string | undefined)
       hint (string | undefined)
       leftIcon (ReactNode)
       rightIcon (ReactNode)
       secureTextEntry (boolean)
       editable (boolean)
       multiline (boolean)
       testID (string)
       accessibilityLabel (string)

Behavior:
- Animated label float on focus
- Red border + error message when error prop present
- Character count when maxLength set
```

### Card
```
Props: elevation (1|2|3|4|5)
       onPress (function | undefined)
       style (StyleProp)
       testID (string)

Sub-components: Card.Header, Card.Body, Card.Footer
Behavior:
- Shadow from theme shadows based on elevation
- Pressable if onPress provided; View otherwise
- Border radius from theme.radii.md
```

### Avatar
```
Props: uri (string | null)
       size ('xs'|'sm'|'md'|'lg'|'xl')
       fallbackText (string)  — shows initials if no image
       testID (string)
       accessibilityLabel (string)

Behavior:
- FastImage for performance
- Circular crop
- Fallback shows first two initials with colored background (derived from name hash)
```

### Badge
```
Props: label (string)
       status ('success'|'warning'|'error'|'info'|'neutral')
       size ('sm'|'md')
       dot (boolean)  — dot-only mode, no text

Behavior:
- Color from theme semantic colors
- Pill shape
```

### Skeleton
```
Props: width (number | string)
       height (number)
       variant ('rect'|'circle'|'text')
       lines (number)  — for text variant

Behavior:
- Animated shimmer effect (Animated.loop with interpolated opacity)
- Use for loading states in all list items
```

### EmptyState
```
Props: icon (ReactNode)
       title (string)
       subtitle (string | undefined)
       action ({ label: string; onPress: () => void } | undefined)
       testID (string)

Behavior:
- Centered layout
- Optional CTA button at bottom
- Accessible via accessibilityRole="text"
```

### ErrorBoundary
```
Props: fallback (ReactNode | ((error: Error) => ReactNode))
       onError ((error: Error, info: ErrorInfo) => void) | undefined
       children (ReactNode)

Behavior:
- Class component (React Error Boundary must be class-based)
- Calls Logger.error and onError callback
- Renders fallback UI instead of white screen
- Reset mechanism via key prop
```

### Modal
```
Props: visible (boolean)
       onClose (function)
       title (string | undefined)
       children (ReactNode)
       size ('sm'|'md'|'lg'|'fullScreen')
       testID (string)

Behavior:
- Animated slide-up from bottom (spring animation)
- Backdrop with 50% opacity; tap to close
- Safe area aware
- Keyboard avoiding
```

### Toast / SnackBar System
```
Global toast manager:
- toast.success(message)
- toast.error(message)
- toast.info(message)
- toast.warn(message)

Behavior:
- Queue-based: multiple toasts do not stack
- Auto-dismiss after 3 s (error: 5 s)
- Slide-in from top; slide-out on dismiss
- Accessible: accessibilityLiveRegion="polite"
```

### LoadingOverlay
```
Props: visible (boolean)
       message (string | undefined)

Behavior:
- Full-screen overlay with ActivityIndicator
- Prevents touch-through when visible
```

### Divider
```
Props: orientation ('horizontal'|'vertical')
       color (string | undefined)
       thickness (number)
```

### OfflineBanner ← (shared/components)
```
Behavior:
- Reads useNetworkStatus hook
- Auto-shows/hides with animated height transition
- Fixed at top of screen below status bar
- Accessible: accessibilityRole="alert"
```

---

## Accessibility Considerations
- All interactive components must have `accessibilityRole`
- Minimum touch target: 44×44 points
- All icons must have `accessibilityLabel` if standalone
- Error messages must be announced via `accessibilityLiveRegion="assertive"`
- Focus order must follow visual order (no tabIndex reordering)

---

## Tests

```
__tests__/core/components/
  Button.test.tsx         — renders variants; shows spinner on loading; disabled fires no onPress
  Text.test.tsx           — renders correct variant styles; applies color token
  Input.test.tsx          — shows error; clears on new input; label accessible
  Card.test.tsx           — renders sub-components; onPress fires; elevation shadow applied
  Avatar.test.tsx         — shows initials when no uri; FastImage when uri present
  Badge.test.tsx          — correct color per status; dot mode renders no text
  Skeleton.test.tsx       — renders; animation starts on mount
  EmptyState.test.tsx     — renders action button when prop provided
  ErrorBoundary.test.tsx  — catches thrown error; renders fallback; calls onError
  Modal.test.tsx          — visible=true renders; backdrop tap fires onClose
  Toast.test.tsx          — success/error/info/warn render correct colors; auto-dismiss

__tests__/core/hooks/
  useDebounce.test.ts     — value not updated until delay elapsed; updates after delay
  useNetworkStatus.test.ts — returns connected=true when NetInfo says connected
  usePagination.test.ts   — nextPage increments cursor; reset clears state

__tests__/core/utils/
  formatters.test.ts      — all formatters with valid + edge case inputs
  validators.test.ts      — valid/invalid email, phone, date
```

---

## Acceptance Criteria
- [ ] Every component passes its unit test suite
- [ ] No hardcoded hex color in any component file
- [ ] No hardcoded spacing number in any component file (all from theme)
- [ ] Every interactive component has `testID` and `accessibilityLabel` props
- [ ] Dark mode renders correctly for all components
- [ ] Toast system queues multiple toasts and dismisses in order
- [ ] ErrorBoundary prevents crash from propagating to parent navigator

---

## Verification Checklist
- [ ] `useThemeStyles` returns memoized StyleSheet (does not recreate on every render)
- [ ] `OfflineBanner` animates height from 0 to full with `Animated.timing`
- [ ] All MMKV_KEYS used by ThemeProvider are from the defined constants
- [ ] `formatters.ts` has no `console.log` calls
- [ ] `en.json` has no duplicate keys

---

# Phase 4 — Consultation Module

## Objective
Implement the complete Consultation bounded context: doctor listing with FlashList, doctor detail, specialty/filter/search, slot selection, booking flow (online + offline-queued), appointment history, and cancellation.

## Estimated Complexity
High

## Estimated Development Time
5–6 days

## Dependencies
- Phase 2 (infrastructure: DB, Axios, Queue)
- Phase 3 (design system components)

---

## Files to Create

### Types
```
src/modules/consultation/types/consultation.types.ts
  Interfaces: Doctor, Appointment, DoctorSlot, Review
  Types:      AppointmentStatus, DoctorFilters, BookAppointmentPayload
  Pagination: Uses shared Pagination and PagedResult from core
```

### Database Tables (already in migration 001)
```sql
-- Verify 001_initial.sql contains:
doctors (id, name, specialty, qualification, experience_years, rating,
         review_count, consultation_fee, avatar_url, is_available,
         languages, updated_at, synced_at)

appointments (id, doctor_id, user_id, slot_time, status, is_optimistic,
              notes, updated_at)

reviews (id, doctor_id, user_id, rating, comment, created_at)

doctor_slots (id, doctor_id, slot_time, is_booked, updated_at)
```
All indexes on specialty, rating, user_id, status must be present.

### SQLite Migrations
```
001_initial.sql must be updated to include doctor_slots and reviews tables
(add to existing migration file — do NOT create a new migration number)
```

### MMKV Keys
```
MMKV_KEYS.DOCTORS_LAST_SYNCED  — already defined in Phase 2
```

### API
```
src/modules/consultation/api/consultationApi.ts
  getDoctors(params)          → GET /v1/doctors
  getDoctorById(id)           → GET /v1/doctors/:id
  getDoctorSlots(id, date)    → GET /v1/doctors/:id/slots?date=
  bookAppointment(payload)    → POST /v1/appointments
  cancelAppointment(id)       → DELETE /v1/appointments/:id
  getAppointments(userId)     → GET /v1/users/:userId/appointments
  getReviews(doctorId)        → GET /v1/doctors/:doctorId/reviews
```

### Repository
```
src/modules/consultation/repository/IConsultationRepository.ts
  Interface with all method signatures (per ADD §6.2)

src/modules/consultation/repository/ConsultationLocalDataSource.ts
  All SQLite queries for consultation data
  getDoctors(filters, pagination) → uses FTS5 for search, indexes for filters
  getDoctorById(id)
  upsertDoctors(doctors[])        → bulk upsert in transaction
  getDoctorSlots(doctorId, date)
  getAppointments(userId)
  createOptimisticAppointment(payload)
  updateAppointmentSyncStatus(id, serverId)
  cancelAppointmentLocally(id)

src/modules/consultation/repository/ConsultationRemoteDataSource.ts
  All consultationApi calls wrapped with error handling

src/modules/consultation/repository/ConsultationRepository.ts
  Implements IConsultationRepository
  Cache-first reads, queue-first writes per ADD §9
```

### Zustand Store
```
src/modules/consultation/store/consultationStore.ts
  State:   activeFilters, selectedSpecialty, searchQuery
  Actions: setFilters, setSpecialty, setSearch, resetFilters
  Note:    No server data in this store
```

### TanStack Queries and Mutations
```
useDoctors query:
  queryKey: ['doctors', filters]
  queryFn:  ConsultationRepository.getDoctors
  networkMode: 'offlineFirst'
  infinite: true (cursor-based)

useDoctorDetail query:
  queryKey: ['doctor', doctorId]
  queryFn:  ConsultationRepository.getDoctorById

useDoctorSlots query:
  queryKey: ['slots', doctorId, date]
  queryFn:  ConsultationRepository.getDoctorSlots
  staleTime: 60_000   (slots change frequently)

useAppointments query:
  queryKey: ['appointments', userId]
  queryFn:  ConsultationRepository.getAppointments

useBookAppointment mutation:
  mutationFn: ConsultationRepository.bookAppointment
  onSuccess: invalidate ['appointments', userId]
  onError: show toast with error message

useCancelAppointment mutation:
  mutationFn: ConsultationRepository.cancelAppointment
  onSuccess: invalidate ['appointments', userId]
```

### Hooks
```
src/modules/consultation/hooks/useDoctors.ts
  Wraps useInfiniteQuery for doctor list
  Flattens pages for FlashList data prop

src/modules/consultation/hooks/useDoctorDetail.ts
  Wraps useQuery for single doctor

src/modules/consultation/hooks/useAppointments.ts
  Wraps useQuery for appointment list
  Filters by status (upcoming / past)

src/modules/consultation/hooks/useConsultationFilters.ts
  Reads/writes consultationStore
  Returns activeFilters, setFilter, resetFilters

src/modules/consultation/hooks/useBookAppointment.ts
  Wraps useBookAppointment mutation
  Handles optimistic update flow
  Detects offline → queues → shows OfflineQueuedToast
```

### Screens
```
src/modules/consultation/screens/DoctorListScreen/
  DoctorListScreen.tsx
    - FlashList of DoctorCard components
    - FilterBar at top
    - SearchInput with 300ms debounce
    - Empty state when no results
    - Loading skeletons (3 cards) while fetching
    - testID: 'doctor-list'

  DoctorListScreen.styles.ts

  components/
    DoctorCard.tsx
      - React.memo wrapped
      - Shows avatar, name, specialty, rating, fee, availability badge
      - testID: `doctor-card-${doctor.id}`
      - accessibilityRole: "button"
      - accessibilityLabel: `Book consultation with Dr. ${name}`

    FilterBar.tsx
      - Horizontal ScrollView of specialty chips
      - Fee range slider
      - Rating filter chips
      - Availability toggle
      - "Reset" button clears all filters

    SearchInput.tsx
      - Debounced text input
      - Clear button when text present
      - testID: 'search-input-doctors'

src/modules/consultation/screens/DoctorDetailScreen/
  DoctorDetailScreen.tsx
    - Doctor profile header (avatar, name, specialty, rating, fee)
    - Tab bar: About | Slots | Reviews
    - Book button fixed at bottom
    - testID: 'doctor-detail'

  components/
    DoctorProfile.tsx
    SlotPicker.tsx       — date selector + available time slots grid
    ReviewList.tsx       — FlashList of review cards

src/modules/consultation/screens/BookAppointmentScreen/
  BookAppointmentScreen.tsx
    - Summary: doctor name, slot time, fee
    - Notes input (optional)
    - Confirm button
    - OfflineBanner visible when offline
    - On confirm: optimistic update + queue if offline
    - testID: 'book-appointment-screen'

src/modules/consultation/screens/AppointmentHistoryScreen/
  AppointmentHistoryScreen.tsx
    - Two tabs: Upcoming | Past
    - FlashList of AppointmentCard per tab
    - Cancel option on upcoming appointments
    - Optimistic appointments show "Pending Sync" badge
    - testID: 'appointment-history'

  components/
    AppointmentCard.tsx
      - testID: `appointment-card-${id}`
      - Shows pending sync badge when isOptimistic=true
```

### Navigation
```
src/modules/consultation/navigation/ConsultationNavigator.tsx
  Stack navigator with screens:
    DoctorList   → DoctorListScreen
    DoctorDetail → DoctorDetailScreen   (params: doctorId)
    BookAppointment → BookAppointmentScreen (params: doctorId, slotId)
    AppointmentHistory → AppointmentHistoryScreen
```

### Offline Queue Updates
```
Queue operation: BOOK_APPOINTMENT
  Payload: { doctorId, slotId, userId, notes, slotTime }
  On drain: calls consultationApi.bookAppointment
  On success: update SQLite appointment (set isOptimistic=0, update id)
  On failure (max retries): mark as failed; notify user

Queue operation: CANCEL_APPOINTMENT
  Payload: { appointmentId }
  On drain: calls consultationApi.cancelAppointment(id)
```

### Conflict Detection
```
On slot booking:
  Check if slot is already booked in local DB before optimistic write
  If slot shows booked locally → reject immediately with USER_CONFLICT error

On sync (queue drain):
  If API returns 409 CONFLICT → slot taken by another user
  Update local appointment status to 'cancelled'
  Notify user via Toast
  Remove from queue

Expired Slot Detection:
  Before displaying slot in SlotPicker: filter slots where slotTime > now()
  On queue drain: if slotTime < now() → mark as 'expired', notify user
```

---

## Tests

```
__tests__/modules/consultation/repository/
  ConsultationRepository.test.ts
    - getDoctors returns from SQLite when data exists
    - getDoctors fetches remote on cache miss
    - bookAppointment creates optimistic record when offline
    - bookAppointment queues operation when offline
    - cancelAppointment updates status locally

__tests__/modules/consultation/store/
  consultationStore.test.ts
    - setFilters merges with existing filters
    - setSpecialty updates selectedSpecialty
    - resetFilters clears all filters

__tests__/modules/consultation/hooks/
  useDoctors.test.ts          — returns flat list from infinite pages
  useBookAppointment.test.ts  — offline queues; online calls API

__tests__/modules/consultation/screens/
  DoctorListScreen.test.tsx   — renders list; filter changes; empty state
  BookAppointmentScreen.test.tsx — confirms booking; shows offline banner
```

---

## Acceptance Criteria
- [ ] DoctorListScreen renders 5000 doctors with FlashList at 60 fps (test with mock data)
- [ ] Search debounces at 300ms; queries SQLite FTS5
- [ ] Booking succeeds online and POSTs to API
- [ ] Booking while offline: creates optimistic record + shows "Pending sync" badge
- [ ] Queue drains on reconnect and updates appointment
- [ ] Expired slot cannot be booked (filtered from UI and rejected in repository)
- [ ] Slot conflict (409) shows user-friendly error message
- [ ] Filter combinations (specialty + rating + fee + availability) work correctly
- [ ] Cancel appointment updates status immediately in UI (optimistic)

---

## Edge Cases
- Doctor switches from available → unavailable between page load and booking tap
- App killed between optimistic write and sync → restart must process queue
- Two appointments for same slot booked offline on same device → only first enqueued should succeed
- Network returns partial data during delta sync → only upsert successful records

---

## Performance Considerations
- `DoctorCard` is `React.memo`'d — no unnecessary re-renders
- FlashList `estimatedItemSize` must match actual card height
- Doctor list uses cursor pagination (not offset)
- SQLite FTS5 index must be populated during delta sync

---

# Phase 5 — Shop Module

## Objective
Implement the complete Shop bounded context: product listing with infinite scroll and FlashList, product detail, search with FTS5, multi-dimension filters and sorting, wishlist, cart with MMKV persistence, checkout summary, and offline cart.

## Estimated Complexity
High

## Estimated Development Time
5–6 days

## Dependencies
- Phase 2, Phase 3
- Phase 4 (navigation pattern established)

---

## Files to Create

### Types
```
src/modules/shop/types/shop.types.ts
  Interfaces: Product, Category, CartItem, Order, WishlistItem
  Types:      OrderStatus, ProductFilters, SortOption
              SortOption = 'price_asc' | 'price_desc' | 'rating_desc' | 'newest'
```

### Database Tables (migration 002 must include)
```sql
products (id, name, description, category_id, price, discounted_price,
          stock_quantity, images, tags, ingredients, rating, is_active, updated_at)

categories (id, name, slug)

orders (id, user_id, status, items, total_amount, address, is_optimistic,
        created_at, updated_at)

wishlist (id, user_id, product_id, created_at)

-- FTS5 virtual table for product search:
products_fts (id UNINDEXED, name, tags) — with triggers as per ADD §21.3
```

### MMKV Keys (add to existing constants)
```
MMKV_KEYS.WISHLIST_IDS      — Set of product IDs (JSON array) for fast O(1) check
MMKV_KEYS.PRODUCTS_LAST_SYNCED — already defined
```

### API
```
src/modules/shop/api/shopApi.ts
  getProducts(params)        → GET /v1/products
  getProductById(id)         → GET /v1/products/:id
  getCategories()            → GET /v1/categories
  createOrder(payload)       → POST /v1/orders
  getOrders(userId)          → GET /v1/users/:userId/orders
  addWishlist(productId)     → POST /v1/wishlist
  removeWishlist(productId)  → DELETE /v1/wishlist/:productId
```

### Repository
```
src/modules/shop/repository/IShopRepository.ts

src/modules/shop/repository/ShopLocalDataSource.ts
  getProducts(filters, sort, pagination)  — FTS5 for search; indexes for filter
  getProductById(id)
  upsertProducts(products[])              — bulk upsert in transaction
  getCategories()
  getOrders(userId)
  createOptimisticOrder(payload)
  getWishlistIds()                        — from MMKV for performance
  addWishlistLocally(productId)
  removeWishlistLocally(productId)

src/modules/shop/repository/ShopRemoteDataSource.ts

src/modules/shop/repository/ShopRepository.ts
  Implements IShopRepository
  Same cache-first read / queue-first write pattern
```

### Zustand Stores
```
src/modules/shop/store/shopStore.ts
  State:   activeFilters, activeSortOption, searchQuery, selectedCategory
  Actions: setFilters, setSort, setCategory, setSearch, resetFilters

src/modules/shop/store/cartStore.ts
  State:   items (CartItem[])
  Actions: addItem, removeItem, updateQuantity, clearCart
  Getters: totalAmount, totalItems, isInCart(productId)
  Persistence: MMKV via Zustand persist adapter (per ADD §7.2)
  Note:    Cart is client state only — never stored in SQLite
           Cart is synced to server only on checkout (CREATE_ORDER)

src/modules/shop/store/wishlistStore.ts
  State:   wishlistIds (Set<string>)
  Actions: toggleWishlist(productId), isWishlisted(productId)
  Persistence: MMKV
  Note:    MMKV for instant O(1) lookup without SQLite query
```

### TanStack Queries and Mutations
```
useProducts query:
  queryKey: ['products', filters, sort]
  infinite: true (cursor pagination, 50 per page)
  networkMode: 'offlineFirst'

useProductDetail query:
  queryKey: ['product', productId]

useCategories query:
  queryKey: ['categories']
  staleTime: 60 * 60 * 1000   (categories rarely change)

useOrders query:
  queryKey: ['orders', userId]

useCreateOrder mutation:
  onSuccess: clearCart(), invalidate ['orders', userId]
  onError: show toast; cart persists

useToggleWishlist mutation:
  Optimistic update: toggle immediately in wishlistStore
  Rollback on error
```

### Hooks
```
src/modules/shop/hooks/useProducts.ts
src/modules/shop/hooks/useProductDetail.ts
src/modules/shop/hooks/useCart.ts        — wraps cartStore; computes totals
src/modules/shop/hooks/useWishlist.ts    — wraps wishlistStore + mutation
src/modules/shop/hooks/useOrders.ts
src/modules/shop/hooks/useShopFilters.ts — reads/writes shopStore
```

### Screens

```
src/modules/shop/screens/ProductListScreen/
  ProductListScreen.tsx
    - FlashList with 2-column grid layout
    - SearchInput (debounced 300ms)
    - FilterBar (category chips + sort dropdown + price range)
    - Cart icon in header with badge showing item count
    - testID: 'product-list'
    - estimatedItemSize: 220 (matches card height)

  components/
    ProductCard.tsx
      - React.memo
      - Shows image (FastImage), name, price, discounted price, rating, wishlist heart
      - Out-of-stock overlay when stockQuantity = 0
      - testID: `product-card-${product.id}`

    ProductFilterBar.tsx
      - Category horizontal scroll chips
      - Sort bottom sheet (price asc/desc, rating, newest)
      - Price range slider

    ProductSearchInput.tsx

src/modules/shop/screens/ProductDetailScreen/
  ProductDetailScreen.tsx
    - Image carousel (react-native-snap-carousel or manual PanGestureHandler)
    - Name, description, price, rating, stock badge
    - Ingredients section (expandable)
    - Tags row
    - Add to Cart button (fixed bottom)
    - Wishlist heart button in header
    - testID: 'product-detail'

  components/
    ImageCarousel.tsx
    IngredientsList.tsx   — expandable accordion
    RelatedProducts.tsx   — horizontal FlashList

src/modules/shop/screens/CartScreen/
  CartScreen.tsx
    - FlashList of CartItemRow
    - Swipe-to-delete per item
    - Quantity stepper per item
    - Price summary (subtotal, discount, total)
    - Proceed to Checkout button
    - Empty cart state
    - testID: 'cart-screen'

  components/
    CartItemRow.tsx
      - React.memo; swipeable (react-native-swipeable)
      - Quantity stepper

    PriceSummary.tsx

src/modules/shop/screens/CheckoutScreen/
  CheckoutScreen.tsx
    - Order summary (read-only cart)
    - Delivery address input
    - Place Order button
    - Offline warning: "Order will be placed when you're back online"
    - testID: 'checkout-screen'

src/modules/shop/screens/OrderHistoryScreen/
  OrderHistoryScreen.tsx
    - FlashList of OrderCard
    - Optimistic orders show "Pending" badge
    - testID: 'order-history'
```

### Navigation
```
src/modules/shop/navigation/ShopNavigator.tsx
  ProductList     → ProductListScreen
  ProductDetail   → ProductDetailScreen (params: productId)
  Cart            → CartScreen
  Checkout        → CheckoutScreen
  OrderHistory    → OrderHistoryScreen
```

### Offline Queue Operations
```
CREATE_ORDER:
  Payload: { userId, items: CartItem[], totalAmount, address }
  On enqueue: create optimistic order in SQLite
  On drain: POST /v1/orders
  On success: update order id from server; isOptimistic=0
  On failure: mark failed; notify user; keep cart intact

TOGGLE_WISHLIST_ADD / TOGGLE_WISHLIST_REMOVE:
  No SQLite record — just queue API call
  Rollback wishlistStore on permanent failure
```

---

## Tests

```
__tests__/modules/shop/repository/
  ShopRepository.test.ts
    - getProducts uses FTS5 for search term
    - getProducts applies price filter via SQL WHERE
    - createOptimisticOrder inserts with isOptimistic=1

__tests__/modules/shop/store/
  cartStore.test.ts       — add, remove, quantity update, total calculation, persist
  wishlistStore.test.ts   — toggle adds/removes; isWishlisted returns correct value
  shopStore.test.ts       — filter/sort/category state mutations

__tests__/modules/shop/screens/
  ProductListScreen.test.tsx  — renders grid; search debounce; empty state
  CartScreen.test.tsx         — shows items; remove item; quantity stepper
```

---

## Acceptance Criteria
- [ ] 20 000 products render in FlashList at 60 fps
- [ ] Search uses SQLite FTS5 (not JS-level filter)
- [ ] Cart persists across app restarts (MMKV)
- [ ] Wishlist toggle is instant (optimistic, then sync)
- [ ] Order placed offline: cart clears, order shows as "Pending"
- [ ] Order syncs on reconnect; status updates to "Confirmed"
- [ ] Out-of-stock products show overlay; add-to-cart button disabled
- [ ] Discounted price displayed with strikethrough original price
- [ ] Price range filter works with SQL BETWEEN query

---

## Edge Cases
- Product goes out of stock between add-to-cart and checkout
- Cart item's price changes after it was added (snapshot price at add time)
- User places order offline; reconnects; same product goes out of stock before sync
- Wishlist toggle rapid-fire (debounce or cancel in-flight)

---

# Phase 6 — Health Records Module

## Objective
Implement the Health Records bounded context: record timeline with month/year grouping, search, tag filtering, image/PDF preview, vitals tracking, and offline record creation.

## Estimated Complexity
High

## Estimated Development Time
5–6 days

## Dependencies
- Phase 2, Phase 3
- Phase 4 (navigation pattern)

---

## Files to Create

### Types
```
src/modules/health/types/health.types.ts
  Interfaces: HealthRecord, Vital, VitalReading
  Types:      HealthRecordType, VitalType, VitalValue
              TimelineGroup = { year: number; month: number; records: HealthRecord[] }
  Tags:       string[] (free-form user tags)
```

### Database Tables (migration 003)
```sql
health_records (id, user_id, type, title, description, document_uri,
                document_url, record_date, doctor_id, tags, is_optimistic, updated_at)

vitals (id, user_id, type, value, unit, recorded_at, is_optimistic, updated_at)

-- FTS5 for health record search
health_records_fts (id UNINDEXED, title, description, tags)
```

### API
```
src/modules/health/api/healthApi.ts
  getRecords(userId, filters)    → GET /v1/users/:userId/health-records
  getRecordById(id)              → GET /v1/health-records/:id
  createRecord(payload)          → POST /v1/health-records
  deleteRecord(id)               → DELETE /v1/health-records/:id
  getVitals(userId, type)        → GET /v1/users/:userId/vitals
  createVital(payload)           → POST /v1/vitals
  uploadDocument(recordId, file) → POST /v1/health-records/:id/document
```

### Repository
```
src/modules/health/repository/IHealthRepository.ts

src/modules/health/repository/HealthLocalDataSource.ts
  getRecords(userId, filters)      — FTS5 for search; tag filter via JSON_EACH
  getRecordById(id)
  upsertRecords(records[])
  createOptimisticRecord(payload)  — generates local UUID, sets isOptimistic=1
  getVitals(userId, type, limit)
  createOptimisticVital(payload)
  getTimelineGroups(userId)        — SQL GROUP BY strftime('%Y-%m', record_date)

src/modules/health/repository/HealthRemoteDataSource.ts

src/modules/health/repository/HealthRepository.ts
```

### Zustand Store
```
src/modules/health/store/healthStore.ts
  State:   searchQuery, activeFilters, activeTags, selectedRecordType
  Actions: setSearch, setFilters, setTags, addTag, removeTag, setRecordType, reset
```

### TanStack Queries and Mutations
```
useHealthRecords query:
  queryKey: ['healthRecords', userId, filters]
  networkMode: 'offlineFirst'

useHealthRecord query:
  queryKey: ['healthRecord', recordId]

useVitals query:
  queryKey: ['vitals', userId, vitalType]

useTimelineGroups query:
  queryKey: ['timeline', userId]
  Computed from useHealthRecords result (group by year/month in JS)

useCreateRecord mutation:
  Optimistic: insert with isOptimistic=1
  Queue ADD_HEALTH_RECORD if offline

useCreateVital mutation:
  Optimistic: insert with isOptimistic=1
  Queue ADD_VITAL if offline

useDeleteRecord mutation:
  Soft delete in SQLite (set deleted=1); queue DELETE_RECORD
```

### Hooks
```
src/modules/health/hooks/useHealthRecords.ts
src/modules/health/hooks/useHealthTimeline.ts   — groups records by year/month
src/modules/health/hooks/useVitals.ts
src/modules/health/hooks/useAddRecord.ts        — wraps mutation + queue logic
src/modules/health/hooks/useHealthFilters.ts    — reads/writes healthStore
```

### Screens

```
src/modules/health/screens/HealthDashboardScreen/
  HealthDashboardScreen.tsx
    - Vitals summary cards row (blood pressure, weight, glucose, SpO2)
    - Recent records list (last 5)
    - "View All" → full timeline
    - "Add Record" FAB button
    - testID: 'health-dashboard'

  components/
    VitalCard.tsx        — shows latest reading + trend arrow
    RecentRecordRow.tsx

src/modules/health/screens/RecordTimelineScreen/
  RecordTimelineScreen.tsx
    - SectionList with year → month grouping
    - SearchInput (debounced FTS5)
    - FilterBar: record type chips + tag multi-select
    - Month/Year section headers
    - testID: 'record-timeline'

  components/
    TimelineSectionHeader.tsx  — "July 2026" sticky header
    RecordCard.tsx
      - Shows type icon, title, date, doctor name, tags
      - Document preview thumbnail if document present
      - Pending sync badge if isOptimistic=true
      - testID: `record-card-${record.id}`

src/modules/health/screens/RecordDetailScreen/
  RecordDetailScreen.tsx
    - Full record details
    - Document viewer toggle (image preview / PDF viewer)
    - Tags display
    - Edit / Delete actions
    - testID: 'record-detail'

  components/
    ImageViewer.tsx    — react-native-image-viewing for full-screen photo
    PDFViewer.tsx      — react-native-pdf for PDF documents
    TagList.tsx        — horizontal scrollable tag chips

src/modules/health/screens/AddRecordScreen/
  AddRecordScreen.tsx
    - Record type selector (prescription / lab / imaging / vaccination)
    - Title input, date picker, doctor input
    - Document attach button (camera / gallery / files)
    - Tags input with autocomplete
    - Save button
    - Offline warning banner
    - testID: 'add-record-screen'

  components/
    RecordTypePicker.tsx
    DocumentAttacher.tsx    — platform file picker abstraction
    TagInput.tsx            — chip-based multi-value input

src/modules/health/screens/VitalsScreen/
  VitalsScreen.tsx
    - Tab per vital type (BP | Weight | Glucose | SpO2)
    - Line chart per vital (victory-native or react-native-svg charts)
    - History list below chart
    - "Add Reading" button
    - testID: 'vitals-screen'

  components/
    VitalChart.tsx
    VitalReadingRow.tsx
    AddVitalModal.tsx      — modal form for entering new reading
```

### Navigation
```
src/modules/health/navigation/HealthNavigator.tsx
  HealthDashboard → HealthDashboardScreen
  RecordTimeline  → RecordTimelineScreen
  RecordDetail    → RecordDetailScreen (params: recordId)
  AddRecord       → AddRecordScreen    (params: recordType)
  Vitals          → VitalsScreen
```

### Offline Queue Operations
```
ADD_HEALTH_RECORD:
  Payload: { userId, type, title, description, recordDate, doctorId, tags }
  Note: Document upload handled separately as UPLOAD_DOCUMENT queue item

UPLOAD_DOCUMENT:
  Payload: { recordId, localFilePath, mimeType }
  On drain: multipart POST /v1/health-records/:id/document
  On success: update document_url in SQLite; set document ready flag

ADD_VITAL:
  Payload: { userId, type, value, unit, recordedAt }

DELETE_RECORD:
  Payload: { recordId }
  On drain: DELETE /v1/health-records/:id
```

---

## Tests

```
__tests__/modules/health/repository/
  HealthRepository.test.ts
    - getTimelineGroups returns correctly grouped data
    - createOptimisticRecord stores with isOptimistic=1
    - FTS5 search returns matching records

__tests__/modules/health/hooks/
  useHealthTimeline.test.ts    — groups records by year/month correctly

__tests__/modules/health/screens/
  AddRecordScreen.test.tsx     — form validation; offline queue; success flow
  RecordTimelineScreen.test.tsx — renders groups; search filters; tag filter
```

---

## Acceptance Criteria
- [ ] 10 000 health records rendered in SectionList with year/month grouping
- [ ] FTS5 search returns results within 100ms on 10K records
- [ ] Tag filtering works (JSON_EACH SQL query on tags column)
- [ ] PDF and image preview open from RecordDetail
- [ ] Add record offline: appears immediately with "Pending" badge
- [ ] Document upload queued when offline; synced on reconnect
- [ ] Vitals chart renders with real data
- [ ] Delete record is soft-deleted locally and queued

---

# Phase 7 — Offline Engine

## Objective
Implement the complete offline-first engine: durable SQLite sync queue, QueueWorker with typed handlers, SyncManager orchestrator, ConflictResolver, delta sync for all three modules, and background sync on reconnect and app foreground.

## Estimated Complexity
Very High

## Estimated Development Time
4–5 days

## Dependencies
- Phases 2–6 (all modules must exist; queue operations defined)

---

## Files to Create

```
src/infrastructure/queue/
  QueueTypes.ts         — QueueItem interface; QueueOperationType union
  SyncQueue.ts          — enqueue, drain, peek, getDepth, clearFailed
  QueueWorker.ts        — HANDLERS map; execute(item) dispatch

src/infrastructure/sync/
  SyncManager.ts        — triggerSync(), scheduleSync(), initialize()
  DeltaSync.ts          — syncDoctors(), syncProducts(), syncRecords()
  ConflictResolver.ts   — resolve<T>(local, remote) → T

src/shared/hooks/
  useSync.ts            — { syncStatus, lastSyncedAt, queueDepth, triggerManualSync }
```

---

## SyncQueue Implementation Details

```
enqueue(item):
  1. Generate UUID id
  2. INSERT into sync_queue table
  3. Increment MMKV_KEYS.QUEUE_DEPTH counter
  4. If network connected: trigger drain immediately (debounced 500ms)

drain():
  1. SELECT top 10 pending items ORDER BY created_at ASC
  2. For each: set status='in_flight'
  3. Call QueueWorker.execute(item)
  4. On success: DELETE from sync_queue; decrement queue depth
  5. On error:
     - If retryCount < maxRetries: increment retryCount, set status='pending'
     - If retryCount >= maxRetries: set status='failed'

getDepth(): return MMKV_KEYS.QUEUE_DEPTH value
clearFailed(): DELETE FROM sync_queue WHERE status='failed'
```

---

## QueueWorker Handler Map

```typescript
const HANDLERS: Record<QueueOperationType, Handler> = {
  BOOK_APPOINTMENT:      (p) => consultationApi.bookAppointment(p),
  CANCEL_APPOINTMENT:    (p) => consultationApi.cancelAppointment(p.appointmentId),
  CREATE_ORDER:          (p) => shopApi.createOrder(p),
  ADD_HEALTH_RECORD:     (p) => healthApi.createRecord(p),
  UPLOAD_DOCUMENT:       (p) => healthApi.uploadDocument(p.recordId, p.localFilePath, p.mimeType),
  ADD_VITAL:             (p) => healthApi.createVital(p),
  DELETE_RECORD:         (p) => healthApi.deleteRecord(p.recordId),
  TOGGLE_WISHLIST_ADD:   (p) => shopApi.addWishlist(p.productId),
  TOGGLE_WISHLIST_REMOVE:(p) => shopApi.removeWishlist(p.productId),
}
```

---

## SyncManager Implementation Details

```
initialize():
  1. Subscribe to NetworkStatus — on connect: triggerSync()
  2. Subscribe to AppState — on foreground: triggerSync()
  3. Setup interval sync every SYNC_INTERVAL_MS (from constants)

triggerSync():
  1. If not connected: return
  2. If already syncing: return (lock)
  3. Set syncing = true
  4. Run SyncQueue.drain() (process pending writes first)
  5. Run DeltaSync.syncAll() (pull new server data)
  6. Set syncing = false
  7. Update lastSyncedAt in MMKV
  8. Emit sync complete event (invalidate all TanStack Query caches)
```

---

## DeltaSync Implementation Details

```
syncDoctors():
  lastSyncedAt = MMKV.get(MMKV_KEYS.DOCTORS_LAST_SYNCED)
  response = consultationApi.getDoctors({ updatedSince: lastSyncedAt, limit: 500 })
  db.bulkUpsertDoctors(response.data)   — in single transaction
  MMKV.set(MMKV_KEYS.DOCTORS_LAST_SYNCED, now())
  queryClient.invalidateQueries(['doctors'])

syncProducts():  — same pattern for products

syncRecords():   — same pattern for health records
```

---

## ConflictResolver

```
Strategy: Last-Write-Wins by server timestamp

resolve<T extends { updatedAt: string }>(local: T, remote: T): T:
  if (parseISO(remote.updatedAt) >= parseISO(local.updatedAt)) return remote
  return local

Special cases:
  Appointment conflict (409): remote wins always
    → local appointment status set to 'cancelled'
    → user notified via Toast
  
  Order conflict (out of stock): remote wins
    → local order status set to 'failed'
    → user notified; cart restored from order snapshot
```

---

## MMKV Keys (sync-related)
```
MMKV_KEYS.QUEUE_DEPTH
MMKV_KEYS.DOCTORS_LAST_SYNCED
MMKV_KEYS.PRODUCTS_LAST_SYNCED
MMKV_KEYS.RECORDS_LAST_SYNCED
MMKV_KEYS.LAST_SYNC_AT         — overall last sync timestamp
MMKV_KEYS.IS_SYNCING           — boolean lock flag
```

---

## Tests

```
__tests__/infrastructure/queue/
  SyncQueue.test.ts
    - enqueue inserts to SQLite
    - drain processes FIFO order
    - failed item increments retryCount
    - item with maxRetries reached marked as failed
    - clearFailed removes only failed items

__tests__/infrastructure/sync/
  ConflictResolver.test.ts
    - remote newer timestamp wins
    - local newer timestamp wins
    - equal timestamps: remote wins
  
  DeltaSync.test.ts
    - passes updatedSince from MMKV
    - upserts only returned records
    - updates MMKV timestamp after success
  
  SyncManager.test.ts
    - triggerSync does nothing when not connected
    - triggerSync does nothing when already syncing
    - drain called before delta sync
    - queryClient.invalidateQueries called after sync
```

---

## Acceptance Criteria
- [ ] Queue persists across app restarts (SQLite-backed)
- [ ] Queue drains in FIFO order
- [ ] Failed items do not block other items
- [ ] Sync triggers automatically on network reconnect
- [ ] Sync triggers automatically on app foreground
- [ ] Delta sync only fetches records newer than last sync timestamp
- [ ] Conflict resolution applies last-write-wins by server timestamp
- [ ] Appointment 409 conflict notifies user and marks as cancelled locally

---

## Performance Considerations
- Queue drain is batched (10 items at a time) to avoid flooding the API
- Delta sync uses transactions for bulk upsert
- SyncManager has a debounce on triggerSync (500ms) to prevent rapid-fire on network flap

---

# Phase 8 — Bonus Features

## Objective
Implement biometric authentication (Face ID / Fingerprint / PIN fallback) and push notifications (FCM — foreground, background, notification-driven navigation, booking reminders).

## Estimated Complexity
Medium–High

## Estimated Development Time
3–4 days

## Dependencies
- Phase 2 (AuthService, TokenManager, MMKV)
- Phase 4 (Consultation navigation — for booking reminders)

---

## Additional Dependencies to Install
```json
{
  "react-native-biometrics": "^3",
  "@react-native-firebase/app": "^20",
  "@react-native-firebase/messaging": "^20"
}
```

---

## Files to Create

### Biometric Authentication
```
src/infrastructure/auth/BiometricService.ts
  isAvailable(): Promise<{ available: boolean; biometryType: string | null }>
  isEnrolled(): boolean               — reads MMKV_KEYS.BIOMETRIC_ENABLED
  enroll(): Promise<boolean>          — prompts biometric + stores success in MMKV
  authenticate(reason: string): Promise<boolean>
  disable(): void                     — clears MMKV_KEYS.BIOMETRIC_ENABLED

src/shared/hooks/useBiometric.ts
  Returns: { isAvailable, isEnrolled, authenticate, enroll, disable }

src/shared/components/BiometricPrompt.tsx
  - Full-screen prompt shown on app launch when biometric enrolled
  - Shows face ID / fingerprint icon based on biometryType
  - Fallback button: "Use PIN" / "Use Password"
  - testID: 'biometric-prompt'
```

### Biometric Flow
```
App Launch Flow:
  1. SplashScreen: check isAuthenticated() (valid token in MMKV)
  2. If authenticated AND biometric enrolled:
     → Show BiometricPromptScreen
     → On success: navigate to MainTabs
     → On failure: allow 2 retries, then show LoginScreen
  3. If not authenticated: show LoginScreen
  4. After login success:
     → If biometric available and not enrolled: prompt to enroll
```

### Push Notifications
```
src/infrastructure/notifications/PushService.ts
  initialize(): void
    - Request permissions (iOS)
    - Get FCM token
    - Store FCM token to MMKV + POST to server
    - Setup foreground message handler
    - Setup background message handler (via setBackgroundMessageHandler)

  subscribeToTopic(topic: string): void   — e.g. 'bookings', 'promotions'
  unsubscribeFromTopic(topic: string): void
  getFCMToken(): string | null

src/infrastructure/notifications/NotificationHandler.ts
  handleForegroundMessage(message: FirebaseMessagingTypes.RemoteMessage): void
    - Parse notification type
    - Show in-app toast/banner
    - If action required: trigger navigation

  handleBackgroundTap(message): void
    - Parse notification type
    - Navigate to appropriate screen

  parseNotification(message): ParsedNotification
    Returns: { type, title, body, data }
    Types: 'BOOKING_REMINDER' | 'BOOKING_CONFIRMED' | 'ORDER_SHIPPED' |
           'MEDICINE_REMINDER' | 'PROMOTION'
```

### Notification-Driven Navigation
```
On notification tap (background/quit state):
  - App opens to RootNavigator
  - NotificationHandler.handleBackgroundTap() called
  - Parses notification.data.type

  BOOKING_REMINDER:
    → navigate to ConsultationTab → AppointmentHistory
    → highlight appointment by ID (scroll to it)

  BOOKING_CONFIRMED:
    → navigate to ConsultationTab → AppointmentHistory

  ORDER_SHIPPED:
    → navigate to ShopTab → OrderHistory

  MEDICINE_REMINDER:
    → navigate to HealthTab → AddRecord (with type='prescription')

  PROMOTION:
    → navigate to ShopTab → ProductList (with categoryId from data)
```

### MMKV Keys (notifications)
```
MMKV_KEYS.FCM_TOKEN            — current device FCM token
MMKV_KEYS.NOTIFICATION_ENABLED — user permission granted boolean
MMKV_KEYS.BIOMETRIC_ENABLED    — already defined
MMKV_KEYS.BIOMETRIC_TYPE       — 'FaceID' | 'TouchID' | 'Biometrics'
```

---

## Tests

```
__tests__/infrastructure/auth/
  BiometricService.test.ts
    - isAvailable returns correct biometryType
    - enroll stores to MMKV on success
    - authenticate returns false on cancel/error

__tests__/infrastructure/notifications/
  PushService.test.ts
    - initialize requests permissions
    - FCM token stored to MMKV on retrieval
  
  NotificationHandler.test.ts
    - BOOKING_REMINDER navigates to AppointmentHistory
    - ORDER_SHIPPED navigates to OrderHistory
    - unknown type: silent handling (no crash)
```

---

## Acceptance Criteria
- [ ] Face ID / Fingerprint prompt on app launch when enrolled
- [ ] 2 biometric failures fall back to login screen
- [ ] Enrolling biometric stores flag in MMKV
- [ ] Disabling biometric clears MMKV flag
- [ ] FCM token registered on login; updated if token refreshes
- [ ] Foreground notification shows in-app toast banner
- [ ] Background notification tap navigates to correct screen
- [ ] Booking reminder notification received and handled correctly

---

# Phase 9 — Performance Optimization

## Objective
Profile and optimize all three modules for 60 fps scrolling, minimal re-renders, optimal SQLite query performance, and memory efficiency across the entire app.

## Estimated Complexity
Medium

## Estimated Development Time
3 days

## Dependencies
- Phases 4–7 complete

---

## Files to Create / Modify

```
src/core/utils/performance.ts
  measureRender(name: string): void   — Perf marker wrapper
  withMemo<T>(Component: T): T        — HOC enforcing memo

src/modules/*/screens/*/components/*.tsx
  All list item components verified to be React.memo wrapped

src/modules/*/hooks/*.ts
  All data transformation code wrapped in useMemo
  All callback props wrapped in useCallback
```

---

## Optimizations to Implement

### FlashList Optimization
```
For each FlashList screen, verify and set:
  estimatedItemSize:
    DoctorCard:   104px (measured on device)
    ProductCard:  220px (measured on device)
    RecordCard:   80px  (measured on device)

  getItemType:
    Use when list has mixed item types (e.g. header + card)

  overrideItemLayout:
    Use for items with known exact heights for 0-measurement pass

  drawDistance: 250   (default is 250, verify this is optimal)
  
  keyExtractor: always (item) => item.id   (never use index)
```

### SQLite Optimizations
```
Verify PRAGMA settings on DB open:
  PRAGMA journal_mode=WAL;
  PRAGMA synchronous=NORMAL;
  PRAGMA cache_size=-8000;   — 8MB page cache
  PRAGMA foreign_keys=ON;

Verify all indexes from migrations exist.
Add EXPLAIN QUERY PLAN checks in test suite for critical queries.

Batch operations:
  All bulk upserts wrapped in BEGIN/COMMIT transaction
  Insert batch size: 100 records per transaction
```

### Re-render Audit
```
Use React DevTools Profiler (Flipper plugin) to verify:
  - DoctorCard: 0 unnecessary re-renders when other list items update
  - ProductCard: 0 unnecessary re-renders
  - RecordCard: 0 unnecessary re-renders
  - Tab bar: does not re-render on navigation within a tab

useSelector equivalents for Zustand:
  Use shallow equality selector to prevent re-render on unrelated state changes:
  const filters = useConsultationStore(useShallow(s => s.activeFilters))
```

### Image Optimization
```
FastImage configuration:
  priority: 'normal' for list items, 'high' for detail screens
  resizeMode: 'cover' for cards, 'contain' for detail
  cache: 'web' for remote images

Image dimensions:
  Avatar in list: 48×48; avatar in detail: 120×120
  Product in grid: 180×180; product in detail: device-width × device-width
  Thumbnails pre-fetched during idle time
```

### TanStack Query Optimizations
```
Set placeholderData: keepPreviousData on all list queries
  — prevents flash of empty state on filter change

Set select on all queries to transform data once:
  useInfiniteQuery({ ..., select: (data) => data.pages.flatMap(p => p.data) })
  — avoids re-computation on every render
```

### Memory Optimization
```
Image cleanup: FastImage.clearMemoryCache() on app background
SQLite: db.close() is NOT called (singleton stays open)
Zustand: devtools only in DEV build (tree-shake in prod)

For production build:
  __DEV__ guard around all Flipper integrations
  console.log completely removed (ESLint rule)
  Source maps only uploaded to Sentry, not bundled
```

---

## Tests / Profiling Checklist

```
Performance test suite (Jest):
  - DoctorList renders 100 items in < 100ms (JSDOM benchmark)
  - ProductList renders 100 items in < 100ms
  - SQLite query for 20K product FTS search returns in < 200ms
  
Device profiling:
  - Profile on low-end Android (Snapdragon 450 or equivalent)
  - FPS monitor: 60fps sustained during FlashList scroll
  - JS thread: < 50% usage during idle scroll
  - Heap: < 150MB during active use
```

---

## Acceptance Criteria
- [ ] FlashList scroll: 60fps sustained on 20K product list (mid-range Android)
- [ ] No re-render of non-updated list items (Profiler verified)
- [ ] SQLite queries use indexes (EXPLAIN QUERY PLAN shows no full table scans)
- [ ] Image cache does not grow unbounded (FastImage cache limit set)
- [ ] Bundle size: JS bundle < 8MB (verify with `react-native bundle --dev false`)

---

# Phase 10 — Testing

## Objective
Achieve full test coverage across unit tests (Jest + RNTL), integration tests (Jest + in-memory SQLite), and E2E tests (Detox) for the 3 critical user flows.

## Estimated Complexity
High

## Estimated Development Time
4–5 days

## Dependencies
- All feature phases complete

---

## Unit Test Files (summary of all tests across all phases)

```
__tests__/
├── infrastructure/
│   ├── api/
│   │   ├── axiosInstance.test.ts
│   │   ├── authInterceptor.test.ts
│   │   └── retryInterceptor.test.ts
│   ├── database/
│   │   ├── db.test.ts
│   │   └── migrations.test.ts
│   ├── storage/
│   │   └── mmkvStorage.test.ts
│   ├── queue/
│   │   └── SyncQueue.test.ts
│   ├── sync/
│   │   ├── ConflictResolver.test.ts
│   │   ├── DeltaSync.test.ts
│   │   └── SyncManager.test.ts
│   ├── auth/
│   │   ├── TokenManager.test.ts
│   │   └── BiometricService.test.ts
│   ├── notifications/
│   │   ├── PushService.test.ts
│   │   └── NotificationHandler.test.ts
│   └── errors.test.ts
├── core/
│   ├── components/
│   │   ├── Button.test.tsx
│   │   ├── Text.test.tsx
│   │   ├── Input.test.tsx
│   │   ├── Card.test.tsx
│   │   ├── Avatar.test.tsx
│   │   ├── Badge.test.tsx
│   │   ├── Skeleton.test.tsx
│   │   ├── EmptyState.test.tsx
│   │   ├── ErrorBoundary.test.tsx
│   │   ├── Modal.test.tsx
│   │   └── Toast.test.tsx
│   ├── hooks/
│   │   ├── useDebounce.test.ts
│   │   ├── useNetworkStatus.test.ts
│   │   └── usePagination.test.ts
│   └── utils/
│       ├── formatters.test.ts
│       └── validators.test.ts
└── modules/
    ├── consultation/
    │   ├── repository/ConsultationRepository.test.ts
    │   ├── store/consultationStore.test.ts
    │   ├── hooks/useDoctors.test.ts
    │   ├── hooks/useBookAppointment.test.ts
    │   ├── screens/DoctorListScreen.test.tsx
    │   └── screens/BookAppointmentScreen.test.tsx
    ├── shop/
    │   ├── repository/ShopRepository.test.ts
    │   ├── store/cartStore.test.ts
    │   ├── store/wishlistStore.test.ts
    │   ├── store/shopStore.test.ts
    │   └── screens/ProductListScreen.test.tsx
    └── health/
        ├── repository/HealthRepository.test.ts
        ├── hooks/useHealthTimeline.test.ts
        └── screens/AddRecordScreen.test.tsx
```

---

## Coverage Targets

| Layer | Target |
|-------|--------|
| Core utils | 100% |
| Infrastructure services | 90% |
| Zustand stores | 95% |
| Repositories | 90% |
| Hooks | 80% |
| Screens | 70% |

---

## E2E Test Scenarios (Detox)

```
e2e/consultation.e2e.ts

Test 1: Doctor list loads and displays results
  1. Launch app, login
  2. Tap ConsultationTab
  3. Expect doctor-list to be visible
  4. Expect at least 3 doctor-card items visible

Test 2: Doctor search filters results
  1. Type in search-input-doctors
  2. Expect list updates to matching doctors
  3. Clear search → full list restored

Test 3: Book appointment online
  1. Tap doctor-card-0
  2. Tap slot-picker → select slot-0
  3. Tap btn-book-appointment
  4. Tap btn-confirm-booking
  5. Expect booking-success-banner visible
  6. Navigate to AppointmentHistory
  7. Expect appointment-card visible with status 'confirmed'

Test 4: Book appointment offline
  1. device.setURLBlacklist(['.*'])   simulate offline
  2. Tap doctor-card-0 → select slot → confirm
  3. Expect offline-queued-banner visible
  4. Expect appointment-card with pending-sync-badge
  5. device.setURLBlacklist([])       restore network
  6. Wait 5s
  7. Expect pending-sync-badge gone; status 'confirmed'

e2e/shop.e2e.ts

Test 1: Product list infinite scroll
  1. Tap ShopTab
  2. Scroll product-list to bottom
  3. Expect more products loaded

Test 2: Add to cart and checkout
  1. Tap product-card-0
  2. Tap btn-add-to-cart
  3. Tap cart-icon in header
  4. Expect cart-screen with 1 item
  5. Tap btn-proceed-checkout
  6. Tap btn-place-order
  7. Expect order-success-banner

Test 3: Cart persists after app restart
  1. Add item to cart
  2. device.reloadReactNative()
  3. Tap ShopTab → Cart
  4. Expect same item in cart

e2e/health.e2e.ts

Test 1: Add health record
  1. Tap HealthTab
  2. Tap btn-add-record
  3. Select type 'prescription'
  4. Enter title, date
  5. Tap btn-save
  6. Expect record appears in timeline

Test 2: Search health records
  1. Type in health-search-input
  2. Expect matching records visible

Test 3: Add vital reading
  1. Tap btn-vitals
  2. Tap btn-add-vital
  3. Enter blood pressure values
  4. Tap btn-save-vital
  5. Expect new reading in vitals list
```

---

## Mock Setup

```
__tests__/setup.ts (jest global setup)
  jest.mock('@react-native-community/netinfo')
  jest.mock('react-native-mmkv')
  jest.mock('op-sqlite')
  jest.mock('@react-native-firebase/messaging')
  jest.mock('react-native-biometrics')
  jest.mock('react-native-config', () => ({
    API_BASE_URL: 'https://test-api.amrutam.com',
    LOG_LEVEL: 'debug',
  }))
```

---

## Acceptance Criteria
- [ ] `npx jest --coverage` shows 80%+ overall coverage
- [ ] All E2E tests pass on Android emulator
- [ ] All E2E tests pass on iOS simulator
- [ ] No flaky tests (3 consecutive runs all pass)
- [ ] Cart persistence test verifies MMKV survive reload
- [ ] Offline booking E2E test completes with auto-sync verification

---

# Phase 11 — Documentation

## Objective
Produce comprehensive developer documentation covering setup, architecture overview, module guides, offline strategy, state management, trade-offs, and future improvements.

## Estimated Complexity
Low

## Estimated Development Time
1–2 days

## Dependencies
- All phases complete

---

## Files to Create

### README.md (root level)
```
Sections:
  1. Project Overview
  2. Prerequisites (exact versions)
  3. Setup Instructions (step-by-step)
  4. Running the App (dev/staging/prod)
  5. Running Tests (unit + E2E)
  6. Environment Variables
  7. Folder Structure (abbreviated)
  8. Tech Stack table with versions
  9. Contributing Guidelines
  10. License
```

### docs/ directory
```
docs/
├── architecture.md         — Summary of ADD (link to full ADD)
├── folder-structure.md     — Full annotated folder tree
├── offline-strategy.md     — Read/write flow diagrams; queue system; delta sync
├── state-management.md     — Zustand slices; TanStack Query patterns; MMKV keys
├── navigation.md           — Navigator hierarchy; deep linking; type safety
├── database-schema.md      — All tables; indexes; migration strategy
├── api-layer.md            — Axios setup; interceptors; endpoint list per module
├── testing-guide.md        — Running tests; writing new tests; mock setup
├── performance-guide.md    — FlashList tips; SQLite tuning; profiling steps
├── trade-offs.md           — ADRs 1–8 in plain English
└── future-improvements.md  — Potential enhancements listed with complexity
```

### future-improvements.md Content
```
1. WebSocket support for real-time appointment status
2. Background fetch for proactive delta sync (react-native-background-fetch)
3. Encrypted SQLite (SQLCipher) for HIPAA compliance
4. Multi-language support (add hi.json for Hindi)
5. Doctor video call integration (Twilio / Agora)
6. Offline-capable document scan (ML Kit)
7. Apple HealthKit / Google Fit integration for vitals
8. Dynamic feature modules (Metro code splitting)
9. Widget support (react-native-widgetkit / Glance)
10. Accessibility audit with screen reader testing
```

---

## Acceptance Criteria
- [ ] README has working setup instructions (tested on clean machine)
- [ ] All 10 docs/ files exist and are complete
- [ ] `docs/offline-strategy.md` includes both the read and write flow diagrams
- [ ] `docs/trade-offs.md` references all 8 ADRs from the Architecture Document

---

---

# Gemini Execution Guide

> **Instructions for Gemini Flash High**: Read each phase specification above in full before writing any code. Follow the spec exactly. Do not make architectural decisions. If a spec is ambiguous, implement the conservative/simpler interpretation and flag it in a comment. The Architecture Design Document is the override authority.

---

## Phase 1 Execution

### Prompt to Send to Gemini
```
You are a Senior React Native Engineer implementing Phase 1 of the Amrutam Super App.

Reference documents:
1. Architecture Design Document (ADD) — Section 3 (Folder Structure), Section 23 (Environments), Section 24 (Naming Conventions), Section 25 (Coding Guidelines)
2. Implementation Roadmap — Phase 1 specification

Your task: Initialize the React Native CLI project with TypeScript, configure ESLint, Prettier, Husky, commit-lint, Jest, Detox, and create the exact folder structure defined in the Architecture Design Document.

STRICT RULES:
- Do NOT install any library not listed in the Phase 1 dependency list
- Do NOT modify the folder structure from the ADD
- All path aliases must match exactly: @/app, @/core, @/infra, @/modules, @/shared
- TypeScript must be strict mode — no exceptions
- No console.log anywhere (ESLint rule enforces this)

Deliverables:
1. package.json with all dependencies and scripts
2. tsconfig.json (strict mode)
3. tsconfig.paths.json (path aliases)
4. babel.config.js (module-resolver)
5. metro.config.js
6. .eslintrc.js (rules per spec)
7. .prettierrc
8. jest.config.ts
9. .detoxrc.js
10. .env.development / .env.staging / .env.production / .env.example
11. All 30+ folders created
12. src/app/navigation.types.ts with all 5 param list types

Output each file with its full path and complete content.
```

### Expected Output
- 15–20 configuration files
- 30+ empty folders with `.gitkeep`
- `navigation.types.ts` with all 5 `ParamList` types

### What Gemini Must NOT Change
- Folder names (must be `kebab-case`)
- Path alias names (`@/app`, `@/core`, etc.)
- TypeScript strict settings
- ESLint `no-console: error` rule

### Validation Checklist Before Phase 2
- [ ] `npx tsc --noEmit` returns 0 errors
- [ ] `npx eslint src/` returns 0 errors
- [ ] `npx react-native run-android` boots
- [ ] Folder structure matches ADD Section 3 line-by-line
- [ ] `navigation.types.ts` has exactly 5 named param list exports

### Files That Must Exist After Phase 1
```
package.json, tsconfig.json, tsconfig.paths.json, babel.config.js,
metro.config.js, .eslintrc.js, .prettierrc, jest.config.ts, .detoxrc.js,
.env.development, .env.staging, .env.production, .env.example,
.husky/pre-commit, .husky/commit-msg, lint-staged.config.js,
src/app/App.tsx, src/app/AppProviders.tsx, src/app/AppNavigator.tsx,
src/app/navigation.types.ts
```

---

## Phase 2 Execution

### Prompt to Send to Gemini
```
You are a Senior React Native Engineer implementing Phase 2 of the Amrutam Super App.

Phase 1 is complete. All folders exist. All config files exist.

Reference: ADD Sections 6 (Repository Pattern), 7 (State Management), 8 (API Layer), 10 (Local Database Design), 16 (Error Handling), 17 (Logging), 18 (Network Layer)
Reference: Implementation Roadmap — Phase 2 specification

Your task: Implement all core infrastructure files listed in the Phase 2 specification.

STRICT RULES:
- Use op-sqlite for SQLite (NOT react-native-sqlite-storage)
- Use MMKV from react-native-mmkv
- All MMKV accesses MUST use the MMKV_KEYS constants (no raw strings)
- Token refresh must use a lock flag to prevent concurrent refreshes
- All SQL strings must be tagged template literals or stored in schema.ts (no inline string building)
- Logger.debug must be a no-op in production (__DEV__ guard)
- SQLite must be opened with WAL mode and foreign keys ON

Implement these files in this order:
1. src/infrastructure/errors.ts
2. src/infrastructure/storage/mmkvStorage.ts
3. src/infrastructure/logger/Logger.ts + Sentry.ts
4. src/infrastructure/database/migrations/*.sql (all 3)
5. src/infrastructure/database/db.ts
6. src/infrastructure/database/schema.ts
7. src/infrastructure/auth/TokenManager.ts
8. src/infrastructure/auth/AuthService.ts
9. src/infrastructure/api/axiosInstance.ts
10. src/infrastructure/api/interceptors/authInterceptor.ts
11. src/infrastructure/api/interceptors/retryInterceptor.ts
12. src/infrastructure/api/interceptors/loggingInterceptor.ts
13. src/infrastructure/api/apiClient.ts
14. src/infrastructure/api/NetworkStatus.ts
15. src/infrastructure/queryClient.ts
16. src/app/App.tsx (complete)
17. src/app/AppProviders.tsx (complete)
18. src/app/AppNavigator.tsx (placeholder screens)

Output each file with full path and complete TypeScript content.
```

### Expected Output
- 18 implementation files
- 3 SQL migration files
- All files use strict TypeScript (no `any`)

### What Gemini Must NOT Change
- `MMKV_KEYS` constant names
- Retry logic behavior (4xx = no retry; 5xx = 3 retries; 429 = respect Retry-After)
- Migration version numbering
- `QueryClient` config values (staleTime, gcTime, networkMode)
- Provider composition order in `AppProviders.tsx`

### Validation Checklist Before Phase 3
- [ ] `db.test.ts` passes — migration runner sets `user_version = 3`
- [ ] `authInterceptor.test.ts` passes — 401 triggers refresh; 2nd 401 triggers logout
- [ ] `retryInterceptor.test.ts` passes — 5xx retries 3×; 4xx no retry
- [ ] `mmkvStorage.test.ts` passes — get/set/delete round-trip
- [ ] `TokenManager.test.ts` passes

### Files That Must Exist After Phase 2
```
src/infrastructure/errors.ts
src/infrastructure/queryClient.ts
src/infrastructure/storage/mmkvStorage.ts
src/infrastructure/logger/Logger.ts
src/infrastructure/logger/Sentry.ts
src/infrastructure/database/db.ts
src/infrastructure/database/schema.ts
src/infrastructure/database/migrations/001_initial.sql
src/infrastructure/database/migrations/002_shop.sql
src/infrastructure/database/migrations/003_health.sql
src/infrastructure/auth/TokenManager.ts
src/infrastructure/auth/AuthService.ts
src/infrastructure/api/axiosInstance.ts
src/infrastructure/api/apiClient.ts
src/infrastructure/api/interceptors/authInterceptor.ts
src/infrastructure/api/interceptors/retryInterceptor.ts
src/infrastructure/api/interceptors/loggingInterceptor.ts
src/infrastructure/api/NetworkStatus.ts
src/app/App.tsx (complete)
src/app/AppProviders.tsx (complete)
```

---

## Phase 3 Execution

### Prompt to Send to Gemini
```
You are a Senior React Native Engineer implementing Phase 3 of the Amrutam Super App.

Phases 1 and 2 are complete.

Reference: ADD Sections 13 (Shared Components), 14 (Shared Hooks), 15 (Theme Architecture), Section 26 (Component Guidelines)
Reference: Implementation Roadmap — Phase 3 specification

Your task: Implement the complete design system.

STRICT RULES:
- Zero hardcoded colors in any component (all from theme tokens)
- Zero hardcoded spacing numbers (all from theme.spacing)
- Every interactive component MUST have testID and accessibilityLabel props
- Minimum touch target 44×44 for all pressable elements
- All list item components MUST be wrapped with React.memo
- useThemeStyles(makeStyles) must be memoized (use useMemo internally)
- Toast system must be queue-based (multiple toasts cannot stack)
- ErrorBoundary MUST be a class component
- All component files must export their Props interface

Implement in this order:
1. src/core/theme/* (all 7 theme files)
2. src/core/i18n/* (both files)
3. src/core/utils/* (all utility files)
4. src/core/hooks/* (all hook files)
5. src/core/components/* (all components per spec)
6. src/shared/components/OfflineBanner.tsx

For each component, output:
- ComponentName.tsx (implementation)
- ComponentName.styles.ts (all styles via useThemeStyles)
- ComponentName.test.tsx will be referenced but not written here (Phase 10)
```

### Expected Output
- 7 theme files
- 2 i18n files
- 4 utility files
- 5 hook files
- 14 component files (one per component)

### What Gemini Must NOT Change
- Theme token names (must match ADD §15.1 exactly)
- MMKV_KEYS used by ThemeProvider
- Hook return type shapes
- Toast queue behavior (FIFO, auto-dismiss timings)

### Validation Checklist Before Phase 4
- [ ] `Button.test.tsx` passes — all 4 acceptance criteria
- [ ] `ErrorBoundary.test.tsx` passes
- [ ] `useThemeStyles` does not create new StyleSheet on every render
- [ ] OfflineBanner animates correctly (Animated.timing on height)
- [ ] All components render without TypeScript errors

### Files That Must Exist After Phase 3
```
src/core/theme/colors.ts, typography.ts, spacing.ts, shadows.ts,
  theme.ts, ThemeProvider.tsx, useTheme.ts, useThemeStyles.ts
src/core/i18n/en.json, i18n.ts
src/core/utils/formatters.ts, validators.ts, constants.ts, uuid.ts
src/core/hooks/useNetworkStatus.ts, useDebounce.ts, usePagination.ts,
  useAppState.ts, useKeyboard.ts, index.ts
src/core/components/Button/, Text/, Input/, Card/, Avatar/, Badge/,
  Skeleton/, EmptyState/, ErrorBoundary/, Modal/, LoadingOverlay/, Divider/
  (each dir has Component.tsx + Component.styles.ts)
src/core/components/Toast/ (with ToastManager singleton)
src/shared/components/OfflineBanner.tsx
```

---

## Phase 4 Execution

### Prompt to Send to Gemini
```
You are a Senior React Native Engineer implementing Phase 4 (Consultation Module) of the Amrutam Super App.

Phases 1–3 are complete. All infrastructure and design system are available.

Reference: ADD Sections 4 (Module Boundaries), 6 (Repository Pattern), 9 (Offline Sync), 10 (Database), 12 (TypeScript Interfaces)
Reference: Implementation Roadmap — Phase 4 specification

Your task: Implement the complete Consultation bounded context.

STRICT RULES:
- ConsultationModule must NEVER import from ShopModule or HealthModule
- Repository must serve SQLite first (cache-first reads per ADD §9.1)
- bookAppointment must always write to SQLite first (optimistic) before any API call
- Queue operations must use ONLY the QueueOperationType values defined in QueueTypes.ts
- All screens must import components ONLY from @/core/components or local ./components/
- DoctorCard MUST be React.memo wrapped
- estimatedItemSize for DoctorList FlashList: 104
- All testID values must exactly match the Detox test selectors in Phase 10 spec

Implement in this order:
1. src/modules/consultation/types/consultation.types.ts
2. src/infrastructure/database/migrations/001_initial.sql (add slots + reviews tables)
3. src/modules/consultation/api/consultationApi.ts
4. src/modules/consultation/repository/IConsultationRepository.ts
5. src/modules/consultation/repository/ConsultationLocalDataSource.ts
6. src/modules/consultation/repository/ConsultationRemoteDataSource.ts
7. src/modules/consultation/repository/ConsultationRepository.ts
8. src/modules/consultation/store/consultationStore.ts
9. src/modules/consultation/hooks/* (all 5 hooks)
10. src/modules/consultation/screens/* (all 4 screens + sub-components)
11. src/modules/consultation/navigation/ConsultationNavigator.tsx
```

### Expected Output
- 1 types file
- 1 updated SQL migration
- 1 API file
- 3 repository files (interface + local + remote)
- 1 Zustand store
- 5 hooks
- 4 screen directories (each with tsx + styles + components/)
- 1 navigator

### What Gemini Must NOT Change
- `IConsultationRepository` interface method signatures
- Queue operation type names
- `testID` values (must match E2E test selectors)
- FlashList `estimatedItemSize: 104`

### Validation Checklist Before Phase 5
- [ ] `ConsultationRepository.test.ts` passes all assertions
- [ ] `consultationStore.test.ts` passes
- [ ] DoctorListScreen renders without errors
- [ ] Booking flow (online path) navigates correctly
- [ ] `npm run ts` (TypeScript check) zero errors in consultation module
- [ ] No import from shop/ or health/ modules anywhere in consultation/

---

## Phase 5 Execution

### Prompt to Send to Gemini
```
You are a Senior React Native Engineer implementing Phase 5 (Shop Module) of the Amrutam Super App.

Phases 1–4 are complete.

Reference: ADD Sections 4, 6, 7.2 (cartStore), 9, 10, 12, 21 (FlashList strategy)
Reference: Implementation Roadmap — Phase 5 specification

Your task: Implement the complete Shop bounded context.

STRICT RULES:
- ShopModule must NEVER import from ConsultationModule or HealthModule
- cartStore MUST use Zustand persist adapter with MMKV
- Cart items snapshot price at time of addItem (price must not change after adding)
- ProductCard MUST be React.memo
- estimatedItemSize for ProductList: 220 (2-column grid)
- FTS5 must be used for product name search (not JS-level Array.filter)
- Wishlist MMKV key is MMKV_KEYS.WISHLIST_IDS (JSON array)
- All testID values must match Phase 10 E2E selectors exactly

Implement in the same order pattern as Phase 4.
```

### What Gemini Must NOT Change
- Cart persistence adapter (must use `MMKVStorageAdapter`, not AsyncStorage)
- FTS5 query pattern (must use `products_fts MATCH ?`)
- `estimatedItemSize: 220` on ProductList

### Validation Checklist Before Phase 6
- [ ] `cartStore.test.ts` passes
- [ ] Cart items survive app restart (MMKV persist)
- [ ] FTS5 search test passes (not JS filter)
- [ ] `ShopRepository.test.ts` passes
- [ ] Zero imports from consultation/ or health/ in shop/

---

## Phase 6 Execution

### Prompt to Send to Gemini
```
You are a Senior React Native Engineer implementing Phase 6 (Health Records Module).

Phases 1–5 complete.

Reference: ADD Sections 4, 6, 9, 10, 12
Reference: Implementation Roadmap — Phase 6 specification

Your task: Implement the complete Health Records bounded context.

STRICT RULES:
- HealthModule must NEVER import from ConsultationModule or ShopModule
- Timeline grouping MUST use SQL GROUP BY strftime('%Y-%m', record_date) — not JS grouping
- FTS5 must be used for record search
- Tags are stored as JSON array string in SQLite; use JSON_EACH for tag filtering
- Document upload is a SEPARATE queue item (UPLOAD_DOCUMENT) — not bundled with ADD_HEALTH_RECORD
- RecordCard MUST be React.memo
- All testID values must match Phase 10 E2E selectors exactly

Implement in same pattern as Phases 4 and 5.
```

### Validation Checklist Before Phase 7
- [ ] Timeline groups records by year/month correctly (SQL GROUP BY verified in test)
- [ ] Tag filter uses JSON_EACH in SQL (not JS filter)
- [ ] `HealthRepository.test.ts` passes
- [ ] UPLOAD_DOCUMENT queue item separate from ADD_HEALTH_RECORD
- [ ] Zero imports from consultation/ or shop/ in health/

---

## Phase 7 Execution

### Prompt to Send to Gemini
```
You are a Senior React Native Engineer implementing Phase 7 (Offline Engine).

Phases 1–6 complete. All 3 modules implemented.

Reference: ADD Sections 9 (Offline Sync), 19 (Queue System)
Reference: Implementation Roadmap — Phase 7 specification

Your task: Implement the complete offline engine.

STRICT RULES:
- SyncQueue MUST be backed by SQLite (not MMKV) for ACID guarantees
- MMKV stores ONLY the queue depth counter (for badge display) and sync lock flag
- Queue drain processes 10 items at a time (not all at once)
- Items are processed in FIFO order (ORDER BY created_at ASC)
- Failed items (maxRetries exceeded) must NOT block other pending items
- ConflictResolver must use server updatedAt timestamp for last-write-wins
- SyncManager must acquire a lock before syncing (prevent concurrent sync)
- Delta sync must run AFTER queue drain (writes before reads)
- After sync: call queryClient.invalidateQueries() for all 3 modules

Implement:
1. src/infrastructure/queue/QueueTypes.ts
2. src/infrastructure/queue/SyncQueue.ts
3. src/infrastructure/queue/QueueWorker.ts
4. src/infrastructure/sync/ConflictResolver.ts
5. src/infrastructure/sync/DeltaSync.ts
6. src/infrastructure/sync/SyncManager.ts
7. src/shared/hooks/useSync.ts
```

### Validation Checklist Before Phase 8
- [ ] `SyncQueue.test.ts` — all 5 test cases pass
- [ ] `ConflictResolver.test.ts` — all 3 cases pass
- [ ] `SyncManager.test.ts` — lock prevents concurrent sync
- [ ] Queue drain is FIFO order (verified in test)
- [ ] Failed items don't block queue (verified in test)

---

## Phase 8 Execution

### Prompt to Send to Gemini
```
You are a Senior React Native Engineer implementing Phase 8 (Bonus Features: Biometrics + Push Notifications).

Phases 1–7 complete.

Reference: ADD Section 12 (BiometricService), Phase 8 specification

STRICT RULES:
- BiometricService.authenticate() must NOT throw — return boolean (false on failure)
- Biometric enrollment flag stored in MMKV_KEYS.BIOMETRIC_ENABLED
- App launch flow: token present AND biometric enrolled → BiometricPromptScreen first
- After 2 biometric failures: navigate to LoginScreen (not 3, not 1)
- FCM token stored in MMKV_KEYS.FCM_TOKEN
- Notification handler must NOT crash on unknown notification type
- Notification navigation must use the root navigator ref (not React Navigation hooks)

Implement:
1. src/infrastructure/auth/BiometricService.ts
2. src/shared/hooks/useBiometric.ts
3. src/shared/components/BiometricPrompt.tsx
4. src/infrastructure/notifications/PushService.ts
5. src/infrastructure/notifications/NotificationHandler.ts
(Update src/app/AppNavigator.tsx to include BiometricPromptScreen in AuthStack)
(Update src/app/App.tsx to initialize PushService)
```

### Validation Checklist Before Phase 9
- [ ] BiometricPromptScreen shows on launch when enrolled (manual test)
- [ ] 2 failures → LoginScreen (manual test)
- [ ] FCM token logged to console in DEV mode
- [ ] Notification tap → correct screen navigation (manual test)

---

## Phase 9 Execution

### Prompt to Send to Gemini
```
You are a Senior React Native Engineer implementing Phase 9 (Performance Optimization).

Phases 1–8 complete. All features implemented.

Reference: ADD Sections 20 (Performance Strategy), 21 (Large Data Rendering)
Reference: Implementation Roadmap — Phase 9 specification

Your task: Audit and optimize the entire codebase for performance.

STRICT RULES:
- Do NOT change any business logic or data flow
- Do NOT change any API endpoints or data models
- Optimizations are ONLY: React.memo, useCallback, useMemo, FlashList props, SQLite PRAGMA, image config
- estimatedItemSize values: DoctorCard=104, ProductCard=220, RecordCard=80
- Zustand selectors must use useShallow for object selections
- TanStack Query must use select option to flatten infinite query pages
- All SQLite queries must pass EXPLAIN QUERY PLAN verification (no full table scans)

Deliver:
1. Audit report: list every component that was missing React.memo (add it)
2. Audit report: list every useCallback/useMemo that was missing (add it)
3. Updated db.ts with PRAGMA cache_size=-8000 and synchronous=NORMAL
4. Updated FlashList configs in all 3 list screens
5. src/core/utils/performance.ts
```

### Validation Checklist Before Phase 10
- [ ] EXPLAIN QUERY PLAN on doctor search shows FTS5 (no full scan)
- [ ] EXPLAIN QUERY PLAN on product filter shows index usage
- [ ] React DevTools Profiler shows 0 unnecessary re-renders on list scroll
- [ ] JS bundle size < 8MB (`react-native bundle --dev false`)

---

## Phase 10 Execution

### Prompt to Send to Gemini
```
You are a Senior React Native Engineer implementing Phase 10 (Testing).

Phases 1–9 complete.

Reference: ADD Section 22 (Testing Strategy)
Reference: Implementation Roadmap — Phase 10 specification (full test file list)

Your task: Write the complete test suite.

STRICT RULES:
- Unit tests use Jest + React Native Testing Library
- E2E tests use Detox — testID selectors must match exact values from screen implementations
- No testing implementation details — test behavior and outcomes
- Mock SQLite with in-memory instance (not mock functions)
- All async tests use async/await (not done callbacks)
- Snapshot tests allowed ONLY for pure presentational components (no data)
- All store tests must call act() around state mutations
- E2E tests must handle both online AND offline scenarios

Write ALL test files listed in Phase 10 specification.
For E2E tests: write complete Detox test files for all 3 modules (10 test cases total).
```

### Validation Checklist Before Phase 11
- [ ] `npx jest --coverage` shows 80%+ overall
- [ ] `npx jest` — all tests pass
- [ ] `detox test -c android.emu.debug` — all E2E pass on emulator
- [ ] No snapshot files that will fail on minor style changes
- [ ] No `console.error` output during test run

---

## Phase 11 Execution

### Prompt to Send to Gemini
```
You are a Senior Technical Writer and React Native Engineer implementing Phase 11 (Documentation).

Phases 1–10 complete. The app is fully implemented.

Reference: Implementation Roadmap — Phase 11 specification

Your task: Write all documentation files.

STRICT RULES:
- README.md must have working setup instructions — test them mentally step by step
- All code snippets in docs must match actual implementation (not pseudo-code)
- offline-strategy.md must include both the read flow and write flow ASCII diagrams from the ADD
- trade-offs.md must reference all 8 ADRs
- future-improvements.md must have all 10 items from Phase 11 spec
- No placeholder content (no "TODO" or "Coming soon" in any doc file)

Deliver all files listed in Phase 11 specification.
```

---

---

# Master Implementation Checklist

> This checklist maps every assignment requirement to specific phases, files, components, and tests.

---

## Section 1: Architecture

| Requirement | Phase | Files | Tests |
|-------------|-------|-------|-------|
| Folder structure per ADD §3 | 1 | All `src/` directories | Phase 1 verification |
| Module boundaries enforced | 1, 4, 5, 6 | ESLint import rules | `*.test.ts` cross-module import checks |
| Navigation architecture | 1, 2 | `navigation.types.ts`, `AppNavigator.tsx`, `*Navigator.tsx` | E2E navigation tests |
| Repository pattern | 2, 4, 5, 6 | `*Repository.ts`, `I*Repository.ts` | Repository unit tests |
| State management | 2, 3, 4, 5, 6 | `*Store.ts`, `queryClient.ts` | Store unit tests |
| API layer | 2 | `axiosInstance.ts`, `apiClient.ts`, interceptors | Interceptor tests |
| Offline sync | 7 | `SyncManager.ts`, `DeltaSync.ts`, `SyncQueue.ts` | Queue + sync tests |
| Local database | 2 | `db.ts`, `migrations/*.sql` | Migration tests |
| TypeScript interfaces | 2, 4, 5, 6 | `*.types.ts` | TypeScript compile check |
| Theme architecture | 3 | `theme/`, `ThemeProvider.tsx` | Component render tests |
| Error handling | 2 | `errors.ts`, `ErrorBoundary.tsx` | Error class tests |
| Logging | 2 | `Logger.ts`, `Sentry.ts` | Logger tests |
| Network layer | 2 | `NetworkStatus.ts`, retry interceptor | Retry interceptor tests |
| Queue system | 7 | `SyncQueue.ts`, `QueueWorker.ts` | Queue unit tests |
| Performance | 9 | FlashList configs, `*.styles.ts`, SQLite PRAGMAs | Profiler + bundle size |

---

## Section 2: Consultation Module

| Requirement | Phase | Files | Tests |
|-------------|-------|-------|-------|
| Doctor listing (5000 doctors) | 4 | `DoctorListScreen.tsx`, `DoctorCard.tsx` | E2E: consultation test 1 |
| Doctor detail | 4 | `DoctorDetailScreen.tsx` | Unit: DoctorDetailScreen |
| Search | 4 | `SearchInput.tsx`, FTS5 in LocalDataSource | Unit: FTS5 query test |
| Filters | 4 | `FilterBar.tsx`, `consultationStore.ts` | Unit: store filter test |
| Available slots | 4 | `SlotPicker.tsx`, `doctor_slots` table | Unit: slots query test |
| Booking (online) | 4 | `BookAppointmentScreen.tsx`, `ConsultationRepository.ts` | E2E: consultation test 3 |
| Upcoming consultations | 4 | `AppointmentHistoryScreen.tsx` | Unit: history screen |
| Cancel booking | 4 | `useCancelAppointment.ts` | Unit: cancel mutation test |
| Conflict detection | 4, 7 | `ConsultationRepository.ts`, `ConflictResolver.ts` | Unit: 409 conflict test |
| Expired slots | 4 | `SlotPicker.tsx` (filter), repo check | Unit: expired slot test |
| Offline booking queue | 4, 7 | `SyncQueue.ts`, `BOOK_APPOINTMENT` handler | E2E: consultation test 4 |
| Automatic sync | 7 | `SyncManager.ts`, `QueueWorker.ts` | E2E: consultation test 4 (sync) |

---

## Section 3: Shop Module

| Requirement | Phase | Files | Tests |
|-------------|-------|-------|-------|
| Products (20000) | 5 | `ProductListScreen.tsx`, `ProductCard.tsx` | E2E: shop test 1 |
| Infinite scroll | 5 | `useProducts.ts` (useInfiniteQuery) | Unit: infinite query test |
| Search | 5 | `ProductSearchInput.tsx`, FTS5 | Unit: FTS5 search test |
| Filters | 5 | `ProductFilterBar.tsx`, `shopStore.ts` | Unit: store filter test |
| Sorting | 5 | `shopStore.ts` `activeSortOption` | Unit: sort test |
| Wishlist | 5 | `wishlistStore.ts`, `useWishlist.ts` | Unit: wishlist toggle test |
| Cart | 5 | `cartStore.ts`, `CartScreen.tsx` | Unit: cart store; E2E test 2 |
| Checkout summary | 5 | `CheckoutScreen.tsx`, `PriceSummary.tsx` | Unit: checkout screen |
| Offline cart | 5 | MMKV persist in `cartStore.ts` | E2E: cart persist test |
| Persistent storage | 5 | `MMKVStorageAdapter`, Zustand persist | Unit: cart persist test |

---

## Section 4: Health Records Module

| Requirement | Phase | Files | Tests |
|-------------|-------|-------|-------|
| Timeline view | 6 | `RecordTimelineScreen.tsx`, SQL GROUP BY | Unit: timeline grouping test |
| Month grouping | 6 | `useHealthTimeline.ts`, `TimelineSectionHeader.tsx` | Unit: timeline hook |
| Year grouping | 6 | Same as above | Same test |
| Search | 6 | FTS5 on `health_records_fts` | Unit: FTS5 search |
| Filters | 6 | `healthStore.ts`, record type filter | Unit: filter test |
| Tags | 6 | `tags` column, JSON_EACH filter, `TagInput.tsx` | Unit: tag filter SQL |
| Image preview | 6 | `ImageViewer.tsx` | Unit: image viewer |
| PDF preview | 6 | `PDFViewer.tsx` | Unit: PDF viewer |
| Attachment viewer | 6 | `DocumentAttacher.tsx` | Unit: file picker |

---

## Section 5: Offline Engine

| Requirement | Phase | Files | Tests |
|-------------|-------|-------|-------|
| Queue | 7 | `SyncQueue.ts`, `sync_queue` table | Unit: queue test (5 cases) |
| Retry | 7 | `SyncQueue.ts` retry logic, `retryInterceptor.ts` | Unit: retry test |
| Conflict resolution | 7 | `ConflictResolver.ts` | Unit: resolver (3 cases) |
| Cache | 2, 4–7 | SQLite data sources, TanStack Query | Unit: cache-first test |
| Background sync | 7 | `SyncManager.ts` → AppState listener | Unit: foreground sync test |
| Network detection | 2, 7 | `NetworkStatus.ts` | Unit: network status test |
| Queue processing | 7 | `QueueWorker.ts` | Unit: worker handler test |
| Optimistic updates | 4, 5, 6 | All `createOptimistic*` methods | Unit: optimistic tests |

---

## Section 6: Push Notifications (Bonus)

| Requirement | Phase | Files | Tests |
|-------------|-------|-------|-------|
| Foreground notifications | 8 | `PushService.ts` foreground handler | Unit: foreground test |
| Background notifications | 8 | `PushService.ts` background handler | Unit: background test |
| Notification navigation | 8 | `NotificationHandler.ts` | Unit: navigation dispatch test |
| Booking reminder | 8 | `NotificationHandler.ts` BOOKING_REMINDER | Unit: booking reminder test |
| Medicine reminder | 8 | `NotificationHandler.ts` MEDICINE_REMINDER | Unit: medicine reminder test |

---

## Section 7: Biometric Authentication (Bonus)

| Requirement | Phase | Files | Tests |
|-------------|-------|-------|-------|
| Face ID | 8 | `BiometricService.ts` | Unit: biometric available test |
| Fingerprint | 8 | `BiometricService.ts` | Unit: biometric authenticate test |
| PIN fallback | 8 | `BiometricPrompt.tsx` fallback button | Unit: fallback navigation test |
| Enroll flow | 8 | `BiometricService.enroll()` | Unit: enroll stores to MMKV |
| Launch gate | 8 | `AppNavigator.tsx` auth flow | Manual test: launch with enrolled |

---

## Section 8: Performance

| Requirement | Phase | Files | Tests |
|-------------|-------|-------|-------|
| FlashList | 4, 5, 6, 9 | All 3 list screens | Profiler verification |
| Memoization | 9 | All `React.memo` + `useMemo` + `useCallback` | Re-render audit |
| Lazy loading | 5, 6 | Infinite queries, FastImage | Unit: next page fetch test |
| Virtualization | 9 | FlashList configs | Profiler verification |
| Selectors | 9 | `useShallow` in all stores | Unit: selector test |
| Large dataset | 5, 9 | 20K product FlashList | Device profiling |

---

## Section 9: Accessibility

| Requirement | Phase | Files | Coverage |
|-------------|-------|-------|----------|
| accessibilityRole | 3 | All interactive core components | Component tests |
| accessibilityLabel | 3, 4, 5, 6 | All interactive screen components | Component tests |
| Minimum touch target (44×44) | 3 | Button, all pressables | Visual verification |
| accessibilityLiveRegion | 3 | Error messages, OfflineBanner, Toast | Accessibility audit |
| Focus order | 3, 4, 5, 6 | All screen tab orders | Manual screen reader test |

---

## Section 10: Testing

| Requirement | Phase | Files | Coverage Target |
|-------------|-------|-------|----------------|
| Repository tests | 10 | `*Repository.test.ts` (3 files) | 90% |
| Store tests | 10 | `*Store.test.ts` (5 files) | 95% |
| Hook tests | 10 | `use*.test.ts` (10 files) | 80% |
| Utility tests | 10 | `formatters.test.ts`, `validators.test.ts` | 100% |
| Integration tests | 10 | DB migration + queue drain tests | 90% |
| Detox E2E | 10 | `*.e2e.ts` (3 files, 10 scenarios) | Critical flows |

---

## Section 11: Documentation

| Requirement | Phase | File |
|-------------|-------|------|
| README | 11 | `README.md` |
| Architecture doc | 11 | `docs/architecture.md` |
| Folder structure | 11 | `docs/folder-structure.md` |
| Offline strategy | 11 | `docs/offline-strategy.md` |
| State management | 11 | `docs/state-management.md` |
| Trade-offs | 11 | `docs/trade-offs.md` |
| Future improvements | 11 | `docs/future-improvements.md` |

---

## Completion Tracker

```
Architecture Design
☐ Phase 1 complete (initialization)
☐ Phase 2 complete (infrastructure)
☐ Architecture verified against ADD

Consultation Module
☐ Phase 4 complete
☐ Doctor listing renders 5000 items
☐ Booking online works
☐ Booking offline queues and syncs
☐ Conflict detection implemented
☐ Expired slot detection implemented

Shop Module
☐ Phase 5 complete
☐ Product listing renders 20000 items
☐ Search via FTS5 works
☐ Cart persists across restarts
☐ Offline order queues and syncs
☐ Wishlist toggle works

Health Records Module
☐ Phase 6 complete
☐ 10000 records in timeline
☐ Month/year grouping works
☐ Tags and FTS5 search work
☐ Image and PDF preview work
☐ Document upload queued offline

Offline Queue
☐ Phase 7 complete
☐ Queue persists across app kill
☐ FIFO drain order verified
☐ Failed items don't block queue
☐ Delta sync reduces payload
☐ Conflict resolution LWW verified

Push Notifications
☐ Phase 8 complete (notifications)
☐ Foreground notification shown as toast
☐ Background tap navigates correctly
☐ Booking reminder handled
☐ Medicine reminder handled

Biometric Authentication
☐ Phase 8 complete (biometrics)
☐ Face ID / Fingerprint works
☐ 2-failure PIN fallback works
☐ Enroll flow complete
☐ App launch gate complete

Performance
☐ Phase 9 complete
☐ 60fps on 20K list (device verified)
☐ 0 unnecessary re-renders (profiler)
☐ SQLite indexes used (EXPLAIN verified)
☐ Bundle size < 8MB

Accessibility
☐ Phase 3 (components) accessible
☐ Phases 4–6 (screens) accessible
☐ 44×44 touch targets verified
☐ Screen reader tested (manual)

Testing
☐ Phase 10 complete
☐ 80%+ Jest coverage
☐ All unit tests pass
☐ All E2E tests pass (Android)
☐ All E2E tests pass (iOS)
☐ No flaky tests (3 runs)

Documentation
☐ Phase 11 complete
☐ README setup verified
☐ All 10 docs/ files written
☐ Offline strategy diagrams included
☐ All 8 ADRs referenced in trade-offs
```

---

*End of Implementation Roadmap and Gemini Execution Guide*  
*Total Estimated Development Time: 33–45 developer-days*  
*Recommended Team: 3 Senior Engineers + 1 QA Engineer*  
*Sprint Plan: 11 phases across 6 two-week sprints*
