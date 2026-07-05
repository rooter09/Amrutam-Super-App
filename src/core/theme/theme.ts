import {palette} from './colors';

export interface Theme {
  colors: {
    primary: string;
    primaryDark: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
  };
  spacing: {xs: number; sm: number; md: number; lg: number; xl: number; xxl: number};
  radii: {sm: number; md: number; lg: number; full: number};
}

export const lightTheme: Theme = {
  colors: {
    primary: palette.emerald500,
    primaryDark: palette.emerald700,
    background: palette.gray50,
    surface: '#ffffff',
    text: palette.gray900,
    textSecondary: '#6b7280',
    border: '#e5e7eb',
    error: palette.error,
    success: palette.success,
  },
  spacing: {xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48},
  radii: {sm: 4, md: 8, lg: 16, full: 9999},
};

export const darkTheme: Theme = {
  ...lightTheme,
  colors: {
    ...lightTheme.colors,
    background: '#0f172a',
    surface: '#1e293b',
    text: '#f1f5f9',
  },
};
