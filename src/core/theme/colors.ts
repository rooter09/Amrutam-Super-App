export const palette = {
  emerald50: '#ecfdf5',
  emerald100: '#d1fae5',
  emerald500: '#10b981',
  emerald600: '#059669',
  emerald700: '#047857',

  gray50: '#f9fafb',
  gray100: '#f3f4f6',
  gray200: '#e5e7eb',
  gray400: '#9ca3af',
  gray500: '#6b7280',
  gray700: '#374151',
  gray900: '#111827',

  slate800: '#1e293b',
  slate900: '#0f172a',
  slate100: '#f1f5f9',

  white: '#ffffff',
  black: '#000000',

  red500: '#ef4444',
  amber500: '#f59e0b',
  blue500: '#3b82f6',
} as const;

export const semanticPalette = {
  error: palette.red500,
  warning: palette.amber500,
  success: palette.emerald500,
  info: palette.blue500,
} as const;

export interface ColorTokens {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  background: string;
  surface: string;
  surfaceVariant: string;
  text: string;
  textSecondary: string;
  textInverse: string;
  border: string;
  overlay: string;
  disabled: string;
  shadow: string;
  error: string;
  warning: string;
  success: string;
  info: string;
}

export const lightColors: ColorTokens = {
  primary: palette.emerald500,
  primaryDark: palette.emerald700,
  primaryLight: palette.emerald100,
  background: palette.gray50,
  surface: palette.white,
  surfaceVariant: palette.gray100,
  text: palette.gray900,
  textSecondary: palette.gray500,
  textInverse: palette.white,
  border: palette.gray200,
  overlay: 'rgba(15, 23, 42, 0.5)',
  disabled: palette.gray400,
  shadow: palette.black,
  error: semanticPalette.error,
  warning: semanticPalette.warning,
  success: semanticPalette.success,
  info: semanticPalette.info,
};

export const darkColors: ColorTokens = {
  primary: palette.emerald500,
  primaryDark: palette.emerald700,
  primaryLight: palette.emerald600,
  background: palette.slate900,
  surface: palette.slate800,
  surfaceVariant: palette.gray700,
  text: palette.slate100,
  textSecondary: palette.gray400,
  textInverse: palette.gray900,
  border: palette.gray700,
  overlay: 'rgba(0, 0, 0, 0.6)',
  disabled: palette.gray700,
  shadow: palette.black,
  error: semanticPalette.error,
  warning: semanticPalette.warning,
  success: semanticPalette.success,
  info: semanticPalette.info,
};
