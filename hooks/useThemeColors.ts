import Colors from "@/constants/colors";
import DarkColors, { ThemeColors } from "@/constants/colors-dark";
import { useTheme } from "@/contexts/ThemeContext";

export function useThemeColors(): ThemeColors {
  const { isDark } = useTheme();
  return isDark ? DarkColors : Colors;
}

export type { ThemeColors } from "@/constants/colors-dark";

