import type {ReactElement} from 'react';
import {memo, useMemo} from 'react';

import {View} from 'react-native';

import {useTheme} from '@/core/theme';

import {makeStyles} from './Divider.styles';

const DEFAULT_THICKNESS = 1;

export type DividerOrientation = 'horizontal' | 'vertical';

export interface DividerProps {
  orientation?: DividerOrientation;
  color?: string;
  thickness?: number;
  testID?: string;
}

function DividerBase({
  orientation = 'horizontal',
  color,
  thickness = DEFAULT_THICKNESS,
  testID,
}: DividerProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(), []);
  const dimensionStyle = orientation === 'horizontal' ? {height: thickness} : {width: thickness};

  return (
    <View
      style={[styles.base, dimensionStyle, {backgroundColor: color ?? theme.colors.border}]}
      testID={testID}
    />
  );
}

export const Divider = memo(DividerBase);
Divider.displayName = 'Divider';
