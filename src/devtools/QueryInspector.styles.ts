import {StyleSheet} from 'react-native';

import type {Theme} from '@/core/theme';

const FLOATING_BUTTON_OFFSET = 24;

export function makeStyles(theme: Theme): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    floatingButtonContainer: {
      position: 'absolute',
      right: FLOATING_BUTTON_OFFSET,
      bottom: FLOATING_BUTTON_OFFSET,
      zIndex: 999,
    },
    section: {marginBottom: theme.spacing.lg},
    sectionTitle: {marginBottom: theme.spacing.sm},
    statsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing.sm,
    },
    statTile: {
      flexGrow: 1,
      minWidth: 96,
      backgroundColor: theme.colors.surfaceVariant,
      borderRadius: theme.radius.md,
      padding: theme.spacing.sm,
    },
    statValue: {marginBottom: theme.spacing.xs},
    row: {
      backgroundColor: theme.colors.surfaceVariant,
      borderRadius: theme.radius.md,
      padding: theme.spacing.sm,
      marginBottom: theme.spacing.sm,
    },
    rowHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: theme.spacing.xs,
    },
    badgeRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing.xs,
      marginBottom: theme.spacing.xs,
    },
    metaRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing.md,
      marginBottom: theme.spacing.sm,
    },
    actionsRow: {
      flexDirection: 'row',
      gap: theme.spacing.sm,
    },
    emptyContainer: {
      alignItems: 'center',
      padding: theme.spacing.lg,
    },
  });
}
