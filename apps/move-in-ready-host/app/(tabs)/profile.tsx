import {View, Text, Button} from "react-native";
import {useUser, useAuth} from "@clerk/clerk-expo";

export default function Profile() {
  const {user} = useUser();
  const {signOut} = useAuth();

  return (
    <View className="flex-1 items-center justify-center bg-white dark:bg-gray-900 p-4">
      <Text className="text-2xl font-bold mb-4 dark:text-white">Profile</Text>
      <Text className="text-lg mb-2 dark:text-gray-300">
        Email: {user?.primaryEmailAddress?.emailAddress}
      </Text>
      <Text className="text-lg mb-4 dark:text-gray-300">
        User ID: {user?.id}
      </Text>
      <Button title="Sign Out" onPress={() => signOut()} />
    </View>
  );
}

