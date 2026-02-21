import React from "react";
import { StyleSheet, Text, View, Switch, Platform } from "react-native";
import Colors from "@/constants/colors";
import { Alarm } from "@/services/fakeApi";

interface AlarmItemProps {
  alarm: Alarm;
  onToggle: (id: string, value: boolean) => void;
}

export function AlarmItem({ alarm, onToggle }: AlarmItemProps) {
  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.date}>{alarm.date}</Text>
        <Text style={styles.name}>{alarm.sensorName}</Text>
        <Text style={styles.time}>{alarm.time}</Text>
      </View>
      <Switch
        value={alarm.enabled}
        onValueChange={(val) => onToggle(alarm.id, val)}
        trackColor={{ false: Colors.toggleOff, true: Colors.toggleOn }}
        thumbColor={Colors.white}
        ios_backgroundColor={Colors.toggleOff}
        style={Platform.OS === "web" ? { transform: [{ scale: 0.9 }] } : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  date: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
  },
  time: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
  },
});
