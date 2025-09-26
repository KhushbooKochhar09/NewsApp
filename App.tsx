import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NewsList from './src/components/NewsList';

const App = () => {
  return (
  <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <NewsList />
  </SafeAreaView>
  );
};

export default App;
