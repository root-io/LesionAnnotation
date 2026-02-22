import React from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import AnnotationScreen from './src/AnnotationScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <AnnotationScreen />
    </SafeAreaProvider>
  );
}
