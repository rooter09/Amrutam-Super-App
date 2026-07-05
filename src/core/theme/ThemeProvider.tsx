import type {PropsWithChildren, ReactElement} from 'react';
import {createContext, useCallback, useContext, useMemo, useState} from 'react';

import {useColorScheme} from 'react-native';

import {MMKV_KEYS, mmkvStorage} from '@/infra/storage/mmkvStorage';

import type {ColorScheme, Theme, ThemeMode} from './theme';
import {darkTheme, lightTheme} from './theme';

function isThemeMode(value: string | undefined): value is ThemeMode {
  return value === 'light' || value === 'dark' || value === 'system';
}

function readStoredMode(): ThemeMode {
  const stored = mmkvStorage.getString(MMKV_KEYS.THEME_MODE);
  return isThemeMode(stored) ? stored : 'system';
}

interface ThemeContextValue {
  theme: Theme;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: lightTheme,
  mode: 'system',
  setMode: () => undefined,
});

export function ThemeProvider({children}: PropsWithChildren): ReactElement {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>(readStoredMode);

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    mmkvStorage.setString(MMKV_KEYS.THEME_MODE, next);
  }, []);

  const resolvedScheme: ColorScheme = useMemo(() => {
    if (mode === 'system') return systemScheme === 'dark' ? 'dark' : 'light';
    return mode;
  }, [mode, systemScheme]);

  const theme = useMemo<Theme>(
    () => (resolvedScheme === 'dark' ? darkTheme : lightTheme),
    [resolvedScheme],
  );

  const value = useMemo<ThemeContextValue>(() => ({theme, mode, setMode}), [theme, mode, setMode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  return useContext(ThemeContext).theme;
}

export function useThemeMode(): Pick<ThemeContextValue, 'mode' | 'setMode'> {
  const {mode, setMode} = useContext(ThemeContext);
  return {mode, setMode};
}
