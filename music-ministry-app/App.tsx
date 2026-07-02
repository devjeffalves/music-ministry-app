import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import TabsLayout from './app/(tabs)/_layout';

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <TabsLayout />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
