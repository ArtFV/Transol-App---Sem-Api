import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Platform,
  ActivityIndicator,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, { FadeInDown } from "react-native-reanimated";
import Colors from "@/constants/colors";
import { fakeApi, ChartDataPoint } from "@/services/fakeApi";
import { SimpleChart } from "@/components/SimpleChart";

export default function RegistrosScreen() {
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSensor, setSelectedSensor] = useState("Temperatura 01");
  const [selectedPeriod, setSelectedPeriod] = useState("Periodo");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await fakeApi.getChartData();
      setChartData(data);
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingBottom: Platform.OS === "web" ? 34 + 84 : 100,
        paddingHorizontal: 20,
        paddingTop: 12,
      }}
      showsVerticalScrollIndicator={false}
    >
      <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.filterSection}>
        <Pressable style={styles.filterButton}>
          <Text style={styles.filterText}>{selectedSensor}</Text>
          <Feather name="chevron-down" size={18} color={Colors.white} />
        </Pressable>

        <Pressable style={styles.filterButton}>
          <Feather name="calendar" size={16} color={Colors.white} />
          <Text style={styles.filterText}>{selectedPeriod}</Text>
          <Feather name="chevron-down" size={18} color={Colors.white} />
        </Pressable>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.chartSection}>
        <SimpleChart data={chartData} />
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.background,
  },
  filterSection: {
    gap: 10,
    marginBottom: 20,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.accent,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 8,
  },
  filterText: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: Colors.white,
    fontFamily: "Inter_600SemiBold",
  },
  chartSection: {
    alignItems: "center",
  },
});
