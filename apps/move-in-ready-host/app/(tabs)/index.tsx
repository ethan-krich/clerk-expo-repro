import {View, Text} from "react-native";
import {useUser} from "@clerk/clerk-expo";
import {useQuery} from "convex/react";
import {api} from "@repo/backend/convex/_generated/api";

export default function Home() {
  const {user} = useUser();
  const items = useQuery(api.items.list);

  return (
    <View className="flex-1 items-center justify-center bg-white dark:bg-gray-900 p-4">
      <Text className="text-2xl font-bold mb-4 dark:text-white">
        Welcome {user?.firstName || "User"}
      </Text>
      <Text className="text-lg mb-4 dark:text-gray-300">
        This is a minimal Clerk + Convex example
      </Text>
      {items && (
        <View className="mt-4">
          <Text className="text-lg font-semibold mb-2 dark:text-white">
            Items from Convex:
          </Text>
          {items.map((item) => (
            <Text key={item._id} className="text-base dark:text-gray-300">
              • {item.name}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}
