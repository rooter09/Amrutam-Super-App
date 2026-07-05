import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    h1: {...theme.typography.h1},
    h2: {...theme.typography.h2},
    h3: {...theme.typography.h3},
    h4: {...theme.typography.h4},
    h5: {...theme.typography.h5},
    h6: {...theme.typography.h6},
    body: {...theme.typography.body},
    bodySmall: {...theme.typography.bodySmall},
    caption: {...theme.typography.caption},
    overline: {...theme.typography.overline},
  });
}
