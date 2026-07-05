import type {ReactElement} from 'react';
import {memo, useMemo} from 'react';

import {ActivityIndicator, View} from 'react-native';

import {useTheme} from '@/core/theme';

import {Typography} from '../Text';

import {makeStyles} from './LoadingSpinner.styles';

export type LoadingSpinnerSize = 'sm' | 'lg';

const INDICATOR_SIZE: Record<LoadingSpinnerSize, 'small' | 'large'> = {sm: 'small', lg: 'large'};

export interface LoadingSpinnerProps {
  size?: LoadingSpinnerSize;
  color?: string;
  label?: string | undefined;
  testID?: string;
}

function LoadingSpinnerBase({
  size = 'sm',
  color,
  label,
  testID,
}: LoadingSpinnerProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <View
      style={styles.container}
      testID={testID}
      accessibilityRole="progressbar"
      accessibilityLabel={label ?? 'Loading'}>
      <ActivityIndicator size={INDICATOR_SIZE[size]} color={color ?? theme.colors.primary} />
      {label ? (
        <Typography variant="bodySmall" color={theme.colors.textSecondary}>
          {label}
        </Typography>
      ) : null}
    </View>
  );
}

export const LoadingSpinner = memo(LoadingSpinnerBase);
LoadingSpinner.displayName = 'LoadingSpinner';
