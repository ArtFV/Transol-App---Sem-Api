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
import * as Haptics from "expo-haptics";
import Animated, { FadeInDown } from "react-native-reanimated";
import Colors from "@/constants/colors";
import { fakeApi, Alarm } from "@/services/fakeApi";
import { AlarmItem } from "@/components/AlarmItem";

export default function AlarmeScreen() {
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await fakeApi.getAlarms();
      setAlarms(data);
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggle = (id: string, value: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setAlarms((prev) =>
      prev.map((a) => (a.id === id ? { ...a, enabled: value } : a))
    );
  };

  const handleAdd = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleDelete = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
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
      <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.actionBar}>
        <Pressable
          style={({ pressed }) => [styles.actionBtn, styles.addBtn, pressed && styles.pressed]}
          onPress={handleAdd}
        >
          <Feather name="plus" size={20} color={Colors.white} />
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.actionBtn, styles.deleteBtn, pressed && styles.pressed]}
          onPress={handleDelete}
        >
          <Feather name="trash-2" size={18} color={Colors.white} />
        </Pressable>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.alarmList}>
        {alarms.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Feather name="bell-off" size={36} color={Colors.textTertiary} />
            <Text style={styles.emptyTitle}>Nenhum alarme</Text>
            <Text style={styles.emptyText}>Adicione alarmes para monitorar seus sensores</Text>
          </View>
        ) : (
          alarms.map((alarm) => (
            <AlarmItem key={alarm.id} alarm={alarm} onToggle={handleToggle} />
          ))
        )}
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
  actionBar: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  actionBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  addBtn: {
    backgroundColor: Colors.accent,
  },
  deleteBtn: {
    backgroundColor: Colors.primary,
  },
  pressed: {
    opacity: 0.8,
  },
  alarmList: {
    gap: 10,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    gap: 10,
  },
  emptyTitle: {
    fontSize: 17,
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
