import type {PropsWithChildren, ReactElement} from 'react';
import {memo, useMemo} from 'react';

import type {StyleProp, ViewStyle} from 'react-native';
import {Pressable, View} from 'react-native';

import type {ElevationLevel} from '@/core/theme';
import {useTheme} from '@/core/theme';

import {makeStyles} from './Card.styles';

export interface CardProps extends PropsWithChildren {
  elevation?: ElevationLevel;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  testID?: string;
}

export interface CardSectionProps extends PropsWithChildren {
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

function CardBase({
  elevation = 1,
  onPress,
  style,
  accessibilityLabel,
  testID,
  children,
}: CardProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const containerStyle = [styles.base, theme.elevation[elevation], style];

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({pressed}) => [...containerStyle, pressed ? styles.pressed : null]}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        testID={testID}>
        {children}
      </Pressable>
    );
  }

  return (
    <View style={containerStyle} testID={testID}>
      {children}
    </View>
  );
}

function CardHeaderBase({children, style, testID}: CardSectionProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  return (
    <View style={[styles.header, style]} testID={testID}>
      {children}
    </View>
  );
}

function CardBodyBase({children, style, testID}: CardSectionProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  return (
    <View style={[styles.body, style]} testID={testID}>
      {children}
    </View>
  );
}

function CardFooterBase({children, style, testID}: CardSectionProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  return (
    <View style={[styles.footer, style]} testID={testID}>
      {children}
    </View>
  );
}

const CardHeader = memo(CardHeaderBase);
CardHeader.displayName = 'Card.Header';

const CardBody = memo(CardBodyBase);
CardBody.displayName = 'Card.Body';

const CardFooter = memo(CardFooterBase);
CardFooter.displayName = 'Card.Footer';

const CardRoot = memo(CardBase);
CardRoot.displayName = 'Card';

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
});
