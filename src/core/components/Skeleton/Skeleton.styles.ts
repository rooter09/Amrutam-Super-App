import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    base: {backgroundColor: theme.colors.surfaceVariant},
    rect: {borderRadius: theme.radius.sm},
    circle: {borderRadius: theme.radius.full},
    text: {borderRadius: theme.radius.sm},
  });
}
