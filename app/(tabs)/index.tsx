
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../../screens/LoginScreen';
import HomeScreen from '../../screens/HomeScreen';
import RiderScreen from '../../screens/RiderScreen';
import SignInScreen from '../../screens/SignInScreen';

const Stack = createNativeStackNavigator();

export default function App(){
  return(
      <Stack.Navigator>
        
        <Stack.Screen
          name = "Login"
          component={LoginScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name = "SignIn"
          component={SignInScreen}
          options={{headerShown: false}}
        />


        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="Rider"
          component={RiderScreen}
          options={{headerShown: false}}
        />

      </Stack.Navigator>
  )
}