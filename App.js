import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./screens/HomeScreen";
import RoutingScreen from "./screens/RoutingScreen";
import TrackingScreen from "./screens/TrackingScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />

        <Stack.Screen
          name="Routing"
          component={RoutingScreen}
        />

        <Stack.Screen
          name="Tracking"
          component={TrackingScreen}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}