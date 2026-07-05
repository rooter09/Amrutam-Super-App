import type {ReactElement} from 'react';
import {memo, useCallback, useMemo, useRef, useState} from 'react';

import type {AccessibilityActionEvent, LayoutChangeEvent} from 'react-native';
import {PanResponder, View} from 'react-native';

import {Typography} from '@/core/components';
import {useTheme} from '@/core/theme';

import {makeStyles} from './FilterSlider.styles';

export interface FilterSliderProps {
  label: string;
  value: number;
  minimumValue: number;
  maximumValue: number;
  step?: number;
  formatValue?: (value: number) => string;
  onValueChange: (value: number) => void;
  testID?: string;
}

const DEFAULT_STEP = 1;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function roundToStep(value: number, step: number): number {
  return Math.round(value / step) * step;
}

function FilterSliderBase({
  label,
  value,
  minimumValue,
  maximumValue,
  step = DEFAULT_STEP,
  formatValue,
  onValueChange,
  testID,
}: FilterSliderProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [trackWidth, setTrackWidth] = useState(0);
  const valueRef = useRef(value);
  valueRef.current = value;

  const range = maximumValue - minimumValue;
  const percent = range > 0 ? clamp((value - minimumValue) / range, 0, 1) : 0;

  const handleLayout = useCallback((event: LayoutChangeEvent) => {
    setTrackWidth(event.nativeEvent.layout.width);
  }, []);

  const updateFromLocationX = useCallback(
    (locationX: number) => {
      if (trackWidth <= 0) return;
      const clampedX = clamp(locationX, 0, trackWidth);
      const rawValue = minimumValue + (clampedX / trackWidth) * range;
      const steppedValue = clamp(roundToStep(rawValue, step), minimumValue, maximumValue);
      if (steppedValue !== valueRef.current) onValueChange(steppedValue);
    },
    [trackWidth, minimumValue, maximumValue, range, step, onValueChange],
  );

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: event => updateFromLocationX(event.nativeEvent.locationX),
        onPanResponderMove: event => updateFromLocationX(event.nativeEvent.locationX),
      }),
    [updateFromLocationX],
  );

  const increment = useCallback(() => {
    onValueChange(clamp(valueRef.current + step, minimumValue, maximumValue));
  }, [step, minimumValue, maximumValue, onValueChange]);

  const decrement = useCallback(() => {
    onValueChange(clamp(valueRef.current - step, minimumValue, maximumValue));
  }, [step, minimumValue, maximumValue, onValueChange]);

  const handleAccessibilityAction = useCallback(
    (event: AccessibilityActionEvent) => {
      if (event.nativeEvent.actionName === 'increment') increment();
      else if (event.nativeEvent.actionName === 'decrement') decrement();
    },
    [increment, decrement],
  );

  const displayValue = formatValue ? formatValue(value) : String(value);

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Typography variant="bodySmall" weight="semiBold">
          {label}
        </Typography>
        <Typography variant="bodySmall" color={theme.colors.primary} weight="semiBold">
          {displayValue}
        </Typography>
      </View>
      <View
        style={styles.trackTouchArea}
        onLayout={handleLayout}
        {...panResponder.panHandlers}
        accessibilityRole="adjustable"
        accessibilityLabel={label}
        accessibilityValue={{min: minimumValue, max: maximumValue, now: value, text: displayValue}}
        accessibilityActions={[{name: 'increment'}, {name: 'decrement'}]}
        onAccessibilityAction={handleAccessibilityAction}
        testID={testID}>
        <View style={styles.track}>
          <View style={[styles.filledTrack, {width: `${percent * 100}%`}]} />
          <View style={[styles.thumb, {left: `${percent * 100}%`}]} />
        </View>
      </View>
    </View>
  );
}

export const FilterSlider = memo(FilterSliderBase);
FilterSlider.displayName = 'FilterSlider';
