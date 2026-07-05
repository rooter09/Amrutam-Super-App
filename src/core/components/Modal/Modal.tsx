import type {ReactElement, ReactNode} from 'react';
import {memo, useEffect, useMemo, useRef, useState} from 'react';

import {
  Animated,
  KeyboardAvoidingView,
  Modal as RNModal,
  Platform,
  Pressable,
  ScrollView,
  View,
} from 'react-native';

import {useTheme} from '@/core/theme';

import {IconButton} from '../IconButton';
import {Typography} from '../Text';

import type {ModalSize} from './Modal.styles';
import {makeStyles} from './Modal.styles';

export type {ModalSize} from './Modal.styles';

export interface ModalProps {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string | undefined;
  size?: ModalSize;
  dismissOnBackdropPress?: boolean;
  testID?: string | undefined;
}

const SHEET_OFFSCREEN_Y = 600;
const CLOSE_GLYPH = '✕';

function ModalBase({
  visible,
  onClose,
  children,
  title,
  size = 'md',
  dismissOnBackdropPress = true,
  testID,
}: ModalProps): ReactElement | null {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [isMounted, setIsMounted] = useState(visible);
  const translateY = useRef(new Animated.Value(SHEET_OFFSCREEN_Y)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) setIsMounted(true);
  }, [visible]);

  useEffect(() => {
    if (!isMounted) return undefined;

    const animation = Animated.parallel([
      Animated.timing(backdropOpacity, {
        toValue: visible ? 1 : 0,
        duration: theme.animations.durations.normal,
        easing: visible ? theme.animations.easing.decelerate : theme.animations.easing.accelerate,
        useNativeDriver: true,
      }),
      visible
        ? Animated.spring(translateY, {
            toValue: 0,
            damping: theme.animations.springs.gentle.damping,
            stiffness: theme.animations.springs.gentle.stiffness,
            mass: theme.animations.springs.gentle.mass,
            useNativeDriver: true,
          })
        : Animated.timing(translateY, {
            toValue: SHEET_OFFSCREEN_Y,
            duration: theme.animations.durations.normal,
            easing: theme.animations.easing.accelerate,
            useNativeDriver: true,
          }),
    ]);

    animation.start(({finished}) => {
      if (finished && !visible) setIsMounted(false);
    });

    return () => animation.stop();
  }, [visible, isMounted, backdropOpacity, translateY, theme]);

  if (!isMounted) return null;

  return (
    <RNModal
      visible={isMounted}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
      testID={testID}>
      <View style={styles.overlay}>
        <Animated.View style={[styles.backdrop, {opacity: backdropOpacity}]}>
          <Pressable
            style={styles.backdropPressable}
            onPress={dismissOnBackdropPress ? onClose : undefined}
            accessibilityRole="button"
            accessibilityLabel="Dismiss"
            testID={testID ? `${testID}-backdrop` : undefined}
          />
        </Animated.View>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboardAvoiding}>
          <Animated.View
            style={[styles.sheet, styles[size], {transform: [{translateY}]}]}
            accessibilityViewIsModal>
            {title ? (
              <View style={styles.header}>
                <Typography variant="h5" weight="semiBold">
                  {title}
                </Typography>
                <IconButton
                  icon={<Typography variant="h5">{CLOSE_GLYPH}</Typography>}
                  onPress={onClose}
                  accessibilityLabel="Close"
                  size="sm"
                  variant="ghost"
                />
              </View>
            ) : null}
            <ScrollView
              contentContainerStyle={styles.body}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}>
              {children}
            </ScrollView>
          </Animated.View>
        </KeyboardAvoidingView>
      </View>
    </RNModal>
  );
}

export const Modal = memo(ModalBase);
Modal.displayName = 'Modal';
