import type {ReactElement} from 'react';
import {memo, useMemo} from 'react';

import {Modal, View} from 'react-native';

import {useTheme} from '@/core/theme';

import {LoadingSpinner} from '../LoadingSpinner';

import {makeStyles} from './LoadingOverlay.styles';

export interface LoadingOverlayProps {
  visible: boolean;
  message?: string;
  testID?: string;
}

function LoadingOverlayBase({visible, message, testID}: LoadingOverlayProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <Modal visible={visible} transparent animationType="fade" testID={testID} statusBarTranslucent>
      <View
        style={styles.overlay}
        accessibilityViewIsModal
        accessibilityRole="alert"
        accessibilityLabel={message ?? 'Loading'}>
        <LoadingSpinner size="lg" label={message} />
      </View>
    </Modal>
  );
}

export const LoadingOverlay = memo(LoadingOverlayBase);
LoadingOverlay.displayName = 'LoadingOverlay';
