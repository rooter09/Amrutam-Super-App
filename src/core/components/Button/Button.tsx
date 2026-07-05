import type {ReactElement, ReactNode} from 'react';
import {memo, useCallback, useMemo} from 'react';

import {ActivityIndicator, Pressable, View} from 'react-native';

import {useTheme} from '@/core/theme';

import {Typography} from '../Text';

import {makeStyles} from './Button.styles';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  accessibilityLabel?: string;
  testID?: string;
}

function ButtonBase({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  accessibilityLabel,
  testID,
}: ButtonProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const isDisabled = disabled || loading;

  const textColor = useMemo(() => {
    switch (variant) {
      case 'primary':
      case 'danger':
        return theme.colors.textInverse;
      case 'secondary':
        return theme.colors.primaryDark;
      case 'outline':
      case 'ghost':
      default:
        return theme.colors.primary;
    }
  }, [variant, theme]);

  const handlePress = useCallback(() => {
    if (!isDisabled) onPress();
  }, [isDisabled, onPress]);

  return (
    <Pressable
      onPress={handlePress}
      disabled={isDisabled}
      hitSlop={4}
      style={({pressed}) => [
        styles.base,
        styles[size],
        styles[variant],
        isDisabled ? styles.disabled : null,
        pressed ? styles.pressed : null,
      ]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{disabled: isDisabled, busy: loading}}
      testID={testID}>
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        <>
          {leftIcon ? <View style={styles.iconSpacing}>{leftIcon}</View> : null}
          <Typography
            variant={size === 'sm' ? 'bodySmall' : 'body'}
            color={textColor}
            weight="semiBold">
            {label}
          </Typography>
          {rightIcon ? <View style={styles.iconSpacing}>{rightIcon}</View> : null}
        </>
      )}
    </Pressable>
  );
}

export const Button = memo(ButtonBase);
Button.displayName = 'Button';
