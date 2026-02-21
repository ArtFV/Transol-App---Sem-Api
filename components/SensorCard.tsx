import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Colors from "@/constants/colors";
import { Sensor } from "@/services/fakeApi";

export function SensorCard({ sensor }: { sensor: Sensor }) {
  return (
    <View style={styles.card}>
      <View style={styles.valueContainer}>
        <Text style={styles.value}>{sensor.value}</Text>
        <Text style={styles.unit}>{sensor.unit}</Text>
      </View>
      <Text style={styles.name}>{sensor.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    gap: 6,
    flex: 1,
  },
  valueContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2.5,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    backgroundColor: Colors.surface,
  },
  value: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.sensorOrange,
    fontFamily: "Inter_700Bold",
  },
  unit: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.sensorOrange,
    fontFamily: "Inter_600SemiBold",
  },
  name: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
  },
});
