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
import { useThemeColors, ThemeColors } from "@/hooks/useThemeColors";
import { fakeApi, ChartDataPoint } from "@/services/fakeApi";
import { SimpleChart } from "@/components/SimpleChart";

const SENSOR_OPTIONS = ["Temperatura 01", "Umidade 01", "Velocidade 01", "Pressão 01"];

export default function RegistrosScreen() {
  const Colors = useThemeColors();
  const styles = createStyles(Colors);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSensor, setSelectedSensor] = useState("Temperatura 01");
  const [selectedPeriod, setSelectedPeriod] = useState("Periodo");
  const [showSensorOptions, setShowSensorOptions] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [calendarMonth, setCalendarMonth] = useState(() => new Date());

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

  const isHumiditySensor = selectedSensor.toLowerCase().startsWith("umidade");
  const metricKey: "temperature" | "humidity" = isHumiditySensor ? "humidity" : "temperature";
  const metricLabel = isHumiditySensor ? "Umidade" : "Temperatura";

  const metricValues = chartData.map((d) => d[metricKey]);
  const avgValue = metricValues.length ? metricValues.reduce((a, b) => a + b, 0) / metricValues.length : 0;
  const maxValue = metricValues.length ? Math.max(...metricValues) : 0;
  const minValue = metricValues.length ? Math.min(...metricValues) : 0;

  const formatDateLabel = (date: Date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    return `${day}/${month}`;
  };

  const handleSelectDate = (day: number) => {
    const picked = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), day);
    setSelectedDate(picked);
    setSelectedPeriod(formatDateLabel(picked));
    setShowCalendar(false);
  };

  const handlePrevMonth = () => {
    const prev = new Date(calendarMonth);
    prev.setMonth(prev.getMonth() - 1);
    setCalendarMonth(prev);
  };

  const handleNextMonth = () => {
    const next = new Date(calendarMonth);
    next.setMonth(next.getMonth() + 1);
    setCalendarMonth(next);
  };

  const monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
  const weekDayLabels = ["D", "S", "T", "Q", "Q", "S", "S"];

  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const firstDayOfMonth = new Date(year, month, 1);
  const firstWeekday = firstDayOfMonth.getDay(); // 0 (Domingo) - 6 (Sábado)
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarCells: (number | null)[] = [];
  for (let i = 0; i < firstWeekday; i++) {
    calendarCells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    calendarCells.push(d);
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
        <Pressable style={styles.filterButton} onPress={() => setShowSensorOptions((prev) => !prev)}>
          <Text style={styles.filterText}>{selectedSensor}</Text>
          <Feather name="chevron-down" size={18} color={Colors.white} />
        </Pressable>

        <Pressable style={styles.filterButton} onPress={() => setShowCalendar((prev) => !prev)}>
          <Feather name="calendar" size={16} color={Colors.white} />
          <Text style={styles.filterText}>{selectedPeriod}</Text>
          <Feather name="chevron-down" size={18} color={Colors.white} />
        </Pressable>

        {showSensorOptions && (
          <View style={styles.dropdownCard}>
            {SENSOR_OPTIONS.map((option) => (
              <Pressable
                key={option}
                onPress={() => {
                  setSelectedSensor(option);
                  setShowSensorOptions(false);
                }}
                style={({ pressed }) => [
                  styles.dropdownItem,
                  option === selectedSensor && styles.dropdownItemActive,
                  pressed && styles.dropdownItemPressed,
                ]}
              >
                <Text
                  style={[
                    styles.dropdownItemText,
                    option === selectedSensor && styles.dropdownItemTextActive,
                  ]}
                >
                  {option}
                </Text>
              </Pressable>
            ))}
          </View>
        )}

        {showCalendar && (
          <View style={styles.calendarCard}>
            <View style={styles.calendarHeader}>
              <Pressable onPress={handlePrevMonth} style={styles.calendarNavButton}>
                <Feather name="chevron-left" size={16} color={Colors.textSecondary} />
              </Pressable>
              <Text style={styles.calendarHeaderText}>
                {monthNames[month]} {year}
              </Text>
              <Pressable onPress={handleNextMonth} style={styles.calendarNavButton}>
                <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
              </Pressable>
            </View>

            <View style={styles.calendarWeekRow}>
              {weekDayLabels.map((label) => (
                <Text key={label} style={styles.calendarWeekLabel}>
                  {label}
                </Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {calendarCells.map((day, index) => {
                if (!day) {
                  return <View key={index} style={styles.calendarDay} />;
                }

                const isSelected =
                  selectedDate &&
                  selectedDate.getFullYear() === year &&
                  selectedDate.getMonth() === month &&
                  selectedDate.getDate() === day;

                return (
                  <Pressable
                    key={index}
                    style={[
                      styles.calendarDay,
                      isSelected && styles.calendarDaySelected,
                    ]}
                    onPress={() => handleSelectDate(day)}
                  >
                    <Text
                      style={[
                        styles.calendarDayText,
                        isSelected && styles.calendarDayTextSelected,
                      ]}
                    >
                      {day}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.chartSection}>
        <SimpleChart data={chartData} />
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(260).duration(500)} style={styles.infoSection}>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Média ({metricLabel})</Text>
          <Text style={styles.infoValue}>{avgValue.toFixed(1)}</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Máximo ({metricLabel})</Text>
          <Text style={styles.infoValue}>{maxValue.toFixed(1)}</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Mínimo ({metricLabel})</Text>
          <Text style={styles.infoValue}>{minValue.toFixed(1)}</Text>
        </View>
      </Animated.View>
    </ScrollView>
  );
}

const createStyles = (Colors: ThemeColors) =>
  StyleSheet.create({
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
  dropdownCard: {
    marginTop: 8,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    overflow: "hidden",
  },
  dropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  dropdownItemActive: {
    backgroundColor: Colors.surfaceAlt,
  },
  dropdownItemPressed: {
    opacity: 0.9,
  },
  dropdownItemText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
  },
  dropdownItemTextActive: {
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
  },
  calendarCard: {
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  calendarHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  calendarHeaderText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: Colors.text,
  },
  calendarNavButton: {
    padding: 6,
    borderRadius: 999,
  },
  calendarWeekRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  calendarWeekLabel: {
    flex: 1,
    textAlign: "center",
    fontSize: 11,
    color: Colors.textTertiary,
    fontFamily: "Inter_400Regular",
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  calendarDay: {
    width: `${100 / 7}%`,
    paddingVertical: 6,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
  },
  calendarDaySelected: {
    backgroundColor: Colors.accentLight,
  },
  calendarDayText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
  },
  calendarDayTextSelected: {
    color: Colors.accent,
    fontFamily: "Inter_600SemiBold",
  },
  infoSection: {
    marginTop: 20,
    flexDirection: "column",
    gap: 10,
  },
  infoCard: {
    width: "100%",
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    gap: 4,
  },
  infoLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
  },
  infoValue: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
  },
});
