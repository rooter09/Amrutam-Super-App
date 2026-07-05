import type {Animations} from './animations';
import {animations} from './animations';
import type {ColorTokens} from './colors';
import {darkColors, lightColors} from './colors';
import type {ElevationLevel, ElevationStyle} from './elevation';
import {createElevation} from './elevation';
import type {Radius} from './radius';
import {radius} from './radius';
import type {Spacing} from './spacing';
import {spacing} from './spacing';
import {typography} from './typography';

export type ColorScheme = 'light' | 'dark';
export type ThemeMode = ColorScheme | 'system';

export interface Theme {
  mode: ColorScheme;
  colors: ColorTokens;
  spacing: Spacing;
  radius: Radius;
  typography: typeof typography;
  elevation: Record<ElevationLevel, ElevationStyle>;
  animations: Animations;
}

export const lightTheme: Theme = {
  mode: 'light',
  colors: lightColors,
  spacing,
  radius,
  typography,
  elevation: createElevation(lightColors.shadow),
  animations,
};

export const darkTheme: Theme = {
  mode: 'dark',
  colors: darkColors,
  spacing,
  radius,
  typography,
  elevation: createElevation(darkColors.shadow),
  animations,
};
