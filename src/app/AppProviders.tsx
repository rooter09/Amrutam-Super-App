import type {PropsWithChildren, ReactElement} from 'react';

import {StyleSheet} from 'react-native';

import {QueryClientProvider} from '@tanstack/react-query';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import {queryClient} from '@/infra/queryClient';

import {ToastHost} from '@/core/components';
import {ThemeProvider} from '@/core/theme';

import {QueryInspectorProvider} from '../devtools';

export function AppProviders({children}: PropsWithChildren): ReactElement {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <QueryInspectorProvider>{children}</QueryInspectorProvider>
            <ToastHost />
          </ThemeProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1},
});
