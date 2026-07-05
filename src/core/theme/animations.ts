import type {EasingFunction} from 'react-native';
import {Easing} from 'react-native';

export const durations = {
  fast: 150,
  normal: 250,
  slow: 400,
} as const;

export const easing: Record<'standard' | 'decelerate' | 'accelerate', EasingFunction> = {
  standard: Easing.bezier(0.4, 0.0, 0.2, 1),
  decelerate: Easing.out(Easing.cubic),
  accelerate: Easing.in(Easing.cubic),
};

export interface SpringConfig {
  damping: number;
  stiffness: number;
  mass: number;
}

export const springs: Record<'gentle' | 'snappy', SpringConfig> = {
  gentle: {damping: 18, stiffness: 120, mass: 1},
  snappy: {damping: 20, stiffness: 220, mass: 0.9},
};

export const animations = {
  durations,
  easing,
  springs,
};

export type Animations = typeof animations;
