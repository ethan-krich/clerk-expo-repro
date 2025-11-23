import {Redirect} from "expo-router";
import {useAuth} from "@clerk/clerk-expo";
import {Tabs} from "expo-router";
import React from "react";
import {useTheme} from "@/lib/utils/theme";
import FontAwesome from "@expo/vector-icons/FontAwesome";

export default function AuthRoutesLayout() {
  const theme = useTheme();
  const {isSignedIn} = useAuth();

  if (isSignedIn) {
    return <Redirect href={"/"} />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.primary,
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="sign-in"
        options={{
          title: "Sign in",
          tabBarIcon: ({color, focused}) => (
            <FontAwesome name={focused ? "sign-in" : "user"} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="sign-up"
        options={{
          title: "Sign up",
          tabBarIcon: ({color, focused}) => (
            <FontAwesome name={focused ? "user-plus" : "user"} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
