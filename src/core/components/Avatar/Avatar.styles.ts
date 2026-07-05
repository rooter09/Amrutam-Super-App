import type {ViewStyle} from 'react-native';
import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const SIZE_PX: Record<AvatarSize, number> = {xs: 24, sm: 32, md: 48, lg: 64, xl: 96};

interface AvatarStyles {
  base: ViewStyle;
  xs: ViewStyle;
  sm: ViewStyle;
  md: ViewStyle;
  lg: ViewStyle;
  xl: ViewStyle;
}

export function makeStyles(theme: Theme): AvatarStyles {
  return StyleSheet.create({
    base: {
      borderRadius: theme.radius.full,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    xs: {width: SIZE_PX.xs, height: SIZE_PX.xs},
    sm: {width: SIZE_PX.sm, height: SIZE_PX.sm},
    md: {width: SIZE_PX.md, height: SIZE_PX.md},
    lg: {width: SIZE_PX.lg, height: SIZE_PX.lg},
    xl: {width: SIZE_PX.xl, height: SIZE_PX.xl},
  });
}
