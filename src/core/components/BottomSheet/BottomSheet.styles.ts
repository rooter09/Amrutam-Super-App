import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';

const HANDLE_WIDTH = 40;
const HANDLE_HEIGHT = 4;

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    handle: {
      alignSelf: 'center',
      width: HANDLE_WIDTH,
      height: HANDLE_HEIGHT,
      borderRadius: theme.radius.full,
      backgroundColor: theme.colors.border,
      marginTop: theme.spacing.sm,
      marginBottom: theme.spacing.xs,
    },
  });
}
