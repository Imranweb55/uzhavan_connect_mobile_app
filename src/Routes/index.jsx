import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import StackScreens from './StackScreens';
import { Text } from 'react-native';

const Stack = createNativeStackNavigator();
const options = { headerShown: false };

const ScreenRoutes = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="SplashScreen"
        screenOptions={{
          headerShown: false,
          gestureEnabled: true,
          gestureDirection: 'horizontal',
          animation: 'fade_from_bottom',
        }}
      >
        {StackScreens?.map(route => (
          <Stack.Screen
            name={route.name}
            component={route.component}
            options={options}
          />
        ))}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default ScreenRoutes;
