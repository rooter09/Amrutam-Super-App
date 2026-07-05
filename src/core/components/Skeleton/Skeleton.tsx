import type {ReactElement} from 'react';
import {Fragment, memo, useEffect, useMemo, useRef} from 'react';

import type {DimensionValue} from 'react-native';
import {Animated} from 'react-native';

import {useTheme} from '@/core/theme';

import {makeStyles} from './Skeleton.styles';

export type SkeletonVariant = 'rect' | 'circle' | 'text';

export interface SkeletonProps {
  width?: DimensionValue;
  height?: number;
  variant?: SkeletonVariant;
  lines?: number;
  testID?: string;
}

const SHIMMER_MIN_OPACITY = 0.35;
const SHIMMER_MAX_OPACITY = 0.85;
const DEFAULT_WIDTH: DimensionValue = '100%';
const DEFAULT_HEIGHT = 16;
const DEFAULT_LINES = 1;

function SkeletonBase({
  width = DEFAULT_WIDTH,
  height = DEFAULT_HEIGHT,
  variant = 'rect',
  lines = DEFAULT_LINES,
  testID,
}: SkeletonProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const opacity = useRef(new Animated.Value(SHIMMER_MIN_OPACITY)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: SHIMMER_MAX_OPACITY,
          duration: theme.animations.durations.slow,
          easing: theme.animations.easing.standard,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: SHIMMER_MIN_OPACITY,
          duration: theme.animations.durations.slow,
          easing: theme.animations.easing.standard,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity, theme]);

  const shapeStyle =
    variant === 'circle' ? styles.circle : variant === 'text' ? styles.text : styles.rect;
  const blockHeight = variant === 'circle' && typeof width === 'number' ? width : height;

  if (variant === 'text' && lines > 1) {
    return (
      <Fragment>
        {Array.from({length: lines}).map((_, index) => (
          <Animated.View
            key={`skeleton-line-${index}`}
            style={[
              styles.base,
              shapeStyle,
              {
                width,
                height,
                opacity,
                marginBottom: index < lines - 1 ? theme.spacing.xs : 0,
              },
            ]}
            testID={testID}
            accessibilityLabel="Loading"
            accessibilityRole="progressbar"
          />
        ))}
      </Fragment>
    );
  }

  return (
    <Animated.View
      style={[styles.base, shapeStyle, {width, height: blockHeight, opacity}]}
      testID={testID}
      accessibilityLabel="Loading"
      accessibilityRole="progressbar"
    />
  );
}

export const Skeleton = memo(SkeletonBase);
Skeleton.displayName = 'Skeleton';
