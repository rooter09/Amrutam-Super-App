import type {PropsWithChildren, ReactElement} from 'react';
import {Fragment, useCallback, useMemo, useState} from 'react';

import {View} from 'react-native';

import {IconButton, Typography} from '@/core/components';
import {useTheme} from '@/core/theme';

import {QueryInspector} from './QueryInspector';
import {makeStyles} from './QueryInspector.styles';

const DEBUG_GLYPH = '🐞';

function QueryInspectorProviderDev({children}: PropsWithChildren): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [visible, setVisible] = useState(false);

  const handleOpen = useCallback(() => setVisible(true), []);
  const handleClose = useCallback(() => setVisible(false), []);

  return (
    <Fragment>
      {children}
      <View style={styles.floatingButtonContainer} pointerEvents="box-none">
        <IconButton
          icon={<Typography variant="body">{DEBUG_GLYPH}</Typography>}
          onPress={handleOpen}
          accessibilityLabel="Open React Query inspector"
          variant="filled"
          testID="query-inspector-toggle"
        />
      </View>
      <QueryInspector visible={visible} onClose={handleClose} />
    </Fragment>
  );
}

/**
 * Dev-only React Query cache inspector. In production (`__DEV__` false) this
 * renders only `children` — no subscriptions, no floating button, no inspector.
 */
export function QueryInspectorProvider({children}: PropsWithChildren): ReactElement {
  if (!__DEV__) return <Fragment>{children}</Fragment>;
  return <QueryInspectorProviderDev>{children}</QueryInspectorProviderDev>;
}
