import type {ReactElement} from 'react';
import {memo, useMemo} from 'react';

import {Text} from 'react-native';

import {Typography} from '@/core/components';
import type {TypographyVariantName} from '@/core/theme';
import {fontWeight, useTheme} from '@/core/theme';

export interface HighlightedTextProps {
  text: string;
  query?: string | undefined;
  variant?: TypographyVariantName;
  weight?: keyof typeof fontWeight;
  color?: string | undefined;
  numberOfLines?: number;
}

interface TextSegment {
  value: string;
  isMatch: boolean;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function splitIntoSegments(text: string, query: string): TextSegment[] {
  const trimmedQuery = query.trim();
  if (!trimmedQuery) return [{value: text, isMatch: false}];

  const pattern = new RegExp(`(${escapeRegExp(trimmedQuery)})`, 'ig');
  return text
    .split(pattern)
    .filter(part => part.length > 0)
    .map(part => ({value: part, isMatch: part.toLowerCase() === trimmedQuery.toLowerCase()}));
}

function HighlightedTextBase({
  text,
  query = '',
  variant = 'body',
  weight,
  color,
  numberOfLines,
}: HighlightedTextProps): ReactElement {
  const theme = useTheme();
  const segments = useMemo(() => splitIntoSegments(text, query), [text, query]);

  return (
    <Typography variant={variant} color={color} weight={weight} numberOfLines={numberOfLines}>
      {segments.map((segment, index) =>
        segment.isMatch ? (
          <Text key={index} style={{color: theme.colors.primary, fontWeight: fontWeight.semiBold}}>
            {segment.value}
          </Text>
        ) : (
          segment.value
        ),
      )}
    </Typography>
  );
}

export const HighlightedText = memo(HighlightedTextBase);
HighlightedText.displayName = 'HighlightedText';
