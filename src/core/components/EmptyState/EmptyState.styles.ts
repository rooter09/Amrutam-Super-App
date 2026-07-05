import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: theme.spacing.xl,
      gap: theme.spacing.sm,
    },
    icon: {marginBottom: theme.spacing.sm},
    action: {marginTop: theme.spacing.md},
  });
}
