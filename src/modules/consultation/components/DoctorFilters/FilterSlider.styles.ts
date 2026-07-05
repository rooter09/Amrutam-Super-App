import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';

const TRACK_HEIGHT = 4;
const THUMB_SIZE = 28;
const THUMB_HALF = THUMB_SIZE / 2;
const HIT_SLOP_VERTICAL = 16;

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    container: {marginBottom: theme.spacing.sm},
    labelRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: theme.spacing.sm,
    },
    trackTouchArea: {
      justifyContent: 'center',
      paddingVertical: HIT_SLOP_VERTICAL,
    },
    track: {
      height: TRACK_HEIGHT,
      borderRadius: theme.radius.full,
      backgroundColor: theme.colors.border,
    },
    filledTrack: {
      position: 'absolute',
      height: TRACK_HEIGHT,
      borderRadius: theme.radius.full,
      backgroundColor: theme.colors.primary,
    },
    thumb: {
      position: 'absolute',
      width: THUMB_SIZE,
      height: THUMB_SIZE,
      borderRadius: theme.radius.full,
      backgroundColor: theme.colors.primary,
      marginLeft: -THUMB_HALF,
      top: -THUMB_HALF + TRACK_HEIGHT / 2,
      ...theme.elevation[2],
    },
  });
}
