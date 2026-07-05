import type {ReactElement} from 'react';
import {memo, useMemo} from 'react';

import {View} from 'react-native';

import type {Theme} from '@/core/theme';
import {useTheme} from '@/core/theme';

import {Typography} from '../Text';

import {makeStyles} from './Badge.styles';

export type BadgeStatus = 'success' | 'warning' | 'error' | 'info' | 'neutral';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps {
  label?: string;
  status?: BadgeStatus;
  size?: BadgeSize;
  dot?: boolean;
  accessibilityLabel?: string;
  testID?: string;
}

function statusColorMap(theme: Theme): Record<BadgeStatus, string> {
  return {
    success: theme.colors.success,
    warning: theme.colors.warning,
    error: theme.colors.error,
    info: theme.colors.info,
    neutral: theme.colors.textSecondary,
  };
}

function BadgeBase({
  label,
  status = 'neutral',
  size = 'md',
  dot = false,
  accessibilityLabel,
  testID,
}: BadgeProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const statusColor = useMemo(() => statusColorMap(theme)[status], [theme, status]);

  if (dot) {
    return (
      <View
        style={[styles.dot, {backgroundColor: statusColor}]}
        testID={testID}
        accessibilityLabel={accessibilityLabel ?? label}
      />
    );
  }

  return (
    <View
      style={[styles.base, styles[size]]}
      testID={testID}
      accessibilityLabel={accessibilityLabel ?? label}>
      <View style={[styles.indicator, {backgroundColor: statusColor}]} />
      <Typography variant="caption" color={statusColor} weight="medium">
        {label}
      </Typography>
    </View>
  );
}

export const Badge = memo(BadgeBase);
Badge.displayName = 'Badge';
