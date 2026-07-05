import type {ReactElement, ReactNode} from 'react';
import {memo, useMemo} from 'react';

import {Text as RNText} from 'react-native';
import type {TextStyle} from 'react-native';

import type {TypographyVariantName} from '@/core/theme';
import {fontWeight, useTheme} from '@/core/theme';

import {makeStyles} from './Typography.styles';

export interface TypographyProps {
  children: ReactNode;
  variant?: TypographyVariantName;
  color?: string | undefined;
  weight?: keyof typeof fontWeight | undefined;
  numberOfLines?: number | undefined;
  accessibilityLabel?: string;
  accessibilityLiveRegion?: 'none' | 'polite' | 'assertive';
  testID?: string;
}

function TypographyBase({
  children,
  variant = 'body',
  color,
  weight,
  numberOfLines,
  accessibilityLabel,
  accessibilityLiveRegion,
  testID,
}: TypographyProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  const dynamicStyle = useMemo<TextStyle>(() => {
    const style: TextStyle = {color: color ?? theme.colors.text};
    if (weight) style.fontWeight = fontWeight[weight];
    return style;
  }, [color, weight, theme]);

  return (
    <RNText
      style={[styles[variant], dynamicStyle]}
      numberOfLines={numberOfLines}
      accessibilityLabel={accessibilityLabel}
      accessibilityLiveRegion={accessibilityLiveRegion}
      testID={testID}>
      {children}
    </RNText>
  );
}

export const Typography = memo(TypographyBase);
Typography.displayName = 'Typography';
