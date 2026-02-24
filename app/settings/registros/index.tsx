import React from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInDown } from "react-native-reanimated";
import Colors from "@/constants/colors";
import { useThemeColors, ThemeColors } from "@/hooks/useThemeColors";

export default function SettingsRegistrosScreen() {
  const insets = useSafeAreaInsets();
  const Colors = useThemeColors();
  const styles = createStyles(Colors);
  const webTopInset = Platform.OS === "web" ? 67 : 0;

  return (
    <View style={[styles.container, { backgroundColor: Colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 12 + webTopInset }]}>
        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.back();
          }}
          hitSlop={8}
          style={styles.backBtn}
        >
          <Feather name="arrow-left" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Registros</Text>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: insets.bottom + 20 + (Platform.OS === "web" ? 34 : 0),
        }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInDown.delay(120).duration(450)} style={styles.card}>
          <Text style={styles.title}>Em breve</Text>
          <Text style={styles.subtitle}>
            Esta tela é separada da aba “Registros”. Aqui você pode colocar filtros/atalhos de registros
            relacionados às configurações.
          </Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const createStyles = (Colors: ThemeColors) =>
  StyleSheet.create({
    container: { flex: 1 },
    header: {
      paddingHorizontal: 20,
      paddingBottom: 16,
    },
    backBtn: {
      marginBottom: 12,
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: "700",
      color: Colors.text,
      fontFamily: "Inter_700Bold",
    },
    card: {
      backgroundColor: Colors.surface,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: Colors.borderLight,
      padding: 18,
      gap: 8,
    },
    title: {
      fontSize: 18,
      fontWeight: "700",
      color: Colors.text,
      fontFamily: "Inter_700Bold",
    },
    subtitle: {
      fontSize: 14,
      color: Colors.textSecondary,
      fontFamily: "Inter_400Regular",
      lineHeight: 20,
    },
  });

