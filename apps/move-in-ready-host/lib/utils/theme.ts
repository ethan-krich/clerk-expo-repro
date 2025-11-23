import {useColorScheme} from "react-native";

export const useTheme = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return {
    background: isDark ? "#000000" : "#ffffff",
    foreground: isDark ? "#ffffff" : "#000000",
    primary: "#3b82f6",
    secondary: "#6b7280",
  };
};
