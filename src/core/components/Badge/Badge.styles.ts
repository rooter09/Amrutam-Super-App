import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';

const DOT_SIZE = 8;
const INDICATOR_SIZE = 6;

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    base: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      backgroundColor: theme.colors.surfaceVariant,
      borderRadius: theme.radius.full,
      gap: theme.spacing.xs,
    },
    sm: {paddingVertical: theme.spacing.xs, paddingHorizontal: theme.spacing.sm},
    md: {paddingVertical: theme.spacing.sm, paddingHorizontal: theme.spacing.md},
    indicator: {
      width: INDICATOR_SIZE,
      height: INDICATOR_SIZE,
      borderRadius: theme.radius.full,
    },
    dot: {width: DOT_SIZE, height: DOT_SIZE, borderRadius: theme.radius.full},
  });
}
