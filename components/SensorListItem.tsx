import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import Colors from "@/constants/colors";
import { Sensor } from "@/services/fakeApi";

const typeLabels: Record<string, string> = {
  temperature: "Temperatura",
  humidity: "Umidade",
  pressure: "Pressao",
  wind: "Vento",
  light: "Luz",
};

export function SensorListItem({ sensor }: { sensor: Sensor }) {
  const isOnline = sensor.status === "online";

  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Feather name="cpu" size={20} color={Colors.sensorOrange} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{sensor.name}</Text>
        <Text style={styles.detail}>
          {typeLabels[sensor.type] || sensor.type} {"\u2022"} {sensor.location}
        </Text>
      </View>
      <View style={[styles.badge, isOnline ? styles.badgeOnline : styles.badgeOffline]}>
        <Text style={[styles.badgeText, isOnline ? styles.badgeTextOnline : styles.badgeTextOffline]}>
          {isOnline ? "Online" : "Offline"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.sensorOrangeBg,
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
  },
  detail: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeOnline: {
    backgroundColor: Colors.successLight,
  },
  badgeOffline: {
    backgroundColor: Colors.errorLight,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    fontFamily: "Inter_600SemiBold",
  },
  badgeTextOnline: {
    color: Colors.success,
  },
  badgeTextOffline: {
    color: Colors.error,
  },
});
