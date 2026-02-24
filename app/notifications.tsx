import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Platform,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInDown } from "react-native-reanimated";
import Colors from "@/constants/colors";
import { useThemeColors, ThemeColors } from "@/hooks/useThemeColors";
import { fakeApi, Notification } from "@/services/fakeApi";
import { NotificationItem } from "@/components/NotificationItem";

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const Colors = useThemeColors();
  const styles = createStyles(Colors);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const webTopInset = Platform.OS === "web" ? 67 : 0;

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await fakeApi.getNotifications();
      setNotifications(data);
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  const markAsRead = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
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
        <Text style={styles.headerTitle}>Notificacoes</Text>
      </View>

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      ) : notifications.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Feather name="bell-off" size={40} color={Colors.textTertiary} />
          <Text style={styles.emptyTitle}>Sem notificacoes</Text>
          <Text style={styles.emptyText}>Voce nao tem notificacoes no momento</Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={{
            padding: 20,
            gap: 10,
            paddingBottom: insets.bottom + 20 + (Platform.OS === "web" ? 34 : 0),
          }}
          showsVerticalScrollIndicator={false}
        >
          {notifications.map((item, index) => (
            <Animated.View key={item.id} entering={FadeInDown.delay(index * 60).duration(400)}>
              <Pressable onPress={() => markAsRead(item.id)}>
                <NotificationItem item={item} />
              </Pressable>
            </Animated.View>
          ))}
        </ScrollView>
      )}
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
    loadingContainer: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
    emptyContainer: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: 12,
      padding: 40,
    },
    emptyTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: Colors.text,
      fontFamily: "Inter_600SemiBold",
    },
    emptyText: {
      fontSize: 14,
      color: Colors.textSecondary,
      textAlign: "center",
      fontFamily: "Inter_400Regular",
    },
  });
