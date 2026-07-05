import type {ReactElement, ReactNode} from 'react';
import {memo, useCallback, useMemo, useState} from 'react';

import {TextInput, View} from 'react-native';

import {useTheme} from '@/core/theme';

import {Typography} from '../Text';

import {makeStyles} from './Input.styles';

export interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  label?: string;
  placeholder?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  secureTextEntry?: boolean;
  editable?: boolean;
  multiline?: boolean;
  maxLength?: number;
  accessibilityLabel?: string;
  testID?: string;
}

function InputBase({
  value,
  onChangeText,
  label,
  placeholder,
  error,
  hint,
  leftIcon,
  rightIcon,
  secureTextEntry = false,
  editable = true,
  multiline = false,
  maxLength,
  accessibilityLabel,
  testID,
}: InputProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = useCallback(() => setIsFocused(true), []);
  const handleBlur = useCallback(() => setIsFocused(false), []);

  const borderStyle = error
    ? styles.borderError
    : isFocused
      ? styles.borderFocused
      : styles.borderDefault;

  return (
    <View style={styles.container}>
      {label ? (
        <Typography variant="bodySmall" color={theme.colors.textSecondary}>
          {label}
        </Typography>
      ) : null}
      <View style={[styles.field, borderStyle, !editable ? styles.disabled : null]}>
        {leftIcon ? <View style={styles.iconLeft}>{leftIcon}</View> : null}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textSecondary}
          secureTextEntry={secureTextEntry}
          editable={editable}
          multiline={multiline}
          maxLength={maxLength}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={styles.input}
          accessibilityLabel={accessibilityLabel ?? label}
          testID={testID}
        />
        {rightIcon ? <View style={styles.iconRight}>{rightIcon}</View> : null}
      </View>
      <View style={styles.footerRow}>
        {error ? (
          <Typography
            variant="caption"
            color={theme.colors.error}
            accessibilityLiveRegion="assertive">
            {error}
          </Typography>
        ) : hint ? (
          <Typography variant="caption" color={theme.colors.textSecondary}>
            {hint}
          </Typography>
        ) : (
          <View />
        )}
        {maxLength ? (
          <Typography variant="caption" color={theme.colors.textSecondary}>
            {`${value.length}/${maxLength}`}
          </Typography>
        ) : null}
      </View>
    </View>
  );
}

export const Input = memo(InputBase);
Input.displayName = 'Input';
