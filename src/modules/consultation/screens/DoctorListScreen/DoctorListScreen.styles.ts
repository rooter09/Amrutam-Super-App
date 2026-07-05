import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    container: {flex: 1, backgroundColor: theme.colors.background},
    searchRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      paddingTop: theme.spacing.sm,
      paddingBottom: theme.spacing.xs,
    },
    searchBarFlex: {flex: 1},
    filterButtonWrapper: {position: 'relative'},
    filterBadge: {
      position: 'absolute',
      top: -4,
      right: -4,
    },
    content: {flex: 1},
    listContent: {paddingVertical: theme.spacing.md, flexGrow: 1},
    skeletonList: {flex: 1, paddingTop: theme.spacing.md},
    footer: {paddingVertical: theme.spacing.md},
    stateContainer: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  });
}
