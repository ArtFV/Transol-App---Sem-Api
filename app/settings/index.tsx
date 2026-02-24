import React from "react";
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useThemeColors, ThemeColors } from "@/hooks/useThemeColors";

interface SettingsRowProps {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  onPress?: () => void;
  showArrow?: boolean;
  rightElement?: React.ReactNode;
}

function SettingsRow({
  icon,
  label,
  onPress,
  showArrow = true,
  rightElement,
}: SettingsRowProps & { Colors: ThemeColors }) {
  const Colors = useThemeColors();
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && onPress && styles.rowPressed]}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress?.();
      }}
    >
      <View style={[styles.rowIcon, { backgroundColor: Colors.surfaceAlt }]}>
        <Feather name={icon} size={18} color={Colors.textSecondary} />
      </View>
      <Text style={[styles.rowLabel, { color: Colors.text }]}>{label}</Text>
      {rightElement ? rightElement : showArrow ? (
        <Feather name="chevron-right" size={18} color={Colors.textTertiary} />
      ) : null}
    </Pressable>
  );
}

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { logout } = useAuth();
  const { isDark, setIsDark } = useTheme();
  const Colors = useThemeColors();
  const webTopInset = Platform.OS === "web" ? 67 : 0;

  const handleLogout = () => {
    Alert.alert(
      "Sair da conta",
      "Tem certeza que deseja fazer logoff?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Sair",
          style: "destructive",
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            logout().finally(() => {
              router.replace("/login");
            });
          },
        },
      ],
      { cancelable: true }
    );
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
        <Text style={[styles.headerTitle, { color: Colors.text }]}>Configuracoes</Text>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 20,
          paddingBottom: insets.bottom + 20 + (Platform.OS === "web" ? 34 : 0),
          gap: 12,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInDown.delay(100).duration(400)}>
          <View style={[styles.card, { backgroundColor: Colors.surface, borderColor: Colors.borderLight }]}>
            <SettingsRow icon="user" label="Perfil" onPress={() => router.push("/settings/profile")} Colors={Colors} />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(150).duration(400)}>
          <View style={[styles.card, { backgroundColor: Colors.surface, borderColor: Colors.borderLight }]}>
            <SettingsRow
              icon="grid"
              label="Empresas"
              onPress={() => router.push("/settings/empresas")}
              Colors={Colors}
            />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(400)}>
          <View style={[styles.card, { backgroundColor: Colors.surface, borderColor: Colors.borderLight }]}>
            <SettingsRow
              icon="file-text"
              label="Registros"
              onPress={() => router.push("/settings/registros")}
              Colors={Colors}
            />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(250).duration(400)}>
          <View style={[styles.card, { backgroundColor: Colors.surface, borderColor: Colors.borderLight }]}>
            <SettingsRow
              icon="moon"
              label="Modo Escuro"
              showArrow={false}
              rightElement={
                <Switch
                  value={isDark}
                  onValueChange={(val) => {
                    setIsDark(val);
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                  trackColor={{ false: Colors.toggleOff, true: Colors.toggleOn }}
                  thumbColor={Colors.white}
                  ios_backgroundColor={Colors.toggleOff}
                  style={Platform.OS === "web" ? { transform: [{ scale: 0.9 }] } : undefined}
                />
              }
            />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(300).duration(400)}>
          <View style={styles.logoutWrapper}>
            <Pressable
              onPress={handleLogout}
              style={({ pressed }) => [
                styles.logoutButton,
                {
                  backgroundColor: Colors.errorLight,
                  borderColor: Colors.error,
                  opacity: pressed ? 0.9 : 1,
                },
              ]}
            >
              <Feather name="log-out" size={18} color={Colors.error} />
              <Text style={[styles.logoutText, { color: Colors.error }]}>Sair da conta</Text>
            </Pressable>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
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
    fontFamily: "Inter_700Bold",
  },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 14,
  },
  rowPressed: {
    opacity: 0.96,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  rowLabel: {
    flex: 1,
    fontSize: 16,
    fontFamily: "Inter_400Regular",
  },
  logoutWrapper: {
    marginTop: 16,
    alignItems: "center",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 999,
    borderWidth: 1,
  },
  logoutText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
});

