// navigation/RootNavigator.tsx
import React from 'react';
import {
  createNavigationContainerRef,
  NavigationContainer,
} from '@react-navigation/native';
import AppStack from './AppStack';
export const navigationRef = createNavigationContainerRef();
const Root = () => {

    return (
      <NavigationContainer>
       <AppStack />
      </NavigationContainer>
    );
};

export default Root;
