import type {ReactElement} from 'react';
import {memo, useMemo} from 'react';

import {View} from 'react-native';

import {useTheme} from '@/core/theme';

import {Button} from '../Button';
import {Modal} from '../Modal';
import {Typography} from '../Text';

import {makeStyles} from './AlertDialog.styles';

export interface AlertDialogProps {
  visible: boolean;
  title: string;
  onDismiss: () => void;
  message?: string;
  actionLabel?: string;
  testID?: string;
}

const DEFAULT_ACTION_LABEL = 'OK';

function AlertDialogBase({
  visible,
  title,
  onDismiss,
  message,
  actionLabel = DEFAULT_ACTION_LABEL,
  testID,
}: AlertDialogProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <Modal visible={visible} onClose={onDismiss} size="sm" testID={testID}>
      <Typography variant="h5" weight="semiBold" accessibilityLiveRegion="assertive">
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
        <Button label={actionLabel} onPress={onDismiss} variant="primary" />
      </View>
    </Modal>
  );
}

export const AlertDialog = memo(AlertDialogBase);
AlertDialog.displayName = 'AlertDialog';
