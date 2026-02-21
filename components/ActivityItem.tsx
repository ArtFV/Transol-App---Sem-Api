import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import Colors from "@/constants/colors";
import { Activity } from "@/services/fakeApi";

const typeConfig: Record<string, { icon: keyof typeof Feather.glyphMap; color: string }> = {
  project: { icon: "folder", color: Colors.accent },
  task: { icon: "check-square", color: Colors.success },
  message: { icon: "message-circle", color: Colors.warning },
  update: { icon: "refresh-cw", color: Colors.primaryLight },
};

export function ActivityItem({ item }: { item: Activity }) {
  const config = typeConfig[item.type] || typeConfig.update;

  return (
    <View style={styles.container}>
      <View style={[styles.iconWrap, { backgroundColor: config.color + "15" }]}>
        <Feather name={config.icon} size={16} color={config.color} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description} numberOfLines={1}>
          {item.description}
        </Text>
      </View>
      <Text style={styles.time}>{item.timestamp}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    gap: 12,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
  },
  description: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
  },
  time: {
    fontSize: 12,
    color: Colors.textTertiary,
    fontFamily: "Inter_400Regular",
  },
});
