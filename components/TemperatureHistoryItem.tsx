import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import Colors from "@/constants/colors";
import { TemperatureRecord } from "@/services/fakeApi";

export function TemperatureHistoryItem({ item }: { item: TemperatureRecord }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Feather name="trending-up" size={18} color={Colors.sensorOrange} />
        <Text style={styles.date}>{item.date}</Text>
      </View>
      <View style={styles.values}>
        <View style={styles.valueGroup}>
          <Text style={styles.label}>Media</Text>
          <Text style={styles.value}>{item.media}°C</Text>
        </View>
        <View style={styles.valueGroup}>
          <Text style={styles.label}>Maxima</Text>
          <Text style={styles.value}>{item.maxima}°C</Text>
        </View>
        <View style={styles.valueGroup}>
          <Text style={styles.label}>Minima</Text>
          <Text style={styles.value}>{item.minima}°C</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  date: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
  },
  values: {
    flexDirection: "row",
    gap: 24,
    paddingLeft: 28,
  },
  valueGroup: {
    gap: 2,
  },
  label: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
  },
  value: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
  },
});
