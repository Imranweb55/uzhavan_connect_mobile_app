import React from 'react'
import { AutocompleteDropdownContextProvider } from 'react-native-autocomplete-dropdown';
import { enableScreens } from 'react-native-screens';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import Toast from 'react-native-toast-message';

import ScreenRoutes from './src/Routes'; //Stack screen
import { toastConfig } from './toastConfig';
import { store } from './src/Redux/Store/store';
import { initializeLogger } from './src/Utils/Helper/logger';
import { NetworkBanner } from './src/Components';

enableScreens();
initializeLogger();

const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AutocompleteDropdownContextProvider>
        <SafeAreaProvider>
          <Provider store={store}>
            <NetworkBanner />
            <ScreenRoutes />
            <Toast config={toastConfig} />
          </Provider>
        </SafeAreaProvider>
      </AutocompleteDropdownContextProvider>
    </GestureHandlerRootView>
  )
}

export default App

// $env:PATH += ";C:\Users\user\AppData\Local\Android\Sdk\platform-tools"
