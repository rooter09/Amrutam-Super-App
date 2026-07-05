import type {ReactElement, ReactNode} from 'react';
import {memo, useMemo} from 'react';

import {View} from 'react-native';

import {useTheme} from '@/core/theme';

import {Button} from '../Button';
import {Typography} from '../Text';

import {makeStyles} from './EmptyState.styles';

export interface EmptyStateAction {
  label: string;
  onPress: () => void;
}

export type EmptyStateTone = 'neutral' | 'error';

export interface EmptyStateProps {
  title: string;
  icon?: ReactNode;
  subtitle?: string;
  action?: EmptyStateAction;
  tone?: EmptyStateTone;
  accessibilityLiveRegion?: 'none' | 'polite' | 'assertive';
  testID?: string;
}

function EmptyStateBase({
  title,
  icon,
  subtitle,
  action,
  tone = 'neutral',
  accessibilityLiveRegion,
  testID,
}: EmptyStateProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const titleColor = tone === 'error' ? theme.colors.error : theme.colors.text;

  return (
    <View
      style={styles.container}
      testID={testID}
      accessibilityRole="text"
      accessibilityLiveRegion={accessibilityLiveRegion}>
      {icon ? <View style={styles.icon}>{icon}</View> : null}
      <Typography variant="h5" color={titleColor} weight="semiBold">
        {title}
      </Typography>
      {subtitle ? (
        <Typography variant="bodySmall" color={theme.colors.textSecondary} numberOfLines={4}>
          {subtitle}
        </Typography>
      ) : null}
      {action ? (
        <View style={styles.action}>
          <Button
            label={action.label}
            onPress={action.onPress}
            variant={tone === 'error' ? 'danger' : 'primary'}
            size="sm"
          />
        </View>
      ) : null}
    </View>
  );
}

export const EmptyState = memo(EmptyStateBase);
EmptyState.displayName = 'EmptyState';
