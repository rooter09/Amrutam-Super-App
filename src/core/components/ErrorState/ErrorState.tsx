import type {ReactElement, ReactNode} from 'react';
import {memo, useMemo} from 'react';

import {useTheme} from '@/core/theme';

import {EmptyState} from '../EmptyState';
import {Typography} from '../Text';

export interface ErrorStateProps {
  title?: string;
  message?: string;
  icon?: ReactNode;
  onRetry?: () => void;
  retryLabel?: string;
  testID?: string;
}

const ERROR_GLYPH = '⚠';
const DEFAULT_TITLE = 'Something went wrong';
const DEFAULT_RETRY_LABEL = 'Retry';

function ErrorStateBase({
  title = DEFAULT_TITLE,
  message,
  icon,
  onRetry,
  retryLabel = DEFAULT_RETRY_LABEL,
  testID,
}: ErrorStateProps): ReactElement {
  const theme = useTheme();
  const defaultIcon = useMemo(
    () => (
      <Typography variant="h3" color={theme.colors.error}>
        {ERROR_GLYPH}
      </Typography>
    ),
    [theme],
  );

  return (
    <EmptyState
      icon={icon ?? defaultIcon}
      title={title}
      tone="error"
      accessibilityLiveRegion="assertive"
      {...(testID ? {testID} : null)}
      {...(message ? {subtitle: message} : null)}
      {...(onRetry ? {action: {label: retryLabel, onPress: onRetry}} : null)}
    />
  );
}

export const ErrorState = memo(ErrorStateBase);
ErrorState.displayName = 'ErrorState';
