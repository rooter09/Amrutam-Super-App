import type {ReactElement} from 'react';
import {memo, useMemo} from 'react';

import {View} from 'react-native';

import {useTheme} from '@/core/theme';

import {Button} from '../Button';
import {Modal} from '../Modal';
import {Typography} from '../Text';

import {makeStyles} from './ConfirmationDialog.styles';

export interface ConfirmationDialogProps {
  visible: boolean;
  title: string;
  onConfirm: () => void;
  onCancel: () => void;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  loading?: boolean;
  testID?: string;
}

const DEFAULT_CONFIRM_LABEL = 'Confirm';
const DEFAULT_CANCEL_LABEL = 'Cancel';

function ConfirmationDialogBase({
  visible,
  title,
  onConfirm,
  onCancel,
  message,
  confirmLabel = DEFAULT_CONFIRM_LABEL,
  cancelLabel = DEFAULT_CANCEL_LABEL,
  destructive = false,
  loading = false,
  testID,
}: ConfirmationDialogProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <Modal
      visible={visible}
      onClose={onCancel}
      size="sm"
      dismissOnBackdropPress={!loading}
      testID={testID}>
      <Typography variant="h5" weight="semiBold" accessibilityLiveRegion="polite">
        {title}
      </Typography>
      {message ? (
        <View style={styles.message}>
          <Typography variant="bodySmall" color={theme.colors.textSecondary}>
            {message}
          </Typography>
        </View>
      ) : null}
      <View style={styles.actions}>
        <Button label={cancelLabel} onPress={onCancel} variant="ghost" disabled={loading} />
        <Button
          label={confirmLabel}
          onPress={onConfirm}
          variant={destructive ? 'danger' : 'primary'}
          loading={loading}
        />
      </View>
    </Modal>
  );
}

export const ConfirmationDialog = memo(ConfirmationDialogBase);
ConfirmationDialog.displayName = 'ConfirmationDialog';
