import type {PropsWithChildren, ReactElement} from 'react';
import {createContext, useContext, useMemo} from 'react';

import {useColorScheme} from 'react-native';

import type {Theme} from './theme';
import {darkTheme, lightTheme} from './theme';

const ThemeContext = createContext<Theme>(lightTheme);

export function ThemeProvider({children}: PropsWithChildren): ReactElement {
  const colorScheme = useColorScheme();
  const theme = useMemo<Theme>(
    () => (colorScheme === 'dark' ? darkTheme : lightTheme),
    [colorScheme],
  );

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  return useContext(ThemeContext);
}
