import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    container: {
      borderRadius: theme.radius.md,
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      marginHorizontal: theme.spacing.md,
      ...theme.elevation[3],
    },
    success: {backgroundColor: theme.colors.success},
    error: {backgroundColor: theme.colors.error},
    info: {backgroundColor: theme.colors.info},
    warn: {backgroundColor: theme.colors.warning},
  });
}
