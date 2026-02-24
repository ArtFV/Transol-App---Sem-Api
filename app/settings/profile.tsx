import React, { useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInDown } from "react-native-reanimated";
import Colors from "@/constants/colors";
import { useAuth } from "@/contexts/AuthContext";
import { useThemeColors, ThemeColors } from "@/hooks/useThemeColors";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const Colors = useThemeColors();
  const styles = createStyles(Colors);
  const [name, setName] = useState(user?.name || "User Admin");
  const [company, setCompany] = useState(user?.company || "Empresa XYZ");
  const [password, setPassword] = useState("123456");
  const [showPassword, setShowPassword] = useState(false);
  const webTopInset = Platform.OS === "web" ? 67 : 0;

  const handleEdit = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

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
        <Text style={styles.headerTitle}>Perfil</Text>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: insets.bottom + 40 + (Platform.OS === "web" ? 34 : 0),
        }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{name.charAt(0).toUpperCase()}</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.formCard}>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Nome</Text>
            <TextInput
              style={styles.fieldInput}
              value={name}
              onChangeText={setName}
              placeholderTextColor={Colors.textTertiary}
            />
            <View style={styles.fieldDivider} />
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Empresa</Text>
            <TextInput
              style={styles.fieldInput}
              value={company}
              onChangeText={setCompany}
              placeholderTextColor={Colors.textTertiary}
            />
            <View style={styles.fieldDivider} />
          </View>

          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Senha</Text>
            <View style={styles.passwordRow}>
              <TextInput
                style={[styles.fieldInput, { flex: 1 }]}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                placeholderTextColor={Colors.textTertiary}
              />
              <Pressable onPress={() => setShowPassword(!showPassword)} hitSlop={8}>
                <Feather name={showPassword ? "eye-off" : "eye"} size={18} color={Colors.textTertiary} />
              </Pressable>
            </View>
          </View>

          <View style={styles.editBtnWrap}>
            <Pressable
              style={({ pressed }) => [styles.editButton, pressed && styles.editButtonPressed]}
              onPress={handleEdit}
            >
              <Text style={styles.editButtonText}>Editar</Text>
            </Pressable>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const createStyles = (Colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      paddingHorizontal: 20,
      paddingBottom: 8,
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
    avatarSection: {
      alignItems: "center",
      paddingVertical: 24,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: Colors.surfaceAlt,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 3,
      borderColor: Colors.border,
    },
    avatarText: {
      fontSize: 36,
      fontWeight: "700",
      color: Colors.textSecondary,
      fontFamily: "Inter_700Bold",
    },
    formCard: {
      backgroundColor: Colors.surface,
      borderRadius: 16,
      padding: 20,
      gap: 20,
      borderWidth: 1,
      borderColor: Colors.borderLight,
    },
    field: {
      gap: 4,
    },
    fieldLabel: {
      fontSize: 13,
      color: Colors.textSecondary,
      fontFamily: "Inter_400Regular",
    },
    fieldInput: {
      fontSize: 16,
      color: Colors.text,
      fontFamily: "Inter_400Regular",
      paddingVertical: 8,
    },
    fieldDivider: {
      height: 1,
      backgroundColor: Colors.borderLight,
    },
    passwordRow: {
      flexDirection: "row",
      alignItems: "center",
    },
    editBtnWrap: {
      alignItems: "flex-end",
      marginTop: 4,
    },
    editButton: {
      backgroundColor: Colors.accent,
      borderRadius: 10,
      paddingHorizontal: 32,
      paddingVertical: 12,
    },
    editButtonPressed: {
      opacity: 0.85,
    },
    editButtonText: {
      fontSize: 15,
      fontWeight: "600",
      color: Colors.white,
      fontFamily: "Inter_600SemiBold",
    },
  });

