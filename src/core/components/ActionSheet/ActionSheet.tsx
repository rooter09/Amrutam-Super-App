import type {ReactElement} from 'react';
import {Fragment, memo, useCallback, useMemo} from 'react';

import {Pressable} from 'react-native';

import {useTheme} from '@/core/theme';

import {BottomSheet} from '../BottomSheet';
import {Divider} from '../Divider';
import {Typography} from '../Text';

import {makeStyles} from './ActionSheet.styles';

export interface ActionSheetOption {
  label: string;
  onPress: () => void;
  destructive?: boolean;
  disabled?: boolean;
}

export interface ActionSheetProps {
  visible: boolean;
  options: ActionSheetOption[];
  onClose: () => void;
  title?: string;
  cancelLabel?: string;
  testID?: string;
}

const DEFAULT_CANCEL_LABEL = 'Cancel';

interface ActionRowProps {
  option: ActionSheetOption;
  onClose: () => void;
  testID?: string | undefined;
}

function ActionRowBase({option, onClose, testID}: ActionRowProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const isDisabled = Boolean(option.disabled);

  const handlePress = useCallback(() => {
    if (isDisabled) return;
    option.onPress();
    onClose();
  }, [isDisabled, option, onClose]);

  const labelColor = isDisabled
    ? theme.colors.disabled
    : option.destructive
      ? theme.colors.error
      : theme.colors.text;

  return (
    <Pressable
      onPress={handlePress}
      disabled={isDisabled}
      style={({pressed}) => [styles.row, pressed ? styles.rowPressed : null]}
      accessibilityRole="button"
      accessibilityLabel={option.label}
      accessibilityState={{disabled: isDisabled}}
      testID={testID}>
      <Typography variant="body" color={labelColor}>
        {option.label}
      </Typography>
    </Pressable>
  );
}

const ActionRow = memo(ActionRowBase);
ActionRow.displayName = 'ActionSheet.Row';

function ActionSheetBase({
  visible,
  options,
  onClose,
  title,
  cancelLabel = DEFAULT_CANCEL_LABEL,
  testID,
}: ActionSheetProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <BottomSheet visible={visible} onClose={onClose} title={title} size="sm" testID={testID}>
      {options.map((option, index) => (
        <Fragment key={`action-${index}`}>
          {index > 0 ? <Divider /> : null}
          <ActionRow
            option={option}
            onClose={onClose}
            testID={testID ? `${testID}-option-${index}` : undefined}
          />
        </Fragment>
      ))}
      <Pressable
        onPress={onClose}
        style={({pressed}) => [
          styles.cancelWrapper,
          styles.cancelRow,
          pressed ? styles.rowPressed : null,
        ]}
        accessibilityRole="button"
        accessibilityLabel={cancelLabel}
        testID={testID ? `${testID}-cancel` : undefined}>
        <Typography variant="body" weight="semiBold" color={theme.colors.primary}>
          {cancelLabel}
        </Typography>
      </Pressable>
    </BottomSheet>
  );
}

export const ActionSheet = memo(ActionSheetBase);
ActionSheet.displayName = 'ActionSheet';
