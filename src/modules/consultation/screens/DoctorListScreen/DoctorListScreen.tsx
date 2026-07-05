import type {ReactElement} from 'react';
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';

import {View} from 'react-native';

import type {ListRenderItemInfo} from '@shopify/flash-list';
import {FlashList} from '@shopify/flash-list';

import {OfflineError} from '@/infra/errors';

import {
  Badge,
  EmptyState,
  ErrorState,
  IconButton,
  LoadingSpinner,
  SearchBar,
  Typography,
} from '@/core/components';
import {useDebounce} from '@/core/hooks';
import {useTheme} from '@/core/theme';

import {DoctorFiltersSheet} from '../../components/DoctorFilters';
import {useDoctorFilters} from '../../hooks/useDoctorFilters';
import {useDoctors} from '../../hooks/useDoctors';
import {useDoctorSuggestions} from '../../hooks/useDoctorSuggestions';
import {useConsultationStore} from '../../store/consultationStore';
import type {Doctor, DoctorFilters} from '../../types/consultation.types';

import {DoctorCard} from './components/DoctorCard';
import {DoctorCardSkeleton} from './components/DoctorCardSkeleton';
import {SearchSuggestions} from './components/SearchSuggestions';
import {makeStyles} from './DoctorListScreen.styles';

const ESTIMATED_ITEM_SIZE = 104;
const END_REACHED_THRESHOLD = 0.5;
const SKELETON_COUNT = 6;
const OFFLINE_GLYPH = '📶';
const FILTER_GLYPH = '⚙';
const SEARCH_DEBOUNCE_MS = 300;
const MIN_RECENT_SEARCH_LENGTH = 2;
const SUGGESTIONS_BLUR_DELAY_MS = 150;

function keyExtractor(doctor: Doctor): string {
  return doctor.id;
}

function noopDoctorPress(): void {
  // Navigation to DoctorDetailScreen lands in a later sprint — this screen is UI-only for now.
}

export function DoctorListScreen(): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  const [searchInput, setSearchInput] = useState('');
  const [isSuggestionsVisible, setIsSuggestionsVisible] = useState(false);
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);
  const blurTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const debouncedQuery = useDebounce(searchInput, SEARCH_DEBOUNCE_MS);
  const trimmedQuery = debouncedQuery.trim();

  const recentSearches = useConsultationStore(state => state.recentSearches);
  const addRecentSearch = useConsultationStore(state => state.addRecentSearch);
  const clearRecentSearches = useConsultationStore(state => state.clearRecentSearches);

  const {appliedFilters, activeFilterCount, resetFilters} = useDoctorFilters();

  const {suggestions} = useDoctorSuggestions(isSuggestionsVisible ? trimmedQuery : '');

  const combinedFilters = useMemo<DoctorFilters>(
    () => ({...appliedFilters, ...(trimmedQuery ? {searchQuery: trimmedQuery} : {})}),
    [appliedFilters, trimmedQuery],
  );

  const {
    doctors,
    isLoading,
    isError,
    error,
    isRefetching,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    refetch,
  } = useDoctors(combinedFilters);

  useEffect(() => {
    if (trimmedQuery.length >= MIN_RECENT_SEARCH_LENGTH) addRecentSearch(trimmedQuery);
  }, [trimmedQuery, addRecentSearch]);

  useEffect(
    () => () => {
      if (blurTimeoutRef.current) clearTimeout(blurTimeoutRef.current);
    },
    [],
  );

  const handleSearchChange = useCallback((text: string) => setSearchInput(text), []);

  const handleSearchFocus = useCallback(() => {
    if (blurTimeoutRef.current) {
      clearTimeout(blurTimeoutRef.current);
      blurTimeoutRef.current = null;
    }
    setIsSuggestionsVisible(true);
  }, []);

  const handleSearchBlur = useCallback(() => {
    blurTimeoutRef.current = setTimeout(
      () => setIsSuggestionsVisible(false),
      SUGGESTIONS_BLUR_DELAY_MS,
    );
  }, []);

  const handleSearchClear = useCallback(() => setSearchInput(''), []);

  const handleSelectSuggestion = useCallback((value: string) => {
    setSearchInput(value);
    setIsSuggestionsVisible(false);
  }, []);

  const handleOpenFilters = useCallback(() => setIsFiltersVisible(true), []);
  const handleCloseFilters = useCallback(() => setIsFiltersVisible(false), []);

  const handleClearSearchAndFilters = useCallback(() => {
    setSearchInput('');
    resetFilters();
  }, [resetFilters]);

  const handleEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const renderItem = useCallback(
    ({item}: ListRenderItemInfo<Doctor>) => (
      <DoctorCard doctor={item} onPress={noopDoctorPress} searchQuery={trimmedQuery} />
    ),
    [trimmedQuery],
  );

  const renderFooter = useMemo(() => {
    if (!isFetchingNextPage) return null;
    return (
      <View style={styles.footer}>
        <LoadingSpinner
          size="sm"
          label="Loading more doctors"
          testID="doctor-list-footer-spinner"
        />
      </View>
    );
  }, [isFetchingNextPage, styles.footer]);

  const emptyComponent = useMemo(() => {
    if (trimmedQuery || activeFilterCount > 0) {
      return (
        <EmptyState
          title="No matching doctors"
          subtitle={
            trimmedQuery
              ? `We couldn't find any doctors matching "${trimmedQuery}".`
              : 'Try adjusting your filters.'
          }
          action={{label: 'Clear search & filters', onPress: handleClearSearchAndFilters}}
          testID="doctor-list-no-results"
        />
      );
    }
    return (
      <EmptyState
        title="No doctors found"
        subtitle="Check back later for available Ayurvedic doctors."
        testID="doctor-list-empty"
      />
    );
  }, [trimmedQuery, activeFilterCount, handleClearSearchAndFilters]);

  const searchBar = (
    <View style={styles.searchRow}>
      <View style={styles.searchBarFlex}>
        <SearchBar
          value={searchInput}
          onChangeText={handleSearchChange}
          onFocus={handleSearchFocus}
          onBlur={handleSearchBlur}
          onClear={handleSearchClear}
          placeholder="Search doctors or specialties"
          accessibilityLabel="Search doctors or specialties"
          testID="doctor-search-bar"
        />
      </View>
      <View style={styles.filterButtonWrapper}>
        <IconButton
          icon={<Typography variant="h6">{FILTER_GLYPH}</Typography>}
          onPress={handleOpenFilters}
          variant={activeFilterCount > 0 ? 'filled' : 'ghost'}
          accessibilityLabel={
            activeFilterCount > 0 ? `Filters, ${activeFilterCount} active` : 'Filters'
          }
          testID="doctor-filters-button"
        />
        {activeFilterCount > 0 ? (
          <View style={styles.filterBadge}>
            <Badge label={String(activeFilterCount)} status="info" size="sm" />
          </View>
        ) : null}
      </View>
    </View>
  );

  const suggestionsPanel = isSuggestionsVisible ? (
    <SearchSuggestions
      searchQuery={searchInput}
      suggestions={suggestions}
      recentSearches={recentSearches}
      onSelect={handleSelectSuggestion}
      onClearRecent={clearRecentSearches}
    />
  ) : null;

  const filtersSheet = (
    <DoctorFiltersSheet visible={isFiltersVisible} onClose={handleCloseFilters} />
  );

  if (isLoading) {
    return (
      <View style={styles.container}>
        {searchBar}
        {suggestionsPanel}
        <View
          style={styles.skeletonList}
          testID="doctor-list-loading"
          accessibilityRole="progressbar"
          accessibilityLabel="Loading doctors">
          <View importantForAccessibility="no-hide-descendants">
            {Array.from({length: SKELETON_COUNT}, (_, index) => (
              <DoctorCardSkeleton key={`doctor-skeleton-${index}`} />
            ))}
          </View>
        </View>
        {filtersSheet}
      </View>
    );
  }

  if (isError && doctors.length === 0) {
    const isOffline = error instanceof OfflineError;
    return (
      <View style={styles.container}>
        {searchBar}
        {suggestionsPanel}
        <View style={styles.stateContainer}>
          <ErrorState
            title={isOffline ? "You're offline" : 'Something went wrong'}
            message={
              isOffline
                ? 'Connect to the internet to load doctors for the first time.'
                : "We couldn't load doctors. Please try again."
            }
            icon={
              isOffline ? (
                <Typography variant="h3" color={theme.colors.textSecondary}>
                  {OFFLINE_GLYPH}
                </Typography>
              ) : undefined
            }
            onRetry={refetch}
            testID={isOffline ? 'doctor-list-offline' : 'doctor-list-error'}
          />
        </View>
        {filtersSheet}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {searchBar}
      {suggestionsPanel}
      <View style={styles.content}>
        <FlashList
          data={doctors}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          estimatedItemSize={ESTIMATED_ITEM_SIZE}
          contentContainerStyle={styles.listContent}
          onEndReached={handleEndReached}
          onEndReachedThreshold={END_REACHED_THRESHOLD}
          refreshing={isRefetching}
          onRefresh={refetch}
          ListEmptyComponent={emptyComponent}
          ListFooterComponent={renderFooter}
          testID="doctor-list"
          accessibilityRole="list"
        />
      </View>
      {filtersSheet}
    </View>
  );
}
