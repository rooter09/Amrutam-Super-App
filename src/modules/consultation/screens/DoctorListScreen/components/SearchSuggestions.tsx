import type {ReactElement} from 'react';
import {memo, useCallback, useMemo} from 'react';

import {Pressable, View} from 'react-native';

import {Typography} from '@/core/components';
import {useTheme} from '@/core/theme';

import {makeStyles} from './SearchSuggestions.styles';

export interface SearchSuggestionsProps {
  searchQuery: string;
  suggestions: string[];
  recentSearches: string[];
  onSelect: (value: string) => void;
  onClearRecent: () => void;
}

interface SuggestionRowProps {
  label: string;
  onSelect: (value: string) => void;
}

function SuggestionRowBase({label, onSelect}: SuggestionRowProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const handlePress = useCallback(() => onSelect(label), [onSelect, label]);

  return (
    <Pressable
      onPress={handlePress}
      style={({pressed}) => [styles.row, pressed ? styles.rowPressed : null]}
      accessibilityRole="button"
      accessibilityLabel={`Search for ${label}`}
      testID={`search-suggestion-${label}`}>
      <Typography variant="bodySmall">{label}</Typography>
    </Pressable>
  );
}

const SuggestionRow = memo(SuggestionRowBase);
SuggestionRow.displayName = 'SearchSuggestions.Row';

function SearchSuggestionsBase({
  searchQuery,
  suggestions,
  recentSearches,
  onSelect,
  onClearRecent,
}: SearchSuggestionsProps): ReactElement | null {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const trimmedQuery = searchQuery.trim();
  const isShowingRecent = trimmedQuery.length === 0;
  const items = isShowingRecent ? recentSearches : suggestions;

  if (items.length === 0) return null;

  return (
    <View style={styles.container} testID="doctor-search-suggestions">
      {isShowingRecent ? (
        <View style={styles.header}>
          <Typography variant="caption" color={theme.colors.textSecondary} weight="semiBold">
            RECENT SEARCHES
          </Typography>
          <Pressable
            onPress={onClearRecent}
            accessibilityRole="button"
            accessibilityLabel="Clear recent searches"
            testID="clear-recent-searches">
            <Typography variant="caption" color={theme.colors.primary} weight="semiBold">
              Clear
            </Typography>
          </Pressable>
        </View>
      ) : null}
      {items.map((item, index) => (
        <SuggestionRow key={`${item}-${index}`} label={item} onSelect={onSelect} />
      ))}
    </View>
  );
}

export const SearchSuggestions = memo(SearchSuggestionsBase);
SearchSuggestions.displayName = 'SearchSuggestions';
