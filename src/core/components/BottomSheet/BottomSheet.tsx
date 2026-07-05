import type {ReactElement} from 'react';
import {memo, useMemo} from 'react';

import {View} from 'react-native';

import {useTheme} from '@/core/theme';

import type {ModalProps} from '../Modal';
import {Modal} from '../Modal';

import {makeStyles} from './BottomSheet.styles';

export type BottomSheetProps = ModalProps;

function BottomSheetBase(props: BottomSheetProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <Modal {...props}>
      <View
        style={styles.handle}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      />
      {props.children}
    </Modal>
  );
}

export const BottomSheet = memo(BottomSheetBase);
BottomSheet.displayName = 'BottomSheet';
