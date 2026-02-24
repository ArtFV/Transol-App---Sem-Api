import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, ScrollView, RefreshControl, Platform, ActivityIndicator } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import Colors from "@/constants/colors";
import { useThemeColors, ThemeColors } from "@/hooks/useThemeColors";
import { useAuth } from "@/contexts/AuthContext";
import { fakeApi, Sensor, TemperatureRecord } from "@/services/fakeApi";
import { SensorCard } from "@/components/SensorCard";
import { TemperatureHistoryItem } from "@/components/TemperatureHistoryItem";

export default function HomeScreen() {
  const Colors = useThemeColors();
  const styles = createStyles(Colors);
  const { user } = useAuth();
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [history, setHistory] = useState<TemperatureRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const [sensorsData, historyData] = await Promise.all([
        fakeApi.getSensors(),
        fakeApi.getTemperatureHistory(),
      ]);
      setSensors(sensorsData.slice(0, 4));
      setHistory(historyData);
    } catch {
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  if (isLoading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: Colors.background }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: Colors.background }]}
      contentContainerStyle={{
        paddingBottom: Platform.OS === "web" ? 34 + 84 : 100,
      }}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />
      }
    >
      <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.greetingSection}>
        <View style={styles.greetingRow}>
          <View style={styles.avatarSmall}>
            <Feather name="user" size={20} color={Colors.textSecondary} />
          </View>
          <Text style={styles.greetingText}>Ola, {user?.name || "User"}</Text>
        </View>
        <View style={styles.companyRow}>
          <Text style={styles.companyLabel}>EMPRESA</Text>
          <View style={styles.locationRow}>
            <Text style={styles.locationText}>Localizacao</Text>
            <Feather name="map-pin" size={14} color={Colors.textSecondary} />
          </View>
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.sensorSection}>
        <View style={styles.sensorIndicator} />
        <View style={styles.sensorGrid}>
          {sensors.map((sensor) => (
            <SensorCard key={sensor.id} sensor={sensor} />
          ))}
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.historySection}>
        {history.map((item) => (
          <TemperatureHistoryItem key={item.id} item={item} />
        ))}
      </Animated.View>
    </ScrollView>
  );
}

const createStyles = (Colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    loadingContainer: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
    greetingSection: {
      paddingHorizontal: 20,
      paddingTop: 12,
      gap: 8,
    },
    greetingRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    avatarSmall: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: Colors.surfaceAlt,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: Colors.border,
    },
    greetingText: {
      fontSize: 20,
      fontWeight: "700",
      color: Colors.text,
      fontFamily: "Inter_700Bold",
    },
    companyRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: 8,
    },
    companyLabel: {
      fontSize: 12,
      fontWeight: "600",
      color: Colors.textSecondary,
      fontFamily: "Inter_600SemiBold",
      letterSpacing: 0.5,
    },
    locationRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    locationText: {
      fontSize: 13,
      color: Colors.textSecondary,
      fontFamily: "Inter_400Regular",
    },
    sensorSection: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 20,
      marginTop: 20,
      gap: 12,
    },
    sensorIndicator: {
      width: 4,
      height: 80,
      borderRadius: 2,
      backgroundColor: Colors.accent,
    },
    sensorGrid: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
    },
    historySection: {
      paddingHorizontal: 20,
      marginTop: 20,
      gap: 10,
    },
  });
