// App.js
import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import PermissionsScreen from './src/screens/PermissionsScreen';
import HomeScreen from './src/screens/HomeScreen';
import CameraScreen from './src/screens/CameraScreen';
import { PhotosProvider } from './src/context/PhotosContext'; // IMPORTANTE

const Stack = createNativeStackNavigator();

export default function App() {
  const [hasPermissions, setHasPermissions] = useState(false);

  if (!hasPermissions) {
    return (
      <>
        <StatusBar style="light" />
        <PermissionsScreen onPermissionsGranted={() => setHasPermissions(true)} />
      </>
    );
  }

  return (
    <PhotosProvider> {}
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Camera" component={CameraScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PhotosProvider>
  );
}