import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Platform,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInDown } from "react-native-reanimated";
import Colors from "@/constants/colors";
import { useAuth } from "@/contexts/AuthContext";

interface MenuItemProps {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  onPress?: () => void;
  color?: string;
}

function MenuItem({ icon, label, onPress, color }: MenuItemProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress?.();
      }}
    >
      <View style={[styles.menuIcon, { backgroundColor: (color || Colors.accent) + "12" }]}>
        <Feather name={icon} size={18} color={color || Colors.accent} />
      </View>
      <Text style={[styles.menuLabel, color ? { color } : null]}>{label}</Text>
      <Feather name="chevron-right" size={18} color={Colors.textTertiary} />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    await logout();
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: Colors.background }]}
      contentContainerStyle={{
        paddingBottom: Platform.OS === "web" ? 34 + 84 : 100,
      }}
      showsVerticalScrollIndicator={false}
    >
      <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {(user?.name || "U").charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text style={styles.userName}>{user?.name || "Usuario"}</Text>
        <Text style={styles.userEmail}>{user?.email || "email@exemplo.com"}</Text>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(200).duration(500)}>
        <Text style={styles.sectionLabel}>Conta</Text>
        <View style={styles.menuCard}>
          <MenuItem icon="user" label="Editar Perfil" />
          <View style={styles.menuSeparator} />
          <MenuItem icon="shield" label="Seguranca" />
          <View style={styles.menuSeparator} />
          <MenuItem icon="bell" label="Notificacoes" />
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(300).duration(500)}>
        <Text style={styles.sectionLabel}>Preferencias</Text>
        <View style={styles.menuCard}>
          <MenuItem icon="globe" label="Idioma" />
          <View style={styles.menuSeparator} />
          <MenuItem icon="moon" label="Aparencia" />
          <View style={styles.menuSeparator} />
          <MenuItem icon="download" label="Dados e Armazenamento" />
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(400).duration(500)}>
        <Text style={styles.sectionLabel}>Suporte</Text>
        <View style={styles.menuCard}>
          <MenuItem icon="help-circle" label="Central de Ajuda" />
          <View style={styles.menuSeparator} />
          <MenuItem icon="message-square" label="Fale Conosco" />
          <View style={styles.menuSeparator} />
          <MenuItem icon="file-text" label="Termos de Uso" />
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(500).duration(500)} style={styles.logoutSection}>
        <View style={styles.menuCard}>
          <MenuItem icon="log-out" label="Sair" color={Colors.error} onPress={handleLogout} />
        </View>
        <Text style={styles.versionText}>Versao 1.0.0</Text>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileCard: {
    alignItems: "center",
    paddingVertical: 24,
    gap: 6,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: "Inter_700Bold",
  },
  userName: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.text,
    fontFamily: "Inter_700Bold",
  },
  userEmail: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.textTertiary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 8,
    fontFamily: "Inter_600SemiBold",
  },
  menuCard: {
    marginHorizontal: 20,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
  },
  menuItemPressed: {
    backgroundColor: Colors.surfaceAlt,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    color: Colors.text,
    fontFamily: "Inter_400Regular",
  },
  menuSeparator: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginLeft: 62,
  },
  logoutSection: {
    marginTop: 16,
    marginBottom: 20,
    gap: 16,
  },
  versionText: {
    fontSize: 13,
    color: Colors.textTertiary,
    textAlign: "center",
    fontFamily: "Inter_400Regular",
  },
});
