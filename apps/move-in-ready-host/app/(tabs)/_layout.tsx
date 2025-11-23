import {Tabs} from "expo-router";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import {useTheme} from "@/lib/utils/theme";

export default function TabLayout() {
  const theme = useTheme();
  return (
    <Tabs screenOptions={{tabBarStyle: {backgroundColor: theme.background}}}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({color}) => (
            <FontAwesome size={28} name="home" color={color} />
          ),
          headerStyle: {backgroundColor: theme.background},
          headerTitleStyle: {color: theme.foreground},
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({color}) => (
            <FontAwesome size={28} name="user" color={color} />
          ),
          headerStyle: {backgroundColor: theme.background},
          headerTitleStyle: {color: theme.foreground},
        }}
      />
    </Tabs>
  );
}
