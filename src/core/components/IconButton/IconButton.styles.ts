import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';
import {MIN_TOUCH_TARGET} from '@/core/theme';

export type IconButtonSize = 'sm' | 'md' | 'lg';

const SIZE_PX: Record<IconButtonSize, number> = {sm: 36, md: MIN_TOUCH_TARGET, lg: 52};
const PRESSED_OPACITY = 0.75;
const DISABLED_OPACITY = 0.5;

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    base: {
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: theme.radius.full,
    },
    sm: {width: SIZE_PX.sm, height: SIZE_PX.sm},
    md: {width: SIZE_PX.md, height: SIZE_PX.md},
    lg: {width: SIZE_PX.lg, height: SIZE_PX.lg},
    filled: {backgroundColor: theme.colors.primary},
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    ghost: {backgroundColor: 'transparent'},
    disabled: {opacity: DISABLED_OPACITY},
    pressed: {opacity: PRESSED_OPACITY},
  });
}
