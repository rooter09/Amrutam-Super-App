import type {ReactElement, ReactNode} from 'react';
import {memo, useCallback, useMemo} from 'react';

import {Pressable, TextInput, View} from 'react-native';

import {useTheme} from '@/core/theme';

import {Typography} from '../Text';

import {makeStyles} from './SearchBar.styles';

const SEARCH_GLYPH = '\u{1F50D}';
const CLEAR_GLYPH = '✕';

export interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onClear?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
  placeholder?: string;
  autoFocus?: boolean;
  icon?: ReactNode;
  clearIcon?: ReactNode;
  accessibilityLabel?: string;
  testID?: string;
}

function SearchBarBase({
  value,
  onChangeText,
  onClear,
  onFocus,
  onBlur,
  placeholder = 'Search',
  autoFocus = false,
  icon,
  clearIcon,
  accessibilityLabel,
  testID,
}: SearchBarProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  const handleClear = useCallback(() => {
    onChangeText('');
    onClear?.();
  }, [onChangeText, onClear]);

  return (
    <View style={styles.container}>
      {icon ?? (
        <Typography variant="body" color={theme.colors.textSecondary} accessibilityLabel="Search">
          {SEARCH_GLYPH}
        </Typography>
      )}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textSecondary}
        autoFocus={autoFocus}
        onFocus={onFocus}
        onBlur={onBlur}
        style={styles.input}
        accessibilityLabel={accessibilityLabel ?? placeholder}
        returnKeyType="search"
        testID={testID}
      />
      {value.length > 0 ? (
        <Pressable
          onPress={handleClear}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          testID={testID ? `${testID}-clear` : undefined}>
          {clearIcon ?? (
            <Typography variant="body" color={theme.colors.textSecondary}>
              {CLEAR_GLYPH}
            </Typography>
          )}
        </Pressable>
      ) : null}
    </View>
  );
}

export const SearchBar = memo(SearchBarBase);
SearchBar.displayName = 'SearchBar';
