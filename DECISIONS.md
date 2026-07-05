# DECISIONS.md

Records decisions made during implementation that are **not** explicitly defined in `architecture_design_document.md`. Updated whenever a new such decision is made.

---

### 2026-07-05 — Sprint: Process/Planning

**Decision:** Expand `implementation_roadmap.md`'s Phases 3–11 into ~35 explicit micro-sprints (3.1–11.1, per the breakdown in `PROJECT_STATUS.md`) instead of the roadmap's stated cadence of "11 phases across 6 two-week sprints."

**Reason:** Shop and Consultation are the largest bounded contexts in the assignment. Finer-grained sprints give a review/approval checkpoint after each cohesive slice of work (e.g. "Doctor List" separate from "Booking") instead of approving an entire module at once.

**Alternatives considered:** Keep the original 6-sprint cadence and review only at phase boundaries — rejected because it would bundle unrelated screens/features into a single approval gate, making review slower and increasing the blast radius of any one sprint.

**Impact:** No change to architecture, scope, or the ADD. Purely an execution-granularity change. `PROJECT_STATUS.md` is the source of truth for the current sprint list and status.

---

### 2026-07-05 — Sprint 3.2 (Shared UI Components)

**Decision:** Implement the "Typography" component (per sprint instruction naming) inside the ADD-mandated `src/core/components/Text/` folder, rather than creating a new `Typography/` folder.

**Reason:** `architecture_design_document.md` §3 locks the folder name as `Text/`. The sprint instruction asked for a component named `Typography`. Renaming/adding the folder would be an architecture change; naming the exported component `Typography` while keeping the folder `Text/` satisfies both constraints.

**Alternatives considered:** (a) Rename the folder to `Typography/` — rejected, violates the locked folder structure. (b) Export the component as `Text` instead of `Typography` — rejected, contradicts the explicit sprint instruction.

**Impact:** `@/core/components/Text` exports `Typography`/`TypographyProps`; the top-level `core/components/index.ts` barrel re-exports both under those names. Future sprints should import `Typography` from `@/core/components`, not `Text`.

---

### 2026-07-05 — Sprint 3.2 (Shared UI Components)

**Decision:** Add `IconButton` and `SearchBar` as new shared components, beyond the component set listed in ADD §13 and the original Phase 3 roadmap spec.

**Reason:** The sprint instruction explicitly requested both. They're also natural companions to existing spec'd components (`Button`'s `leftIcon`/`rightIcon` imply icon-only buttons exist somewhere; every module's roadmap spec calls for a per-module search input that this generalizes). The roadmap itself already extends the ADD's original component table in Phase 3 (Modal, Toast, LoadingOverlay, Divider weren't in the ADD's §13 table either), establishing precedent that the shared component set grows during Phase 3.

**Alternatives considered:** Build search inputs as module-specific components only (as the Phase 4/5 specs literally describe `SearchInput.tsx`/`ProductSearchInput.tsx`) — rejected because it would duplicate the same debounced-search-with-clear-button UI three times across modules, violating "no duplicated business logic"/reuse guidance. `SearchBar` here is intentionally domain-agnostic (no FTS5, no debounce) so each module still owns its own search behavior on top of it.

**Impact:** `SearchBar` has no built-in debounce; that will be added via a `useDebounce` hook in a later core-hooks sprint and composed by each module, not baked into the shared component.

---

### 2026-07-05 — Sprint 3.2 (Shared UI Components)

**Decision:** `Input`'s label renders as a static label above the field, not the animated floating label described in ADD §13.

**Reason:** No animation library decision has been made yet (`Animated` core API vs. `react-native-reanimated`, which isn't in `package.json`). Per the roadmap's own instruction to "implement the conservative/simpler interpretation and flag it" when a spec is ambiguous about implementation detail, a static label avoids committing to an animation approach prematurely.

**Alternatives considered:** Implement with RN's core `Animated` API now — deferred rather than rejected; revisit once a broader animation strategy is needed (e.g. for `Modal`/`Toast` in Sprint 3.4/3.3, which do need animation).

**Impact:** `Input` behaves correctly but doesn't visually match the ADD's floating-label description yet. Revisit if/when an animation primitive is introduced.

---

### 2026-07-05 — Sprint 3.2 (Shared UI Components)

**Decision:** In `Avatar.tsx`, cast `FastImage`'s `style` prop via `as unknown as ComponentProps<typeof FastImage>['style']` and pass `testID` through a conditional spread (`{...(testID ? {testID} : null)}`) instead of forwarding it directly.

**Reason:** `react-native-fast-image`'s bundled type definitions declare `style`/`testID` without the `| undefined` that RN's own current types use, so they don't line up with the project's `exactOptionalPropertyTypes: true` when values are optionally `undefined`. This is a third-party typing gap, not a bug in our code.

**Alternatives considered:** (a) Turn off `exactOptionalPropertyTypes` — rejected, it's a locked `tsconfig.json` setting from Phase 1 (`rules.md`: never modify architecture). (b) Use `any` for the style prop — rejected, ESLint's `no-explicit-any` is a hard rule. (c) Remove the stale `@types/react-native` devDependency, which may be contributing to the mismatch — deferred, logged as technical debt in `PROJECT_STATUS.md` since removing a dependency is a larger tooling change than this component sprint's scope.

**Impact:** Workaround is local to `Avatar.tsx`. If the same FastImage/exactOptionalPropertyTypes friction recurs in a later sprint, revisit whether to fix it at the dependency level instead of per-callsite.

---

### 2026-07-05 — Sprint 3.3 (Feedback Components)

**Decision:** `ErrorState` is implemented as a thin wrapper around `EmptyState` (adds a `tone` prop to `EmptyState` rather than duplicating its centered-layout/title/subtitle/action rendering).

**Reason:** ADD §16.2 describes error state as something the screen layer renders in JSX from `useQuery.error`, but doesn't specify it as a distinct component from `EmptyState` — both are "centered icon + title + subtitle + optional CTA" layouts. Building `ErrorState` from scratch would duplicate that layout logic, which `rules.md` explicitly forbids ("No duplicated business logic").

**Alternatives considered:** Independent `ErrorState` component with its own styles file — rejected as needless duplication of `EmptyState`'s layout.

**Impact:** `EmptyState` gained a `tone?: 'neutral' | 'error'` prop (additive, default `'neutral'`, no change to existing callers). `ErrorState` has no styles file of its own since it contributes no new layout rules.

---

### 2026-07-05 — Sprint 3.3 (Feedback Components)

**Decision:** Mount `<ToastHost />` inside `ThemeProvider` in `src/app/AppProviders.tsx`, and implement `LoadingOverlay` using React Native's built-in `Modal` rather than a hand-rolled absolutely-positioned `View`.

**Reason:** A toast API with nothing rendering it is a placeholder implementation (explicitly disallowed this sprint). `ToastHost` needs to be mounted once near the app root to actually display queued toasts. RN's native `Modal` reliably covers the full screen and blocks touches/back-button underneath without re-implementing that logic, and doesn't depend on the custom "Modal System" component that's explicitly deferred to Sprint 3.4.

**Alternatives considered:** (a) Leave `ToastHost` unmounted for a future sprint to wire up — rejected, would make Toast a non-functional placeholder. (b) Build `LoadingOverlay` on top of the Sprint 3.4 `Modal` component — rejected, would create a forward dependency on a component that doesn't exist yet, out of this sprint's declared scope.

**Impact:** `AppProviders.tsx` (a Phase 2 file) gained one additive line (`<ToastHost />` after `{children}`); provider nesting order and existing behavior are unchanged. `LoadingOverlay` will very likely be revisited in Sprint 3.4 to check for any styling consistency needed with the new Modal system, but its public API (`visible`, `message`, `testID`) shouldn't need to change.

---

### 2026-07-05 — Pre-Sprint-4 Architectural Review

**Decision:** Before starting Sprint 3.4 / feature modules, reviewed everything built in Sprints 1.1–3.3 (folder structure, reusability, theme system, design tokens, accessibility, performance, type safety, component API consistency) and fixed four issues found:

1. `MIN_TOUCH_TARGET = 44` was independently redeclared in `Button.styles.ts`, `Input.styles.ts`, and `SearchBar.styles.ts` — extracted to a single `export const MIN_TOUCH_TARGET = 44` in `core/theme/spacing.ts` (re-exported from `@/core/theme`), and `IconButton.styles.ts`'s `md` size now references it instead of a coincidentally-equal literal `44`.
2. `Toast` set `accessibilityLiveRegion="polite"` for every toast type, including `error` — ADD's accessibility guidance requires error messages to use `"assertive"`. Now branches on `type === 'error'`.
3. `Skeleton`'s `circle` variant derived `height` from `width` unconditionally, which breaks if a caller passes a percentage string (e.g. `width="100%"`) instead of a number — a circle needs equal numeric width/height. Now only derives height from width when `width` is a `number`, otherwise falls back to the explicit `height` prop.
4. `IconButton`'s `accessibilityState` was missing `busy: loading`, unlike `Button`'s equivalent state object — added for consistency.

Also added optional `icon`/`clearIcon` override props to `SearchBar` and an optional `icon` override to `ErrorState`, since both currently default to Unicode glyph characters rather than vector icons (flagged as tech debt, not blocking — see `PROJECT_STATUS.md`).

**Reason:** Per user instruction: "It's much easier to refine the shared foundation now than after dozens of feature screens depend on it." All four bugs are exactly the kind of thing that gets copy-pasted into feature-module code once screens start consuming these components, multiplying the cost of the eventual fix.

**Alternatives considered:** Leave the duplication/bugs and fix opportunistically later — rejected per the explicit instruction to harden the foundation now, before Phase 4 creates dozens of new call sites.

**Impact:** No public API changes except the two new optional icon-override props (additive, non-breaking). `npm run lint` and `npx tsc --noEmit` both pass after the refactor.

---

### 2026-07-05 — Sprint 3.4 (Modal & Overlay System)

**Decision:** Build only one animated, keyboard-safe, accessible base `Modal` (native RN `Modal` + custom `Animated` slide/fade), and make `BottomSheet`, `ConfirmationDialog`, `AlertDialog`, and `ActionSheet` all compose it rather than each re-implementing the backdrop/animation/keyboard-avoidance logic. Do **not** build a separate Portal component.

**Reason:** `rules.md` mandates no duplicated logic — the backdrop fade, spring slide-up, keyboard-avoidance, and safe-area handling are identical across all five requested overlay types, so they belong in exactly one place. On the Portal question specifically: RN's native `Modal` already renders in its own top-level native layer (true OS-level portal behavior on both iOS and Android) — a JS-level Portal/Context mechanism is what teams need when they _avoid_ native `Modal` (e.g., for custom in-tree overlays like our `Toast`, which intentionally does not use native `Modal`). Since every Sprint 3.4 component is fundamentally a native-`Modal`-backed sheet/dialog, no additional portal mechanism is architecturally required.

**Alternatives considered:** (a) Give each of the five components its own independent implementation — rejected, direct violation of "no duplicated logic" and would multiply the exactOptionalPropertyTypes/animation bugs fixed in the pre-Sprint-4 review five times over. (b) Build a custom `Portal`/`PortalHost` (context-based render-elsewhere mechanism, the pattern libraries like `react-native-portalize` use) — rejected as unnecessary: nothing in this sprint needs to render into an arbitrary non-Modal location, and adding one now would be speculative infrastructure with no consumer.

**Impact:** `BottomSheet`, `ConfirmationDialog`, `AlertDialog`, and `ActionSheet` all accept (or extend) `ModalProps` and share its animation/keyboard/backdrop behavior automatically. `Modal`'s body is wrapped in a `ScrollView` (`keyboardShouldPersistTaps="handled"`) so that content taller than the sheet's `maxHeight` — expected for the explicitly-named future consumers "Filters" and "Product details" — scrolls instead of clipping; this required no extra prop, it's unconditional and harmless for short dialog content. If a genuine non-Modal portal need appears later (e.g., an anchored inline tooltip/popover), revisit building a dedicated `Portal` then, informed by that concrete use case rather than speculatively now.

---

### 2026-07-05 — Sprint 3.4 (Modal & Overlay System)

**Decision:** Standardize on widening the prop type to `prop?: T | undefined` (rather than conditional-spreading at call sites) as the default fix for the recurring `exactOptionalPropertyTypes` friction, for props on components explicitly designed to be composed/wrapped by others.

**Reason:** This exact TypeScript error (see Sprint 3.3's `DECISIONS.md` entry and `PROJECT_STATUS.md` tech debt) recurred in `ConfirmationDialog`, `AlertDialog`, and `ActionSheet` — all forwarding an optional `testID`/`title` into `ModalProps`/`ActionRowProps`. Widening the type once at the shared/composable component (`ModalProps.testID`, `ModalProps.title`, `ActionRowProps.testID`) fixes every current and future call site in one place, versus repeating a conditional-spread workaround at every consumer.

**Alternatives considered:** Keep using conditional spreads (`{...(x ? {prop: x} : null)}`) at each of the three new call sites — rejected as needless repetition once a prop is forwarded by more than one or two consumers; that approach remains fine for genuinely one-off cases (kept as-is in `Avatar`/`ErrorState`).

**Impact:** `ModalProps.title`/`testID` and `ActionSheet`'s internal `ActionRowProps.testID` are now typed `T | undefined` explicitly. No behavior change, purely a type-level fix. `PROJECT_STATUS.md`'s tech-debt entry updated to record this as the chosen convention going forward.

---

### 2026-07-05 — Mock Data Generation Infrastructure

**Decision:** Add a new `src/shared/mocks/` folder (not present in the ADD's §3 folder tree) containing `faker.ts`, `doctor.generator.ts`, `product.generator.ts`, `record.generator.ts`, `seed.ts`. Each generator defines its **own local** `Mock*`-prefixed types (`MockDoctor`, `MockProduct`, `MockHealthRecord`, etc.) rather than importing `Doctor`/`Product`/`HealthRecord` from the consultation/shop/health modules' `types/` files. IDs are deterministic zero-padded sequential strings (e.g. `doctor-000001`), not random UUIDs.

**Reason:** The module `types/` files are still empty stubs (Phase 4–6 work) — there is nothing to import from yet, and `shared` importing from `modules` would invert the intended dependency direction anyway (`Module → Core/Shared`, not the reverse). Sequential IDs guarantee uniqueness by construction (no collision probability to reason about) for 5000/20000/10000-item collections, which is a stronger guarantee than a randomly-generated ID scheme; `assertUniqueIds()` additionally verifies this at generation time as a hard runtime check rather than an assumption.

**Alternatives considered:** (a) Import types from the module `types/` files — impossible right now, they're empty. (b) Use the `uuid` package (already a dependency) for IDs — rejected for mock data specifically, since it would require seeding its RNG source to stay deterministic, adding complexity for no real benefit over simple, debuggable sequential IDs at this stage. (c) Wait until Phase 4–6 to build mocks alongside each module — rejected per explicit instruction to build all mock infrastructure now, ahead of Sprint 4, so every future feature sprint already has realistic data to work against.

**Impact:** When Phase 4/5/6 define the real `Doctor`/`Product`/`HealthRecord` interfaces, the mock `Mock*` types should be reconciled with (or replaced by) the real ones — likely by having the real repository's mock-API layer import and adapt these generators rather than duplicating field lists. Flagged in `PROJECT_STATUS.md` as work to revisit when each module's domain layer is built (starting with Sprint 4.1). Verified before considering this done: correct counts at scale (5000/20000/10000/4000), ~0.7s total generation time, zero duplicate IDs, and identical output across two runs of the same seed.

---

### 2026-07-05 — Sprint Plan Revision (Consultation Module Breakdown)

**Decision:** Split the previously-planned "4.1 Doctor List" sprint into two: **4.1 Doctor Domain** (types, repository, mock API, search/filter/pagination/sort engines, slot-availability logic — no UI at all) and **4.2 Doctor List UI** (screen + FlashList + states, consuming 4.1's repository). Also merged the previously-separate "Consultation Search" and "Consultation Filters" sprints into one **4.3 Consultation Search + Filters** sprint, since list search and list filtering are the same UI surface (the `FilterBar`/`SearchInput` on `DoctorListScreen`) backed by the same repository query, not two independent responsibilities.

**Reason:** User instruction, with the rationale that a UI sprint depending on an unbuilt repository invites either blocking or throwaway inline data-fetching code; separating repository-layer work first means the UI sprint has a real, already-tested data source (including the mock API) to consume. Every sprint should have exactly one responsibility.

**Alternatives considered:** Keep the original single "Doctor List" sprint covering both repository and UI — rejected per explicit instruction; it conflates two different kinds of work (headless data-layer logic vs. rendered, profiled UI) that have different acceptance criteria and different ways of "being done."

**Impact:** `PROJECT_STATUS.md`'s sprint table renumbered: 4.1 Doctor Domain, 4.2 Doctor List UI, 4.3 Search + Filters, 4.4 Doctor Details, 4.5 Booking Engine, 4.6 Upcoming Appointments, 4.7 Cancel Appointment, 4.8 Consultation Offline Queue — same total sprint count as before (8), just regrouped. No change to Shop/Health module breakdowns.

---

### 2026-07-05 — Sprint 4.1 (Doctor Domain)

**Decision:** Fix the migration runner's `toStatements()` (`src/infrastructure/database/db.ts`) to correctly treat `CREATE TRIGGER ... BEGIN ... END;` blocks as one statement, instead of naively splitting on every `;`.

**Reason:** Sprint 4.1 needs FTS5 doctor search (an explicit deliverable), which per ADD §21.3's own pattern requires triggers (`doctors_ai`/`doctors_ad`/`doctors_au`) to keep the FTS5 index in sync with the `doctors` table. Those triggers contain semicolons _inside_ their `BEGIN...END` body. The existing splitter (built in Phase 2, before any migration needed a trigger) would have chopped each trigger into two invalid fragments (an unterminated `CREATE TRIGGER...BEGIN INSERT...` and a dangling `END`), silently breaking every future migration that adds a trigger — not just this one.

**Alternatives considered:** (a) Avoid triggers entirely and repopulate the FTS5 table manually after every write in application code — rejected, more error-prone (easy to forget one write path) and contradicts ADD §21.3's own trigger-based design. (b) Leave the bug and hand-split this one migration's SQL differently — rejected, doesn't fix the root cause for Phase 5/6's `products_fts`/`health_records_fts` triggers, which will hit the exact same bug.

**Impact:** `toStatements()` now tracks BEGIN/END balance across semicolon-split fragments and re-joins them until balanced. Verified directly (not just by inference): ran the parser against the actual updated `MIGRATION_001` string and confirmed 16 statements produced, each trigger kept intact as one statement, zero unbalanced fragments. Existing non-trigger statements in all three migrations are unaffected (no BEGIN/END keywords, so behavior is identical to before). Could not verify the migration executes correctly against real `op-sqlite` in this environment (it's a native module, no device/emulator available here) — flag for manual verification on first real app run.

---

### 2026-07-05 — Sprint 4.1 (Doctor Domain)

**Decision:** Add only `core/utils/pagination.ts` (`Pagination`, `PagedResult<T>`, per ADD §12.2) and `core/utils/constants.ts` (just `PAGE_SIZE = 50`) — not the full `core/utils`/`core/hooks` set the original Phase 3 roadmap specifies (formatters, validators, uuid, useDebounce, useNetworkStatus, usePagination, useAppState, useKeyboard).

**Reason:** Discovered while starting Sprint 4.1 that Sprints 3.1–3.4 never actually covered `core/utils`/`core/hooks` (they were part of the original Phase 3 roadmap spec but got dropped when Phase 3 was split into Theme/Shared-UI/Feedback/Modal micro-sprints — none of those four explicitly claimed utils/hooks). `Pagination`/`PagedResult` are a hard, direct prerequisite for this sprint's explicit "Pagination" deliverable and are fully specified already in the ADD, so adding just those two files is a justified, narrowly-scoped fix rather than scope creep. The rest (`useDebounce`, etc.) aren't needed until later sprints (`useDebounce` first needed by Sprint 4.3) and building them now without a concrete consumer would be speculative.

**Alternatives considered:** (a) Build the entire `core/utils`/`core/hooks` set now to close the gap fully — rejected as scope creep beyond Sprint 4.1's explicit instruction list, and several of those pieces (`useKeyboard`, `useAppState`) have no consumer yet to validate their shape against. (b) Inline pagination types directly in the consultation module instead of `core/utils` — rejected, ADD §12.2 explicitly places these in `core/utils/pagination.ts` as a cross-module shared type, and Shop/Health will need the identical shape.

**Impact:** Logged as technical debt in `PROJECT_STATUS.md` with a recommendation to schedule a dedicated "Core Utils & Hooks" sprint before Sprint 4.3 needs `useDebounce`.

---

### 2026-07-05 — Sprint 4.1 (Doctor Domain)

**Decision:** `ConsultationRepository`'s constructor takes only `(local, remote)`, omitting the `queue`/`network` dependencies from ADD §6.3's illustrated 4-argument constructor. `networkStatus` is imported directly as a singleton inside `ConsultationRepository`/used via its own module rather than injected. Reviews are stored with both `user_id` (nullable) and a denormalized `user_name` column, even though the ADD's ERD (§11) only lists `user_id` for the `reviews` table.

**Reason:** No write path exists yet in Sprint 4.1 (booking is Sprint 4.5), so there's nothing for a `SyncQueue` dependency to do — injecting it now would be an unused constructor parameter. `networkStatus` (built in Phase 2) is already a plain singleton with no per-instance state, so injecting it doesn't buy testability that mocking the singleton wouldn't already provide equally well at this stage. On reviews: there is no Users/patients module or table anywhere in this codebase (only `AuthService`/`TokenManager` handle auth tokens, not a queryable Users table), so a bare `user_id` FK with no way to resolve a display name would make reviews useless to render later; denormalizing `user_name` at write time is exactly the pattern ADD's own ADR-007 describes ("data that is shared is denormalized at write time").

**Alternatives considered:** (a) Match ADD §6.3's constructor exactly with a stub/no-op `SyncQueue` — rejected, would be a placeholder implementation of a dependency nothing calls. (b) Store only `user_id` per the ERD, with no display name — rejected, unusable without a Users table that doesn't exist in this project's scope.

**Impact:** `ConsultationRepository`'s constructor will need a third `queue` parameter added in Sprint 4.5 when `bookAppointment`/`cancelAppointment` are implemented — flagged in `PROJECT_STATUS.md`. The `reviews` table's extra `user_name` column is additive and doesn't conflict with the ERD's `user_id` FK; if a real Users table is ever added, `user_name` can be dropped in favor of a join without a breaking schema change (the column would just become redundant, not incorrect).

---

### 2026-07-06 — Development Query Inspection System

**Decision:** Add a new `src/devtools/` folder (not in the ADD's §3 tree, same category of addition as `shared/mocks/`) with a hand-built React Query cache inspector, rather than adopting `@tanstack/react-query-devtools` (the official devtools package) or a third-party alternative. Import it in `AppProviders.tsx` via a relative path (`../devtools`), not a new `@/devtools` alias — adding a new top-level alias would itself be an architecture change (the ADD/`rules.md` lock the alias set to `@/app`, `@/core`, `@/infra`, `@/modules`, `@/shared`).

**Reason:** `@tanstack/react-query-devtools`'s React Native support is limited/unofficial (it's built for DOM/web rendering) and isn't in `package.json`; adding a new dependency wasn't requested and the user's own requirements (BottomSheet-based UI reusing Sprint 3.4's component, specific stats layout, specific actions) describe a custom-built tool anyway. Building it directly on `@tanstack/react-query`'s public `Query`/`QueryCache`/`QueryClient` APIs (`getQueryCache().getAll()`, `.subscribe()`, `.get(hash)`, `invalidateQueries`/`refetchQueries`/`removeQueries`) keeps the dependency footprint at zero and the UI fully consistent with the rest of the design system.

**Alternatives considered:** (a) `@tanstack/react-query-devtools` — rejected, no first-class React Native support and not an existing dependency. (b) A new `@/devtools` path alias — rejected as an unrequested architecture change; a relative import achieves the same result without touching the four alias-config files.

**Impact:** `QueryInspectorProvider` is the only integration point (`AppProviders.tsx`, one additive line). In production (`__DEV__` false) it renders `{children}` and nothing else — verified by reading the code path, not by building a release binary (no device/emulator available in this environment to confirm at runtime).

---

### 2026-07-06 — Doctor Domain Performance Audit (pre-Sprint-4.2)

**Decision:** After reviewing the repository, both data sources, the SQLite schema, and the search/pagination/sort/filter logic, apply exactly one change (parallelize `getDoctors`'s COUNT and SELECT queries via `Promise.all`) and explicitly leave everything else as-is — no new indexes, no pagination-strategy change.

**Reason:** At 5000 doctors, SQLite can fully scan the table (with a handful of numeric/string comparisons per row) in well under a millisecond regardless of which columns are indexed — this is simply too small a row count for missing indexes on `consultation_fee`/`is_available`, or for OFFSET-vs-cursor pagination (ADD's ADR-004 prefers cursors specifically to avoid scanning-and-discarding rows at _large_ offsets), to produce a measurable difference. The `Promise.all` change is different in kind: it removes one sequential native-bridge round-trip (a fixed per-call cost independent of row count), which is a real, if small, latency win with zero behavior change and zero risk.

**Alternatives considered:** (a) Add indexes on `consultation_fee` and `is_available` now, proactively — rejected per the explicit instruction to suggest improvements only where material at 5000 rows; these would matter at a much larger scale (tens of thousands+ of rows) but not here. (b) Switch to cursor-based pagination to match ADR-004 — rejected for the same reason; the mismatch is a documented-architecture inconsistency worth knowing about, but fixing it now would be speculative optimization, not a response to an observed or provable bottleneck.

**Impact:** No schema changes, no new migration. If the doctor dataset ever grows an order of magnitude (or delta-sync in Phase 7 needs true cursor semantics for incremental fetch), revisit both deferred items then — they're the right fix at a different scale, just not this one. Logged in `PROJECT_STATUS.md` as a completed audit with no material findings, rather than silently doing nothing.

---

### 2026-07-06 — Sprint 4.2 (Doctor List UI)

**Decision:** Extend `Card` (a Sprint 3.2 component) with an optional `accessibilityLabel` prop, and have `DoctorCard` set one descriptive label on the outer `Card` rather than adding a second `accessibilityRole="button"` on an inner `View`.

**Reason:** `Card` already sets `accessibilityRole="button"` on its own `Pressable` when `onPress` is supplied. The roadmap's DoctorCard spec calls for both `accessibilityRole="button"` and a descriptive `accessibilityLabel` — without extending `Card`, the only way to satisfy the label requirement would have been a second, nested `accessibilityRole="button"` element, which screen readers would announce confusingly (two buttons for what's visually and functionally one tappable card).

**Alternatives considered:** (a) Nest a nested `accessibilityRole="button"` View with the label inside — rejected, produces confusing double-button screen-reader announcements. (b) Don't extend `Card`; skip the descriptive label and let the screen reader read the card's raw text content — rejected, materially worse accessibility (reads as a jumble of separate text nodes rather than one coherent sentence).

**Impact:** `CardProps` gained one optional prop (additive, non-breaking — no existing `Card` usage passes or needs it). Same extend-when-genuinely-needed pattern already used for `SearchBar`/`ErrorState`'s icon overrides and `EmptyState`'s `tone` prop.

---

### 2026-07-06 — Sprint 4.2 (Doctor List UI)

**Decision:** `DoctorListScreen`'s card `onPress` is wired to a module-level no-op (`noopDoctorPress`) rather than left unwired, and the screen is built but not registered in any navigator.

**Reason:** The roadmap's `DoctorCard` spec always takes an `onPress` prop and is always tappable (`accessibilityRole="button"`) — that's a fixed part of the component contract, not something to make conditional. But Sprint 4.2 is explicitly "UI only," and `DoctorDetailScreen`/navigation don't exist yet (Sprint 4.4). A stable, explicit no-op keeps the component's real contract (always pressable, matches spec) while being honest that there's nowhere to navigate yet — better than making `onPress` optional on the component (which would contradict the spec) or fabricating a fake destination.

**Alternatives considered:** (a) Make `DoctorCardProps.onPress` optional and omit it in the screen — rejected, deviates from the documented component contract for no real benefit. (b) Wire up `ConsultationNavigator`/`AppNavigator` now so the screen is actually reachable — rejected as out of this sprint's declared scope ("Implement ONLY the Doctor Listing screen"); no navigator sprint has been scheduled yet for Consultation.

**Impact:** Logged as technical debt in `PROJECT_STATUS.md`: tapping a doctor card currently does nothing, and nothing in the app currently mounts `DoctorListScreen` at all. Both are expected to resolve once Sprint 4.4 (Doctor Details) needs real navigation between the two screens.

---

### 2026-07-06 — Sprint 4.2 (Doctor List UI)

**Decision:** Report Sprint 4.2's requested performance measurements (initial render time, memory usage, number of re-renders) as code-level reasoning in `PERFORMANCE.md`, explicitly labeled as not measured on a real device, rather than providing specific millisecond/megabyte figures.

**Reason:** This environment has no React Native emulator or physical device — there is no way to actually run the app and capture real Profiler/Flipper output. Inventing plausible-sounding numbers would be more misleading than useful; per this project's own standing instruction to say explicitly when UI/performance can't be verified rather than claiming success.

**Alternatives considered:** Provide estimated/plausible numbers anyway (e.g., "~450ms initial render, ~40MB") — rejected, these would be fabricated and could be mistaken for real measurements when making later decisions.

**Impact:** `PERFORMANCE.md`'s Sprint 4.2 entry documents what's structurally true (memoization boundaries, virtualization, stable references) instead of measured metrics, and flags that real on-device profiling is still needed. `PROJECT_STATUS.md`'s Technical Debt section carries the same flag so it isn't lost.

---

### 2026-07-06 — DoctorListScreen UX Review (pre-4.3)

**Decision:** Fixed four issues found reviewing spacing/typography/touch-targets/accessibility/states/scrolling/FlashList usage: (1) centered the error/offline/empty states (`stateContainer` alignItems/justifyContent + FlashList `contentContainerStyle` `flexGrow: 1`); (2) collapsed ~18 redundant "Loading" screen-reader announcements from the skeleton list down to one; (3) added pressed-state opacity feedback to the shared `Card` component; (4) gave the offline state a distinct icon from the generic-error state.

**Reason:** All four are real, user-facing defects, not style preferences: (1) and (2) are the kind of thing that looks fine to a sighted developer glancing at code but is measurably broken for the actual user experience (a top-anchored error screen, or a screen reader user hearing "Loading" 18 times); (3) affects every future card-based screen, not just this one, so fixing it at the `Card` level now is cheaper than fixing it N times later; (4) is a small, cheap clarity improvement given `ErrorState` already supported an `icon` override from the Sprint 3.3 review.

**Alternatives considered:** Fix the empty-state centering by adding `flex: 1` directly to `EmptyState`'s own container instead of the screen's wrapper — rejected, would change behavior for every other (non-full-screen) use of `EmptyState`/`ErrorState` project-wide, a much bigger blast radius than fixing it where the screen composes the layout.

**Impact:** `Card.tsx`/`Card.styles.ts` (Sprint 3.2) gained a `pressed` style — additive, no API change. `DoctorListScreen.styles.ts` and `DoctorListScreen.tsx`'s loading branch changed; no other screens were touched. Considered but not implemented: a persistent `OfflineBanner` (real value, but a new shared component + app-wide `NetInfo` wiring, not a targeted screen fix) and custom pull-to-refresh spinner theming (FlashList exposes no `RefreshControl` color prop at all — checked the type defs — so fixing this would mean dropping FlashList's built-in refresh handling entirely).

---

### 2026-07-06 — Second Sprint Plan Revision (Consultation 4.3–4.10)

**Decision:** Split the Consultation module's remaining work from 6 sprints (4.3 Search+Filters, 4.4 Details, 4.5 Booking, 4.6 Upcoming, 4.7 Cancel, 4.8 Offline Queue) into 8 (4.3 Search Engine, 4.4 Filters, 4.5 Doctor Details, 4.6 Available Slots, 4.7 Booking Flow, 4.8 Upcoming Consultation, 4.9 Cancel Booking, 4.10 Offline Queue).

**Reason:** User instruction, with the stated rationale that smaller sprints produce cleaner code — consistent with the first roadmap revision's same underlying principle (one responsibility per sprint) applied more granularly, specifically splitting Search from Filters (different data/UI concerns: text search vs. structured filter controls) and Booking from Available Slots (slot _display_ vs. the booking _mutation flow_).

**Alternatives considered:** Keep the coarser 6-sprint grouping — rejected per explicit instruction.

**Impact:** `PROJECT_STATUS.md`'s sprint table now has 10 Consultation rows (4.1–4.10) instead of 8; overall sprint-plan total moved from ~39 to ~41. No change to Shop/Health breakdowns, no architecture impact.

---

### 2026-07-06 — Sprint 4.3 (Doctor Search Engine)

**Decision:** `ConsultationLocalDataSource.getSearchSuggestions` queries local SQLite only, with no remote fallback (unlike `getDoctors`/`getDoctorById`/etc., which all fall back to the mock API on cache miss).

**Reason:** Suggestions are an ephemeral, best-effort typeahead affordance, not the primary search result (the main `useDoctors(searchQuery)` path already has full cache-first + remote-fallback behavior via the existing repository). Adding remote fallback to suggestions would mean either extending `consultationApi`/`ConsultationRemoteDataSource` with a new endpoint solely for a lightweight UI nicety, or reusing the full `getDoctors` remote call just to extract names — both add real complexity for a feature that degrades gracefully to "no suggestions yet" instead.

**Alternatives considered:** Add a matching `getSearchSuggestions` to `consultationApi`/`ConsultationRemoteDataSource`/`ConsultationRepository`'s cache-first orchestration — rejected as disproportionate complexity for a nice-to-have; revisit only if product feedback says empty suggestions on a cold cache is a real problem.

**Impact:** On a fresh install, before `DoctorListScreen` has loaded at least once, the suggestions dropdown will be empty even for queries that would match doctors remotely. Self-resolves automatically once the main list has loaded once (local cache populated). Logged in `PROJECT_STATUS.md`.

---

### 2026-07-06 — Sprint 4.3 (Doctor Search Engine)

**Decision:** `HighlightedText` composes the existing `Typography` component for its base text styling (variant/color/weight/numberOfLines) and only adds inline-styled nested `<Text>` spans for the matched substring, rather than reimplementing text styling from scratch or extending `Typography` itself to support multi-segment styling.

**Reason:** `rules.md` mandates no duplicated logic — `Typography` already correctly resolves theme typography tokens, default colors, and weight mapping; reimplementing that in a new component would duplicate it. React Native natively supports nesting `<Text>` inside `<Text>` with per-segment style overrides while remaining one continuous readable/accessible text flow, so wrapping `Typography`'s children with a mix of plain strings and styled `<Text>` spans is a well-supported pattern, not a hack.

**Alternatives considered:** Extend `Typography` itself to accept a `segments` prop for multi-color text — rejected as a bigger, more invasive change to a widely-used shared component for a need only one feature (search highlighting) currently has.

**Impact:** `Typography`'s `color`/`weight`/`numberOfLines` props were widened to explicitly include `| undefined` (the same `exactOptionalPropertyTypes` fix pattern as `ModalProps`) since `HighlightedText` forwards them optionally. No behavior change for existing `Typography` consumers.

---

### 2026-07-06 — Sprint 4.3 (Doctor Search Engine)

**Decision:** Extend `SearchBar` (Sprint 3.2) with optional `onFocus`/`onBlur` props, forwarded to its internal `TextInput`. Store recent searches in a new Zustand store (`consultation/store/consultationStore.ts`) persisted via the `MMKVStorageAdapter`, scoped to only `recentSearches` for now (not the full `activeFilters`/`selectedSpecialty` shape ADD §7.2 eventually describes for `consultationStore`).

**Reason:** Showing/hiding the suggestions-and-recent-searches panel requires knowing when the search input has focus — a real, direct gap in the original `SearchBar`, not speculative. For recent searches: ADD §7.2's `cartStore` example is the established pattern for "small piece of client state that needs simple MMKV persistence" (Zustand + `persist` + `createJSONStorage(() => MMKVStorageAdapter)`); recent searches are exactly this shape. Scoping the store to search-only state (not also building the filter fields Sprint 4.4 will need) matches "do not implement filters" from this sprint's explicit instruction.

**Alternatives considered:** (a) Track focus state some other way (e.g., wrapping `SearchBar` in a `Pressable` to detect taps) — rejected, `onFocus`/`onBlur` on the underlying `TextInput` is the correct, standard signal and was simply missing. (b) Build the full `consultationStore` shape (filters included) now — rejected as scope creep past "do not implement filters."

**Impact:** `SearchBarProps` gained two optional props (additive, non-breaking). `consultation/store/consultationStore.ts` will need `activeFilters`/`selectedSpecialty`/etc. added in Sprint 4.4 (Filters) — additive when that happens, not a rewrite.

---

### 2026-07-06 — Search Engine Review (pre-4.4)

**Decision:** Verified seven correctness properties of the Sprint 4.3 search implementation (duplicate searches, recent-searches cap, whitespace handling, trimming, duplicate suggestions, suggestion-ordering determinism, debounce cleanup on unmount). Five were already correct; fixed two: raised `MAX_RECENT_SEARCHES` from 5 to 10 (the sprint had shipped with the wrong cap — instruction says 10), and replaced `getSearchSuggestions`'s `SELECT DISTINCT name ... ORDER BY rank` with an explicit `GROUP BY name` + `MIN(rank)` + alphabetical secondary sort.

**Reason:** `SELECT DISTINCT` combined with `ORDER BY` on a column (`rank`) not itself collapsed by the DISTINCT is ambiguous in standard SQL once duplicate rows exist — which value of `rank` "wins" for a name that appears on multiple rows is implementation-defined, not guaranteed stable. This wasn't a theoretical concern: verified directly against the actual mock dataset (`getMockDoctors()`) that of 5000 doctors, only 2154 have unique names — 1461 names are shared by 2+ doctors, one name by as many as 9. Given how likely collisions are, the original query's ordering was a real, not hypothetical, non-determinism risk. `GROUP BY` + explicit `MIN(rank)` + a deterministic alphabetical tiebreaker removes the ambiguity entirely: the same query always produces the same suggestion order regardless of which underlying doctor rows happen to share a name.

**Alternatives considered:** (a) Leave `SELECT DISTINCT ... ORDER BY rank` as-is, reasoning that op-sqlite/SQLite's actual behavior is probably stable in practice — rejected, "probably stable" isn't the same as guaranteed, and the fix costs nothing (same query shape, same performance characteristics at this row count). (b) Deduplicate suggestions in JavaScript after fetching (`[...new Set(rows.map(...))]`) instead of in SQL — rejected, doesn't fix the underlying ordering ambiguity (rows could still arrive in a non-deterministic order from SQLite before JS ever sees them), just deduplicates whatever order they happened to arrive in.

**Impact:** `consultationStore.ts`'s `MAX_RECENT_SEARCHES` constant changed from 5 to 10 — recent searches persisted from earlier testing under the old cap are unaffected (MMKV just holds whatever array was last saved; the new cap only changes future writes). `getSearchSuggestions`'s query shape changed (`GROUP BY` instead of `DISTINCT`, added `best_rank`/secondary sort) but its return type and the calling code (`useDoctorSuggestions`, `SearchSuggestions`) are unchanged — purely an internal correctness fix. No SQLite runtime verification possible in this environment (native module, no device/emulator) — verified the duplicate-name premise empirically via the mock generator instead, and confirmed the SQL change via `tsc`/`lint` plus manual review of the query logic.

---

### 2026-07-06 — Sprint 4.4 (Doctor Filters)

**Decision:** Create `src/modules/consultation/components/` — a new folder at the module's top level — even though `CLAUDE.md`'s documented module shape (`api/hooks/navigation/repository/screens/store/types`) doesn't currently list a top-level `components/` folder (only per-screen `components/` sub-folders, e.g. `screens/DoctorListScreen/components/`).

**Reason:** Explicit instruction: "Create: consultation/components/DoctorFilters/". `DoctorFiltersSheet` is genuinely module-wide rather than screen-specific — it's the kind of thing a future `DoctorDetailScreen` (Sprint 4.5) or any other Consultation screen might also want to open, so it doesn't belong nested under `screens/DoctorListScreen/components/` the way `DoctorCard`/`HighlightedText` do.

**Alternatives considered:** Nest it under `screens/DoctorListScreen/components/DoctorFilters/` instead, matching the existing per-screen convention exactly — rejected per explicit instruction, and also a worse fit semantically now that filters are module-wide state (`filterStore.ts`), not screen-local state.

**Impact:** `CLAUDE.md`'s "Module structure" section should be updated to mention `components/` as a legal (if uncommon) module folder if Shop/Health end up needing the same pattern — flagged in `PROJECT_STATUS.md` rather than changing `CLAUDE.md` unilaterally right now.

---

### 2026-07-06 — Sprint 4.4 (Doctor Filters)

**Decision:** Export the filter sheet component as `DoctorFiltersSheet`, not `DoctorFilters`, even though its folder and file are named `DoctorFilters`.

**Reason:** `DoctorFilters` is already the name of the filter-criteria **type** in `consultation/types/consultation.types.ts` (defined back in Sprint 4.1). Any file importing both the type and the component (which `DoctorListScreen.tsx` and `DoctorFilters.tsx` itself both do) would hit a hard naming collision otherwise.

**Alternatives considered:** Alias one of the two at every import site (`import {DoctorFilters as DoctorFiltersType}`) — rejected, easy to forget at a new call site later and produces less readable code than just giving the component a distinct, accurate name (it IS a sheet/bottom-sheet-based UI, not the data type).

**Impact:** The folder path `consultation/components/DoctorFilters/` matches the user's explicit instruction; the exported symbol is `DoctorFiltersSheet`. No ambiguity for future readers — the file is literally named `DoctorFilters.tsx` inside that folder, and the barrel `index.ts` re-exports `DoctorFiltersSheet` clearly.

---

### 2026-07-06 — Sprint 4.4 (Doctor Filters)

**Decision:** Build `FilterSlider` from scratch using React Native's core `PanResponder` (part of the `react-native` package itself, no install needed) instead of adding `@react-native-community/slider` or any other slider library as a new dependency.

**Reason:** No slider library exists in `package.json` today. Adding one requires native linking (pod install / Gradle sync) that can't be verified in this environment, and more importantly, adding a new dependency is exactly the kind of change `CLAUDE.md`'s workflow expects to go through an explicit approval step, which wasn't part of this sprint's instruction. `PanResponder` is sufcient to build a correct single-thumb slider (track layout measurement + drag-to-value mapping + step rounding) entirely in JS/RN core.

**Alternatives considered:** (a) Add `@react-native-community/slider` — rejected, unrequested new native dependency. (b) Replace all three "slider" filters (Rating, Experience, Price) with discrete stepped chips (e.g., "4+ ★", "4.5+ ★") instead of a true slider — rejected, the instruction explicitly lists "Slider" as a required UI element, not chips, for these dimensions.

**Impact:** `FilterSlider` only supports a single thumb (one value with a fixed min/max), not a dual-thumb range — e.g., "Price" is a ceiling ("up to ₹X"), not a min-max band. Logged as tech debt in `PROJECT_STATUS.md`; revisit with either a proper range implementation or the community slider library if a true min-max range becomes a real requirement.

---

### 2026-07-06 — Sprint 4.4 (Doctor Filters)

**Decision:** Redesign `DoctorFilters` (the type, from Sprint 4.1): `specialty?: string` → `specialties?: string[]`, `language?: string` → `languages?: string[]`. Add `gender: DoctorGender` and `consultationTypes: ConsultationType[]` to the `Doctor` type itself (and `MockDoctor` in `shared/mocks/`), backed by a new migration (`004_doctor_filters.sql`, adding `gender`/`consultation_types` columns — per `CLAUDE.md`'s rule that schema changes are new migrations, never edits to existing ones).

**Reason:** The sprint's own explicit UI requirement is "Chips" for these dimensions, which conventionally means multi-select (pick any number of specialties/languages), not the single-value fields Sprint 4.1 shipped before any filter UI existed to reveal the gap. Gender and Consultation Type are two of the eight explicitly required filter dimensions, and neither existed anywhere in the data model — there was nothing to filter on until these fields were added to `Doctor`, generated by the mock data, and stored in SQLite.

**Alternatives considered:** (a) Keep `specialty`/`language` singular and only allow one selection in the chip UI — rejected, contradicts the natural (and requested) chip-based multi-select interaction pattern. (b) Fake `gender`/`consultationType` filtering by deriving values from existing fields (e.g., guessing gender from name) instead of adding real columns — rejected, fragile and not genuinely filterable via indexed/queryable SQL.

**Impact:** Breaking change to `DoctorFilters`, `Doctor`, `MockDoctor`, `consultationApi.ts`'s `matchesFilters`/`toDoctorDTO`, and `ConsultationLocalDataSource`'s query-building/upsert/row-mapping — all updated together in this sprint, verified via `tsc` (which caught every call site needing updates) and a direct mock-generator run confirming the new fields populate correctly (both genders present, all 3 consultation types present, zero doctors with an empty consultation-types array). The RNG draw sequence in `doctor.generator.ts` changed (new `chance`/`sampleSubset` calls added), so the _exact_ deterministic dataset for a given seed is now different from before Sprint 4.4 — expected and harmless, since nothing depends on the literal prior byte-for-byte content, only on each run being internally consistent and duplicate-free (still verified: 200/200 unique IDs in the test run).

---

### 2026-07-06 — Sprint 4.4 (Doctor Filters)

**Decision:** `DoctorFiltersSheet` imports `AYURVEDIC_SPECIALIZATIONS` and `SPOKEN_LANGUAGES` directly from `@/shared/mocks/faker` to populate its specialty/language filter chip options, rather than duplicating these lists in the `consultation` module.

**Reason:** These lists must exactly match the values actually stored in the `doctors` table (which were populated from these exact same constants via the mock generator/API) for filtering to work at all — duplicating the list risks drift (e.g., a typo'd specialty name in a duplicated copy would silently filter to zero results). Modules importing from `shared/*` is explicitly allowed by the architecture (`Module → Core/Shared: Direct import`).

**Alternatives considered:** Copy the lists into a new `consultation`-owned constants file — rejected for now due to the drift risk above; would need the mock generator to import _from_ consultation instead (inverting today's dependency direction), a larger change than this sprint's scope.

**Impact:** Logged as technical debt in `PROJECT_STATUS.md`: a mock-data-generation module is conceptually the wrong long-term home for real domain option lists. If/when a real backend replaces the mock API, these lists need a proper home (a `consultation` constants file, or values driven by a backend options endpoint) rather than staying sourced from test-data fixtures.

---

### 2026-07-06 — Sprint 4.4 (Doctor Filters)

**Decision:** `filterStore.ts` keeps two separate pieces of state — `draftFilters` (edited live while the sheet is open) and `appliedFilters` (what `DoctorListScreen`'s query actually reads) — rather than a single filters object that the sheet edits directly.

**Reason:** Without this separation, every chip tap or slider drag would immediately change the value `useDoctors` reads, firing a new SQL query on every single interaction inside the sheet (dragging a slider alone could fire dozens of queries before the user even taps "Apply"). Only `appliedFilters` is persisted to MMKV; `draftFilters` is explicitly excluded via `persist`'s `partialize` — an in-progress, not-yet-applied edit shouldn't survive an app restart as if it were committed.

**Alternatives considered:** Single shared filters object with the query only re-fetching after some debounce — rejected, still fires unnecessary background queries while editing, and doesn't match the sprint's explicit "Apply"/"Reset" UI requirement (which implies edits are provisional until confirmed).

**Impact:** Opening the sheet calls `beginEditing()` (copies `appliedFilters` → `draftFilters`) so the sheet always starts showing the currently-active filters, not stale or empty ones. `PERFORMANCE.md` documents the resulting zero-refetch-while-editing behavior.
