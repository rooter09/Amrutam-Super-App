import {Platform} from 'react-native';

export interface ElevationStyle {
  shadowColor: string;
  shadowOffset: {width: number; height: number};
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

export type ElevationLevel = 1 | 2 | 3 | 4 | 5;

const LEVELS: readonly ElevationLevel[] = [1, 2, 3, 4, 5];

const OFFSET_Y: Record<ElevationLevel, number> = {1: 1, 2: 2, 3: 4, 4: 6, 5: 8};
const SHADOW_RADIUS: Record<ElevationLevel, number> = {1: 2, 2: 4, 3: 8, 4: 12, 5: 16};
const SHADOW_OPACITY: Record<ElevationLevel, number> = {1: 0.05, 2: 0.08, 3: 0.1, 4: 0.12, 5: 0.16};
const ANDROID_ELEVATION: Record<ElevationLevel, number> = {1: 1, 2: 2, 3: 4, 4: 6, 5: 8};

export function createElevation(shadowColor: string): Record<ElevationLevel, ElevationStyle> {
  return LEVELS.reduce(
    (acc, level) => {
      acc[level] = {
        shadowColor,
        shadowOffset: {width: 0, height: OFFSET_Y[level]},
        shadowOpacity: SHADOW_OPACITY[level],
        shadowRadius: SHADOW_RADIUS[level],
        elevation: Platform.OS === 'android' ? ANDROID_ELEVATION[level] : 0,
      };
      return acc;
    },
    {} as Record<ElevationLevel, ElevationStyle>,
  );
}
