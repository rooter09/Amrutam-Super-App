import type {ReactElement} from 'react';

import {AppNavigator} from './AppNavigator';
import {AppProviders} from './AppProviders';

function App(): ReactElement {
  return (
    <AppProviders>
      <AppNavigator />
    </AppProviders>
  );
}

export default App;
