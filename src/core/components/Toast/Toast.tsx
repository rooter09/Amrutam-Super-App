import type {ReactElement} from 'react';
import {memo, useEffect, useMemo, useRef} from 'react';

import {Animated} from 'react-native';

import {useTheme} from '@/core/theme';

import {Typography} from '../Text';

import {makeStyles} from './Toast.styles';
import type {ToastType} from './ToastManager';

export interface ToastProps {
  message: string;
  type: ToastType;
  visible: boolean;
  onExited?: () => void;
  testID?: string;
}

const OFFSCREEN_OFFSET = -100;

function ToastBase({message, type, visible, onExited, testID}: ToastProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const translateY = useRef(new Animated.Value(OFFSCREEN_OFFSET)).current;

  useEffect(() => {
    const animation = Animated.timing(translateY, {
      toValue: visible ? 0 : OFFSCREEN_OFFSET,
      duration: theme.animations.durations.normal,
      easing: visible ? theme.animations.easing.decelerate : theme.animations.easing.accelerate,
      useNativeDriver: true,
    });

    animation.start(({finished}) => {
      if (finished && !visible) onExited?.();
    });

    return () => animation.stop();
  }, [visible, translateY, theme, onExited]);

  return (
    <Animated.View
      style={[styles.container, styles[type], {transform: [{translateY}]}]}
      testID={testID}
      accessibilityRole="alert"
      accessibilityLiveRegion={type === 'error' ? 'assertive' : 'polite'}>
      <Typography variant="bodySmall" color={theme.colors.textInverse} weight="medium">
        {message}
      </Typography>
    </Animated.View>
  );
}

export const Toast = memo(ToastBase);
Toast.displayName = 'Toast';
