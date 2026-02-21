import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  RefreshControl,
  Platform,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeInDown } from "react-native-reanimated";
import Colors from "@/constants/colors";
import { useAuth } from "@/contexts/AuthContext";
import { fakeApi, DashboardStats, Activity } from "@/services/fakeApi";
import { StatCard } from "@/components/StatCard";
import { ActivityItem } from "@/components/ActivityItem";

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const [statsData, activitiesData] = await Promise.all([
        fakeApi.getDashboardStats(),
        fakeApi.getActivities(),
      ]);
      setStats(statsData);
      setActivities(activitiesData);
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
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.accent} />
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
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.accent} />
      }
    >
      <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.greeting}>
        <Text style={styles.greetingText}>
          Ola, {user?.name || "Usuario"}
        </Text>
        <Text style={styles.greetingSub}>Aqui esta o resumo do seu dia</Text>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(200).duration(500)}>
        <Text style={styles.sectionTitle}>Visao geral</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statsRow}>
            <StatCard
              title="Total Projetos"
              value={stats?.totalProjects || 0}
              iconName="folder"
              color={Colors.accent}
            />
            <StatCard
              title="Projetos Ativos"
              value={stats?.activeProjects || 0}
              iconName="zap"
              color={Colors.success}
            />
          </View>
          <View style={styles.statsRow}>
            <StatCard
              title="Tarefas Concluidas"
              value={stats?.completedTasks || 0}
              iconName="check-circle"
              color={Colors.accentDark}
            />
            <StatCard
              title="Tarefas Pendentes"
              value={stats?.pendingTasks || 0}
              iconName="clock"
              color={Colors.warning}
            />
          </View>
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(300).duration(500)}>
        <Text style={styles.sectionTitle}>Atividade recente</Text>
        <View style={styles.activityCard}>
          {activities.map((item, index) => (
            <View key={item.id}>
              <ActivityItem item={item} />
              {index < activities.length - 1 && <View style={styles.separator} />}
            </View>
          ))}
        </View>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.background,
  },
  greeting: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
    gap: 4,
  },
  greetingText: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.text,
    fontFamily: "Inter_700Bold",
  },
  greetingSub: {
    fontSize: 15,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.text,
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 12,
    fontFamily: "Inter_600SemiBold",
  },
  statsGrid: {
    paddingHorizontal: 20,
    gap: 12,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  activityCard: {
    marginHorizontal: 20,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  separator: {
    height: 1,
    backgroundColor: Colors.borderLight,
  },
});
