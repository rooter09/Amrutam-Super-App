import type {TextStyle} from 'react-native';
import {Platform} from 'react-native';

export const fontFamily = {
  regular: Platform.select({ios: 'System', android: 'sans-serif', default: 'System'}),
  medium: Platform.select({ios: 'System', android: 'sans-serif-medium', default: 'System'}),
  bold: Platform.select({ios: 'System', android: 'sans-serif', default: 'System'}),
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
} as const satisfies Record<string, TextStyle['fontWeight']>;

export interface TypographyVariant {
  fontSize: number;
  lineHeight: number;
  fontWeight: NonNullable<TextStyle['fontWeight']>;
  fontFamily: string;
}

export const typography = {
  h1: {fontSize: 32, lineHeight: 40, fontWeight: fontWeight.bold, fontFamily: fontFamily.bold},
  h2: {fontSize: 28, lineHeight: 36, fontWeight: fontWeight.bold, fontFamily: fontFamily.bold},
  h3: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: fontWeight.semiBold,
    fontFamily: fontFamily.medium,
  },
  h4: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: fontWeight.semiBold,
    fontFamily: fontFamily.medium,
  },
  h5: {fontSize: 18, lineHeight: 24, fontWeight: fontWeight.medium, fontFamily: fontFamily.medium},
  h6: {fontSize: 16, lineHeight: 22, fontWeight: fontWeight.medium, fontFamily: fontFamily.medium},
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: fontWeight.regular,
    fontFamily: fontFamily.regular,
  },
  bodySmall: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: fontWeight.regular,
    fontFamily: fontFamily.regular,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: fontWeight.regular,
    fontFamily: fontFamily.regular,
  },
  overline: {
    fontSize: 10,
    lineHeight: 14,
    fontWeight: fontWeight.medium,
    fontFamily: fontFamily.medium,
  },
} as const satisfies Record<string, TypographyVariant>;

export type TypographyVariantName = keyof typeof typography;
