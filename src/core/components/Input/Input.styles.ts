import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';
import {MIN_TOUCH_TARGET} from '@/core/theme';

const DISABLED_OPACITY = 0.6;

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    container: {gap: theme.spacing.xs},
    field: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderRadius: theme.radius.md,
      paddingHorizontal: theme.spacing.md,
      minHeight: MIN_TOUCH_TARGET,
      backgroundColor: theme.colors.surface,
    },
    borderDefault: {borderColor: theme.colors.border},
    borderFocused: {borderColor: theme.colors.primary},
    borderError: {borderColor: theme.colors.error},
    disabled: {opacity: DISABLED_OPACITY},
    input: {
      flex: 1,
      color: theme.colors.text,
      fontSize: theme.typography.body.fontSize,
      paddingVertical: theme.spacing.sm,
    },
    iconLeft: {marginRight: theme.spacing.sm},
    iconRight: {marginLeft: theme.spacing.sm},
    footerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
  });
}
