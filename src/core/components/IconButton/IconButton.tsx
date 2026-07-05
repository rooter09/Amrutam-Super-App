import type {ReactElement, ReactNode} from 'react';
import {memo, useCallback, useMemo} from 'react';

import {ActivityIndicator, Pressable} from 'react-native';

import {useTheme} from '@/core/theme';

import type {IconButtonSize} from './IconButton.styles';
import {makeStyles} from './IconButton.styles';

export type {IconButtonSize} from './IconButton.styles';
export type IconButtonVariant = 'filled' | 'outline' | 'ghost';

export interface IconButtonProps {
  icon: ReactNode;
  onPress: () => void;
  accessibilityLabel: string;
  size?: IconButtonSize;
  variant?: IconButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  testID?: string;
}

function IconButtonBase({
  icon,
  onPress,
  accessibilityLabel,
  size = 'md',
  variant = 'ghost',
  disabled = false,
  loading = false,
  testID,
}: IconButtonProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const isDisabled = disabled || loading;

  const handlePress = useCallback(() => {
    if (!isDisabled) onPress();
  }, [isDisabled, onPress]);

  return (
    <Pressable
      onPress={handlePress}
      disabled={isDisabled}
      hitSlop={8}
      style={({pressed}) => [
        styles.base,
        styles[size],
        styles[variant],
        isDisabled ? styles.disabled : null,
        pressed ? styles.pressed : null,
      ]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{disabled: isDisabled, busy: loading}}
      testID={testID}>
      {loading ? <ActivityIndicator size="small" color={theme.colors.primary} /> : icon}
    </Pressable>
  );
}

export const IconButton = memo(IconButtonBase);
IconButton.displayName = 'IconButton';
