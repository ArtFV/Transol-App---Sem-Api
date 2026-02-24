import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  TextInput,
  Platform,
  ActivityIndicator,
  Modal,
  Alert,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInDown } from "react-native-reanimated";
import Colors from "@/constants/colors";
import { useThemeColors, ThemeColors } from "@/hooks/useThemeColors";
import { fakeApi, Sensor } from "@/services/fakeApi";
import { SensorListItem } from "@/components/SensorListItem";

export default function SensoresScreen() {
  const Colors = useThemeColors();
  const styles = createStyles(Colors);
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Add modal state
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [newName, setNewName] = useState("");
  const [newLocation, setNewLocation] = useState("");

  // Delete mode state
  const [deleteMode, setDeleteMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await fakeApi.getSensors();
      setSensors(data);
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  const filtered = sensors.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ── Add ──────────────────────────────────────────────────────────────────
  const handleOpenAdd = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setNewName("");
    setNewLocation("");
    setAddModalVisible(true);
  };

  const handleConfirmAdd = () => {
    if (!newName.trim()) {
      Alert.alert("Atenção", "Informe um nome para o sensor.");
      return;
    }

    const newSensor: Sensor = {
      id: Date.now().toString(),
      name: newName.trim(),
      type: "temperature",
      location: newLocation.trim() || "Local não definido",
      status: "online",
      value: 0,
      unit: "C",
    };

    setSensors((prev) => [newSensor, ...prev]);
    setAddModalVisible(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  // ── Delete ────────────────────────────────────────────────────────────────
  const handleOpenDelete = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedIds(new Set());
    setDeleteMode(true);
  };

  const handleCancelDelete = () => {
    setDeleteMode(false);
    setSelectedIds(new Set());
  };

  const handleToggleSelect = (id: string) => {
    Haptics.selectionAsync();
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleConfirmDelete = () => {
    if (selectedIds.size === 0) {
      Alert.alert("Atenção", "Selecione ao menos um sensor para excluir.");
      return;
    }
    setSensors((prev) => prev.filter((s) => !selectedIds.has(s.id)));
    setDeleteMode(false);
    setSelectedIds(new Set());
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          paddingBottom: Platform.OS === "web" ? 34 + 84 : 100,
          paddingHorizontal: 20,
          paddingTop: 12,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.topBar}>
          <View style={styles.actionBar}>
            <Pressable
              style={({ pressed }) => [styles.actionBtn, styles.addBtn, pressed && styles.pressed]}
              onPress={handleOpenAdd}
            >
              <Feather name="plus" size={20} color={Colors.white} />
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.actionBtn,
                deleteMode ? styles.deleteBtnActive : styles.deleteBtn,
                pressed && styles.pressed,
              ]}
              onPress={deleteMode ? handleCancelDelete : handleOpenDelete}
            >
              <Feather name={deleteMode ? "x" : "trash-2"} size={18} color={Colors.white} />
            </Pressable>
          </View>

          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Pesquisar..."
              placeholderTextColor={Colors.textTertiary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <Feather name="search" size={18} color={Colors.textTertiary} />
          </View>
        </Animated.View>

        {/* Delete mode banner */}
        {deleteMode && (
          <Animated.View entering={FadeInDown.duration(300)} style={styles.deleteBanner}>
            <Text style={styles.deleteBannerText}>
              {selectedIds.size === 0
                ? "Selecione os sensores para excluir"
                : `${selectedIds.size} selecionado(s)`}
            </Text>
            <Pressable
              style={({ pressed }) => [styles.confirmDeleteBtn, pressed && styles.pressed]}
              onPress={handleConfirmDelete}
            >
              <Feather name="trash-2" size={16} color={Colors.white} />
              <Text style={styles.confirmDeleteText}>Excluir</Text>
            </Pressable>
          </Animated.View>
        )}

        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.sensorList}>
          {filtered.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Feather name="cpu" size={36} color={Colors.textTertiary} />
              <Text style={styles.emptyTitle}>Nenhum sensor encontrado</Text>
              <Text style={styles.emptyText}>Adicione sensores ou altere sua pesquisa</Text>
            </View>
          ) : (
            filtered.map((sensor) => (
              <Pressable
                key={sensor.id}
                onPress={() => deleteMode && handleToggleSelect(sensor.id)}
                style={[
                  styles.sensorRow,
                  deleteMode && selectedIds.has(sensor.id) && styles.sensorRowSelected,
                ]}
              >
                {deleteMode && (
                  <View
                    style={[
                      styles.checkbox,
                      selectedIds.has(sensor.id) && styles.checkboxChecked,
                    ]}
                  >
                    {selectedIds.has(sensor.id) && (
                      <Feather name="check" size={14} color={Colors.white} />
                    )}
                  </View>
                )}
                <View style={styles.sensorItemWrapper}>
                  <SensorListItem sensor={sensor} />
                </View>
              </Pressable>
            ))
          )}
        </Animated.View>
      </ScrollView>

      {/* ── Add Modal ─────────────────────────────────────────────────────── */}
      <Modal
        visible={addModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setAddModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Novo Sensor</Text>

            <Text style={styles.fieldLabel}>Nome</Text>
            <TextInput
              style={styles.fieldInput}
              placeholder="Ex: Sensor de temperatura"
              placeholderTextColor={Colors.textTertiary}
              value={newName}
              onChangeText={setNewName}
              returnKeyType="next"
            />

            <Text style={styles.fieldLabel}>Localização</Text>
            <TextInput
              style={styles.fieldInput}
              placeholder="Ex: Sala A"
              placeholderTextColor={Colors.textTertiary}
              value={newLocation}
              onChangeText={setNewLocation}
              returnKeyType="done"
              onSubmitEditing={handleConfirmAdd}
            />

            <View style={styles.modalActions}>
              <Pressable
                style={({ pressed }) => [styles.modalBtn, styles.cancelBtn, pressed && styles.pressed]}
                onPress={() => setAddModalVisible(false)}
              >
                <Text style={styles.cancelBtnText}>Cancelar</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [styles.modalBtn, styles.confirmBtn, pressed && styles.pressed]}
                onPress={handleConfirmAdd}
              >
                <Text style={styles.confirmBtnText}>Adicionar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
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
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  actionBar: {
    flexDirection: "row",
    gap: 8,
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
  deleteBtnActive: {
    backgroundColor: Colors.textSecondary,
  },
  pressed: {
    opacity: 0.8,
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 44,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    fontFamily: "Inter_400Regular",
  },
  sensorList: {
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

  // Delete mode
  deleteBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  deleteBannerText: {
    fontSize: 14,
    color: Colors.text,
    fontFamily: "Inter_400Regular",
  },
  confirmDeleteBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  confirmDeleteText: {
    fontSize: 14,
    color: Colors.white,
    fontFamily: "Inter_600SemiBold",
  },
  sensorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 12,
  },
  sensorRowSelected: {
    backgroundColor: Colors.surface,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 4,
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  sensorItemWrapper: {
    flex: 1,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  modalCard: {
    width: "100%",
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 24,
    gap: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.text,
    fontFamily: "Inter_600SemiBold",
    marginBottom: 4,
  },
  fieldLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
    marginBottom: -6,
  },
  fieldInput: {
    height: 44,
    backgroundColor: Colors.background,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    fontSize: 15,
    color: Colors.text,
    fontFamily: "Inter_400Regular",
  },
  modalActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 4,
  },
  modalBtn: {
    flex: 1,
    height: 44,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelBtn: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cancelBtnText: {
    fontSize: 15,
    color: Colors.textSecondary,
    fontFamily: "Inter_400Regular",
  },
  confirmBtn: {
    backgroundColor: Colors.accent,
  },
  confirmBtnText: {
    fontSize: 15,
    color: Colors.white,
    fontFamily: "Inter_600SemiBold",
  },
});