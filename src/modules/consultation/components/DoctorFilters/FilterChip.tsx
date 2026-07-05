import type {ReactElement} from 'react';
import {memo, useCallback, useMemo} from 'react';

import {Pressable} from 'react-native';

import {Typography} from '@/core/components';
import {useTheme} from '@/core/theme';

import {makeStyles} from './FilterChip.styles';

export interface FilterChipProps {
  label: string;
  value: string;
  selected: boolean;
  onPress: (value: string) => void;
  testID?: string;
}

function FilterChipBase({label, value, selected, onPress, testID}: FilterChipProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const handlePress = useCallback(() => onPress(value), [onPress, value]);

  return (
    <Pressable
      onPress={handlePress}
      style={({pressed}) => [
        styles.chip,
        selected ? styles.chipSelected : null,
        pressed ? styles.chipPressed : null,
      ]}
      accessibilityRole="button"
      accessibilityState={{selected}}
      accessibilityLabel={`${label}${selected ? ', selected' : ''}`}
      testID={testID}>
      <Typography
        variant="bodySmall"
        color={selected ? theme.colors.textInverse : theme.colors.text}
        weight={selected ? 'semiBold' : 'regular'}>
        {label}
      </Typography>
    </Pressable>
  );
}

export const FilterChip = memo(FilterChipBase);
FilterChip.displayName = 'FilterChip';
