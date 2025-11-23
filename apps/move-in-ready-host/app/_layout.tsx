import {useTheme} from "@/lib/utils/theme";
import {Redirect, Stack} from "expo-router";
import {Platform, useColorScheme} from "react-native";
import {GestureHandlerRootView} from "react-native-gesture-handler";
import {StatusBar} from "expo-status-bar";
import {useEffect} from "react";
import "./globals.css";
import "@expo/browser-polyfill";
import {tokenCache} from "@clerk/clerk-expo/token-cache";
import {ConvexProviderWithClerk} from "convex/react-clerk";
import {
  Authenticated,
  ConvexProvider,
  ConvexReactClient,
  Unauthenticated,
} from "convex/react";
import {ClerkProvider, useAuth} from "@clerk/clerk-expo";
import * as ScreenOrientation from "expo-screen-orientation";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;
if (!publishableKey) {
  throw new Error(
    "Missing Publishable Key. Please set EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in your .env",
  );
}

if (!process.env.EXPO_PUBLIC_CONVEX_URL) {
  throw new Error("Missing NEXT_PUBLIC_CONVEX_URL in your .env file");
}

const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL);

function RootLayoutNav() {
  const theme = useTheme();
  const colorScheme = useColorScheme();

  // Handle dark mode class for web
  useEffect(() => {
    if (Platform.OS === "web") {
      // Type assertion for web platform where document is available
      const doc = (globalThis as {document?: Document}).document;
      if (doc) {
        const root = doc.documentElement;
        if (colorScheme === "dark") {
          root.classList.add("dark");
        } else {
          root.classList.remove("dark");
        }
      }
    }
  }, [colorScheme]);

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
      <Stack
        screenOptions={{
          title: "Clerk Expo Demo",
          contentStyle: {backgroundColor: theme.background},
          headerTitleStyle: {color: theme.foreground},
          headerStyle: {backgroundColor: theme.background},
          headerShown: false,
        }}
      />
    </GestureHandlerRootView>
  );
}

export default function Layout() {
  ScreenOrientation.unlockAsync();

  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        <Authenticated>
          <RootLayoutNav />
        </Authenticated>
        <Unauthenticated>
          <Redirect href="/sign-in" />
        </Unauthenticated>
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}
