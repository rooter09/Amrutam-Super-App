import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';
import {MIN_TOUCH_TARGET} from '@/core/theme';

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    row: {
      minHeight: MIN_TOUCH_TARGET,
      justifyContent: 'center',
      paddingVertical: theme.spacing.md,
    },
    rowPressed: {backgroundColor: theme.colors.surfaceVariant},
    cancelWrapper: {marginTop: theme.spacing.sm},
    cancelRow: {
      minHeight: MIN_TOUCH_TARGET,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: theme.spacing.md,
      borderRadius: theme.radius.md,
      backgroundColor: theme.colors.surfaceVariant,
    },
  });
}
