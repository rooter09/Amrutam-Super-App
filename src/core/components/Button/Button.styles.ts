import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';
import {MIN_TOUCH_TARGET} from '@/core/theme';

const PRESSED_OPACITY = 0.85;
const DISABLED_OPACITY = 0.5;

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    base: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: theme.radius.md,
      minHeight: MIN_TOUCH_TARGET,
    },
    sm: {paddingVertical: theme.spacing.xs, paddingHorizontal: theme.spacing.md},
    md: {paddingVertical: theme.spacing.sm, paddingHorizontal: theme.spacing.lg},
    lg: {paddingVertical: theme.spacing.md, paddingHorizontal: theme.spacing.xl},
    primary: {backgroundColor: theme.colors.primary},
    secondary: {backgroundColor: theme.colors.primaryLight},
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: theme.colors.primary,
    },
    ghost: {backgroundColor: 'transparent'},
    danger: {backgroundColor: theme.colors.error},
    disabled: {opacity: DISABLED_OPACITY},
    pressed: {opacity: PRESSED_OPACITY},
    iconSpacing: {marginHorizontal: theme.spacing.xs},
  });
}
