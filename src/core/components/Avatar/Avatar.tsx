import type {ComponentProps, ReactElement} from 'react';
import {memo, useMemo} from 'react';

import {View} from 'react-native';

import FastImage from 'react-native-fast-image';

import {palette, useTheme} from '@/core/theme';

import {Typography} from '../Text';

import type {AvatarSize} from './Avatar.styles';
import {makeStyles} from './Avatar.styles';

export type {AvatarSize} from './Avatar.styles';

type FastImageStyle = ComponentProps<typeof FastImage>['style'];

export interface AvatarProps {
  fallbackText: string;
  uri?: string | null;
  size?: AvatarSize;
  accessibilityLabel?: string;
  testID?: string;
}

const FALLBACK_COLORS = [
  palette.emerald500,
  palette.blue500,
  palette.amber500,
  palette.red500,
  palette.emerald700,
] as const;

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function getInitials(text: string): string {
  const parts = text.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  const first = parts[0] ?? '';
  if (parts.length === 1) return first.slice(0, 2).toUpperCase();
  const last = parts[parts.length - 1] ?? '';
  return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
}

function AvatarBase({
  fallbackText,
  uri,
  size = 'md',
  accessibilityLabel,
  testID,
}: AvatarProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const initials = useMemo(() => getInitials(fallbackText), [fallbackText]);
  const backgroundColor = useMemo(
    () => FALLBACK_COLORS[hashString(fallbackText) % FALLBACK_COLORS.length],
    [fallbackText],
  );

  if (uri) {
    return (
      <FastImage
        source={{uri}}
        style={[styles.base, styles[size]] as unknown as FastImageStyle}
        accessibilityLabel={accessibilityLabel ?? fallbackText}
        {...(testID ? {testID} : null)}
      />
    );
  }

  return (
    <View
      style={[styles.base, styles[size], {backgroundColor}]}
      testID={testID}
      accessibilityLabel={accessibilityLabel ?? fallbackText}>
      <Typography variant="bodySmall" color={theme.colors.textInverse} weight="semiBold">
        {initials}
      </Typography>
    </View>
  );
}

export const Avatar = memo(AvatarBase);
Avatar.displayName = 'Avatar';
