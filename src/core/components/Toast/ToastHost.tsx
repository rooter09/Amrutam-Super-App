import type {ReactElement} from 'react';
import {memo, useCallback, useEffect, useMemo, useState} from 'react';

import {View} from 'react-native';

import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {Toast} from './Toast';
import {makeStyles} from './ToastHost.styles';
import type {ToastItem} from './ToastManager';
import {ToastManager} from './ToastManager';

function ToastHostBase(): ReactElement | null {
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => makeStyles(), []);
  const [item, setItem] = useState<ToastItem | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(
    () =>
      ToastManager.subscribe(next => {
        if (next) {
          setItem(next);
          setVisible(true);
        } else {
          setVisible(false);
        }
      }),
    [],
  );

  const handleExited = useCallback(() => setItem(null), []);

  if (!item) return null;

  return (
    <View style={[styles.host, {marginTop: insets.top}]} pointerEvents="box-none">
      <Toast
        key={item.id}
        message={item.message}
        type={item.type}
        visible={visible}
        onExited={handleExited}
        testID="toast"
      />
    </View>
  );
}

export const ToastHost = memo(ToastHostBase);
ToastHost.displayName = 'ToastHost';
