import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';

export type ModalSize = 'sm' | 'md' | 'lg' | 'fullScreen';

const MAX_HEIGHT: Record<ModalSize, `${number}%`> = {
  sm: '35%',
  md: '55%',
  lg: '80%',
  fullScreen: '100%',
};

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    overlay: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: theme.colors.overlay,
    },
    backdropPressable: {flex: 1},
    keyboardAvoiding: {justifyContent: 'flex-end'},
    sheet: {
      backgroundColor: theme.colors.surface,
      borderTopLeftRadius: theme.radius.lg,
      borderTopRightRadius: theme.radius.lg,
      ...theme.elevation[5],
    },
    sm: {maxHeight: MAX_HEIGHT.sm},
    md: {maxHeight: MAX_HEIGHT.md},
    lg: {maxHeight: MAX_HEIGHT.lg},
    fullScreen: {
      height: MAX_HEIGHT.fullScreen,
      borderTopLeftRadius: 0,
      borderTopRightRadius: 0,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: theme.spacing.md,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.border,
    },
    body: {padding: theme.spacing.md},
  });
}
