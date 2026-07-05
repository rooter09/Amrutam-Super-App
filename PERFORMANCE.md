# PERFORMANCE.md

Tracks performance metrics for every list/screen introduced or materially changed from Sprint 4 onward, per `CLAUDE.md`'s Performance Budget. Updated after the sprint that introduces or changes the list.

Sprints 1.1–3.4 built infrastructure and the shared design system — no screens existed yet to measure, so tracking starts with the first real list screen (Sprint 4.2, Doctor List).

---

## Template

```
## Sprint X.X — <Screen/List Name>

- Items: <count>
- FlashList estimatedItemSize: <px>
- Render time: <ms>
- Average frame drops: <count/description>
- JS FPS: <fps>
- Memory usage: <MB>
- Re-renders: <count/description>
- Optimizations:
  - [ ] React.memo
  - [ ] useCallback
  - [ ] useMemo
  - [ ] Virtualization
  - [ ] Stable keys
- Notes: <anything else relevant — device profiled on, known limitations>
```

---

## Entries

### Pre-4.2 — Doctor Domain Performance Audit (repository layer, no screen yet)

Reviewed `ConsultationRepository`, `ConsultationLocalDataSource`, `ConsultationRemoteDataSource`, the SQLite schema (`doctors`, `doctor_slots`, `reviews`, `doctors_fts`), and the search/pagination/sort/filter query-building logic, specifically for the 5000-doctor scale target.

- Applied: `getDoctors`'s COUNT and SELECT queries now run via `Promise.all` instead of sequentially — saves one native-bridge round-trip per call, zero behavior change.
- Considered, not applied (not material at 5000 rows): dedicated indexes on `consultation_fee`/`is_available`; switching OFFSET/LIMIT pagination to cursor-based per ADD's ADR-004. A full unindexed scan over 5000 rows is sub-millisecond on SQLite — reasoning in `DECISIONS.md`.
- No FlashList/render metrics yet — there is no screen consuming this repository until Sprint 4.2.

### Sprint — Development Query Inspection System (`src/devtools/`)

Not a list screen, but touches the Performance Budget's "number of re-renders" and "memoize expensive calculations" concerns directly:

- Query cache subscription (`QueryCache.subscribe`) is only active while the inspector `BottomSheet` is open — zero background subscription cost when closed or in production (`__DEV__` false short-circuits the entire provider to `{children}` with no hooks, no state, no listeners).
- Cache-change notifications are throttled to at most one recompute per 500ms (rapid-fire fetch/refetch sequences don't trigger a snapshot rebuild per event).
- `estimateDataSize` (`JSON.stringify` per query's cached data) only runs during that throttled recompute, not on every render.
- Each query row is `React.memo`-wrapped; action callbacks (`onInvalidate`/`onRefetch`/`onRemove`) are stable (`useCallback`, single shared reference across all rows) rather than re-created per row per render.

### Sprint 4.2 — Doctor List (5000 doctors)

**Not measured on a real device or emulator — none is available in this environment.** The numbers below are code-level analysis (verified against the actual component styles/props), not React DevTools Profiler / Flipper output. Treat this as a pre-flight check, not a performance sign-off; get real on-device numbers before shipping.

- Items: 5000 (paginated 50/page via `useInfiniteQuery`; only the current page(s) + FlashList's render window are ever mounted)
- FlashList `estimatedItemSize`: **104px** — derived, not guessed: `Card.Body` padding (`theme.spacing.md` = 16, top+bottom = 32) + `Avatar` size="lg" (64) + `Card`'s own `marginBottom` (`theme.spacing.sm` = 8) = 104. The loading skeleton (`DoctorCardSkeleton`) was corrected to use the same 64px avatar placeholder so the real card doesn't jump when data arrives (originally used 48px — caught and fixed before shipping, see `DECISIONS.md`).
- Render time: not measured (see above).
- Average frame drops / JS FPS: not measured (see above).
- Memory usage: not measured directly, but structurally bounded — `Avatar` (FastImage) only mounts for rows FlashList actually renders (current viewport + windowed overscan), so the full 5000-doctor image set is never resident in memory simultaneously; unmounted rows' images are evicted along with the recycled cell.
- Re-renders: reasoned, not profiled —
  - `renderItem` is a `useCallback` with an empty dependency array (it closes over nothing but a module-level stable function), so FlashList never sees a new `renderItem` identity across screen re-renders.
  - `DoctorCard` and `DoctorCardSkeleton` are `React.memo`-wrapped; `DoctorCard`'s `onPress` prop is a module-level function reference (`noopDoctorPress`), not recreated per render or per row, so `React.memo`'s shallow comparison only fails when the `doctor` object itself changes (new data), not on unrelated parent re-renders.
  - `keyExtractor` returns `doctor.id` (stable, never array index).
- Optimizations:
  - [x] React.memo (`DoctorCard`, `DoctorCardSkeleton`)
  - [x] useCallback (`renderItem`, `handleEndReached`, `fetchNextPage`/`refetch` in `useDoctors`, `handlePress` in `DoctorCard`)
  - [x] useMemo (`styles` in every component, `doctors` flattened-pages array in `useDoctors`, `renderFooter`/`emptyComponent` in the screen)
  - [x] Virtualization (FlashList; no `FlatList`/`ScrollView.map` for the main list)
  - [x] Stable keys (`doctor.id`)
- Notes: Lazy image loading is inherent to the FlashList + FastImage combination (no extra code needed — off-screen rows simply aren't mounted, so their images are never requested). Pull-to-refresh uses FlashList's built-in `refreshing`/`onRefresh` (native `RefreshControl` under the hood, not a custom implementation).

### Pre-4.3 — DoctorListScreen UX Review

Not a new list, but two of the four fixes are directly performance/re-render relevant:

- Adding `pressed` state to `Card` (Sprint 3.2) uses a function-of-`{pressed}` style prop (the same pattern `Button`/`IconButton` already use) — no new re-renders introduced; `Pressable` recomputes its own style function internally on press state change, not the parent.
- The skeleton-list accessibility fix (`importantForAccessibility="no-hide-descendants"`) is accessibility-tree-only — no render or layout cost.

### Sprint 4.3 — Doctor Search Engine

**Not measured on a real device or emulator** — same limitation as Sprint 4.2; the analysis below is code-level reasoning verified against the actual implementation, not profiler output.

- Debounce: search input changes are debounced 300ms (`useDebounce`) before either the main `useDoctors(searchQuery)` query or the `useDoctorSuggestions` query fires — typing "ayurveda" (8 keystrokes) triggers at most 1 SQL query pair (count+select) instead of 8, once the user pauses.
- Suggestions query only enables (`enabled: trimmedQuery.length >= 2`) once at least 2 characters are typed — avoids firing a broad, mostly-useless FTS5 prefix query (`a*`, `ab*`) on the first keystroke.
- Suggestions query is local-cache-only (no remote fallback — see `DECISIONS.md`), capped at `LIMIT 5`, and cached per-query-string for 60s (`staleTime`) — re-focusing the search bar with the same partial query doesn't re-hit SQLite.
- `HighlightedText` re-splits its text into segments via `useMemo` keyed on `[text, query]` — recomputes only when either actually changes, not on every parent re-render (e.g., scrolling doesn't re-split every visible card's text).
- `SearchSuggestions` and its row component are both `React.memo`-wrapped; row `onSelect` callbacks are the single shared handler from the parent (not recreated per row), matching the `ActionSheet`/`QueryInspector` row pattern established in earlier sprints.
- Recent-searches persistence (Zustand + MMKV) is synchronous and off the render path — `addRecentSearch` is called from a `useEffect` after debounce settles, not during render.
- Optimizations:
  - [x] React.memo (`HighlightedText`, `SearchSuggestions`, `SearchSuggestions.Row`)
  - [x] useCallback (all search/suggestion handlers in `DoctorListScreen`)
  - [x] useMemo (segment splitting in `HighlightedText`, styles throughout)
  - [x] Debounce (300ms, shared by search results and suggestions)
  - [x] Query gating (`enabled` on the suggestions query to avoid 1-character noise)
- Notes: the FTS5 `MATCH` query itself was already covered in the Sprint 4.1 audit (sub-millisecond at 5000 rows); this sprint's cost is almost entirely in the debounce timer and the small suggestions `LIMIT 5` query, both cheap.

### Sprint 4.4 — Doctor Filters

**Not measured on a real device or emulator** — same limitation as prior sprints; this is code-level reasoning verified against the actual implementation.

- **Derived state**: `activeFilterCount` is computed via `useMemo(() => countActiveFilters(appliedFilters), [appliedFilters])` in `useDoctorFilters` — never stored as its own piece of state, so there's no risk of it drifting out of sync with `appliedFilters` and no extra write on every filter change.
- **Draft vs. applied separation**: editing filters in the sheet only touches `draftFilters` (Zustand state scoped to the sheet's lifetime); `DoctorListScreen`'s `useDoctors` query only reads `appliedFilters`. This means adjusting 8 filter dimensions + dragging 3 sliders while the sheet is open triggers **zero** doctor-list re-fetches — only tapping "Apply" does. Without this separation, every slider drag would otherwise fire a new SQL query mid-gesture.
- **Stable callbacks**: every filter-change handler in `DoctorFiltersSheet` is a `useCallback` depending only on the specific `draftFilters` field it touches (e.g., `handleToggleSpecialty` depends on `draftFilters.specialties`, not the whole `draftFilters` object) — toggling a language chip doesn't recreate the specialty-toggle handler.
- **`FilterChip`/`FilterSlider` are both `React.memo`-wrapped**; chip `onPress` callbacks are the single shared per-group handler (`handleToggleSpecialty`, etc.), not recreated per chip — same stable-callback-plus-memoized-row pattern as `ActionSheet`/`SearchSuggestions` from earlier sprints.
- **`FilterSlider`'s drag handling**: `updateFromLocationX` (called on every `PanResponder` move event) only calls `onValueChange` when the _stepped_ value actually changes (`steppedValue !== valueRef.current`) — dragging within the same step doesn't trigger a state update or re-render on every pixel of movement, only on step boundaries.
- **Repository query cost**: the new filter conditions (`specialty IN (...)`, `gender = ?`, `experience_years >= ?`, `consultation_types LIKE ?`, multi-language `OR` chain) add to the same `WHERE`-clause-building already audited in Sprint 4.1 — still a single-pass scan over ≤5000 rows regardless of how many filter dimensions are active simultaneously; no new indexes added (per the Sprint 4.1 audit's finding that they wouldn't be material at this row count).
- Optimizations:
  - [x] Memoized selectors (`activeFilterCount`, all `styles = useMemo(...)` calls)
  - [x] Stable callbacks (per-field `updateDraftFilter` calls, per-group toggle handlers)
  - [x] Derived state (`activeFilterCount` computed, not stored)
  - [x] React.memo (`FilterChip`, `FilterSlider`)
- Notes: the MMKV-persisted `appliedFilters` write only happens on "Apply" (once per editing session), not on every draft change — Zustand's `persist` middleware only serializes on `set` calls to the persisted store, and `draftFilters` isn't part of the persisted slice (`partialize` only keeps `appliedFilters`).
