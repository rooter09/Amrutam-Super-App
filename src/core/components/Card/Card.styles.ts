import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';

const PRESSED_OPACITY = 0.85;

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    base: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.md,
    },
    pressed: {opacity: PRESSED_OPACITY},
    header: {
      padding: theme.spacing.md,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.border,
    },
    body: {padding: theme.spacing.md},
    footer: {
      padding: theme.spacing.md,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: theme.colors.border,
    },
  });
}
