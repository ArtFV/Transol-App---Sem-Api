import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import Colors from "@/constants/colors";
import { Notification } from "@/services/fakeApi";

const typeIcons: Record<string, { icon: keyof typeof Feather.glyphMap; color: string }> = {
  info: { icon: "info", color: "#4A90D9" },
  warning: { icon: "alert-triangle", color: Colors.warning },
  success: { icon: "check-circle", color: Colors.success },
  error: { icon: "alert-circle", color: Colors.error },
};

export function NotificationItem({ item }: { item: Notification }) {
  const config = typeIcons[item.type] || typeIcons.info;

  return (
    <View style={[styles.container, !item.read && styles.unread]}>
      <View style={[styles.iconWrap, { backgroundColor: config.color + "15" }]}>
        <Feather name={config.icon} size={18} color={config.color} />
      </View>
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{item.title}</Text>
          {!item.read && <View style={styles.dot} />}
        </View>
        <Text style={styles.message} numberOfLines={2}>
          {item.message}
        </Text>
        <Text style={styles.time}>{item.timestamp}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 14,
    gap: 12,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  unread: {
    borderColor: Colors.primary + "20",
    backgroundColor: Colors.surface,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    gap: 3,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.error,
  },
  message: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
    fontFamily: "Inter_400Regular",
  },
  time: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginTop: 2,
    fontFamily: "Inter_400Regular",
  },
});
