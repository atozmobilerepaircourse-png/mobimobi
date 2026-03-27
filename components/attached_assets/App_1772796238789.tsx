import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { AppRoot } from './src/AppRoot';
import { Theme } from './src/theme/theme';

export default function App() {
  return (
    <>
      <StatusBar style="light" backgroundColor={Theme.colors.bg} />
      <AppRoot />
    </>
  );
}
