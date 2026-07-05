export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export type SpacingToken = keyof typeof spacing;
export type Spacing = typeof spacing;

/** Minimum accessible touch target size (WCAG 2.5.5 / RN accessibility guidance). */
export const MIN_TOUCH_TARGET = 44;
