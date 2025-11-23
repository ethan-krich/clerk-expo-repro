import {View, Text, Button} from "react-native";
import * as WebBrowser from "expo-web-browser";
import {useOAuth} from "@clerk/clerk-expo";
import {useCallback} from "react";

WebBrowser.maybeCompleteAuthSession();

export default function SignIn() {
  const {startOAuthFlow} = useOAuth({strategy: "oauth_google"});

  const onPress = useCallback(async () => {
    try {
      const {createdSessionId, signIn, signUp, setActive} =
        await startOAuthFlow();

      if (createdSessionId) {
        setActive!({session: createdSessionId});
      }
    } catch (err) {
      console.error("OAuth error", err);
    }
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-white dark:bg-gray-900">
      <Text className="text-3xl font-bold mb-8 dark:text-white">
        Clerk Expo Demo
      </Text>
      <Text className="text-lg mb-8 dark:text-gray-300">
        Sign in to continue
      </Text>
      <Button title="Sign In with Google" onPress={onPress} />
    </View>
  );
}
