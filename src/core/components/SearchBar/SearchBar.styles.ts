import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';
import {MIN_TOUCH_TARGET} from '@/core/theme';

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.radius.full,
      paddingHorizontal: theme.spacing.md,
      minHeight: MIN_TOUCH_TARGET,
      backgroundColor: theme.colors.surfaceVariant,
    },
    input: {
      flex: 1,
      color: theme.colors.text,
      fontSize: theme.typography.body.fontSize,
      paddingVertical: theme.spacing.sm,
    },
  });
}
