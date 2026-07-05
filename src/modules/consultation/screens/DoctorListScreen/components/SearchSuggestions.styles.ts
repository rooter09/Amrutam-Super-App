import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';

const MIN_TOUCH_TARGET = 44;

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    container: {
      backgroundColor: theme.colors.surface,
      marginHorizontal: theme.spacing.md,
      marginBottom: theme.spacing.sm,
      borderRadius: theme.radius.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: theme.spacing.md,
      paddingTop: theme.spacing.sm,
    },
    row: {
      minHeight: MIN_TOUCH_TARGET,
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.md,
    },
    rowPressed: {backgroundColor: theme.colors.surfaceVariant},
    empty: {padding: theme.spacing.md},
  });
}
