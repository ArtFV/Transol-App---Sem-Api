import React from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import Colors from "@/constants/colors";
import { useThemeColors, ThemeColors } from "@/hooks/useThemeColors";

export function HeaderActions() {
  const Colors = useThemeColors();
  const styles = createStyles(Colors);
  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          router.push("/notifications");
        }}
        hitSlop={8}
      >
        <View>
          <Feather name="bell" size={22} color={Colors.text} />
          <View style={styles.notifDot} />
        </View>
      </Pressable>
      <Pressable
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          router.push("/settings");
        }}
        hitSlop={8}
      >
        <Feather name="settings" size={22} color={Colors.text} />
      </Pressable>
    </View>
  );
}

const createStyles = (Colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
    },
    notifDot: {
      position: "absolute",
      top: -2,
      right: -2,
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: Colors.notificationDot,
      borderWidth: 1.5,
      borderColor: Colors.surface,
    },
  });
