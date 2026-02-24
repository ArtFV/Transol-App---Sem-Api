import { isLiquidGlassAvailable } from "expo-glass-effect";
import { Tabs, useSegments } from "expo-router";
import { NativeTabs, Icon, Label } from "expo-router/unstable-native-tabs";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import { Platform, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import React from "react";
import { useThemeColors } from "@/hooks/useThemeColors";
import { HeaderActions } from "@/components/HeaderActions";

function NativeTabLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <Icon sf={{ default: "house", selected: "house.fill" }} />
        <Label>Home</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="registros">
        <Icon sf={{ default: "chart.xyaxis.line", selected: "chart.xyaxis.line" }} />
        <Label>Registros</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="alarme">
        <Icon sf={{ default: "clock", selected: "clock.fill" }} />
        <Label>Alarme</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="sensores">
        <Icon sf={{ default: "waveform.path.ecg", selected: "waveform.path.ecg" }} />
        <Label>Sensores</Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

// Tabs config: name → { icon, label }
const TAB_CONFIG: Record<string, { icon: React.ComponentProps<typeof Ionicons>["name"]; label: string }> = {
  index:    { icon: "home-outline",      label: "Home"      },
  registros:{ icon: "analytics-outline", label: "Registros" },
  alarme:   { icon: "time-outline",      label: "Alarme"    },
  sensores: { icon: "pulse-outline",     label: "Sensores"  },
};

function ClassicTabLayout() {
  const Colors = useThemeColors();
  const isDark = Colors.background === "#020617";
  const isWeb = Platform.OS === "web";
  const isIOS = Platform.OS === "ios";
  const { width } = useWindowDimensions();

  const isSmallPhone = width < 360;
  const isTablet = width >= 768;
  const tabBarHeight = isWeb ? 84 : isTablet ? 80 : isSmallPhone ? 56 : 64;

  // Pega o nome da aba ativa via segments
  const segments = useSegments();
  const activeTab = segments[segments.length - 1] ?? "index";

  const makeTabOptions = (name: keyof typeof TAB_CONFIG): object => {
    const { icon, label } = TAB_CONFIG[name];
    const isActive = activeTab === name;
    const iconSize = isSmallPhone ? 20 : 24;

    return {
      title: label,
      // Ícone + label lado a lado somente quando ativa
      tabBarIcon: ({ color, size, focused }: { color: string; size: number; focused: boolean }) => (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <Ionicons name={icon} size={iconSize} color={color} />
          {focused && (
            <Text
              style={{
                color,
                fontSize: isSmallPhone ? 11 : 13,
                fontFamily: "Inter_600SemiBold",
              }}
            >
              {label}
            </Text>
          )}
        </View>
      ),
      // Esconde o label padrão (usamos o customizado acima)
      tabBarShowLabel: false,
    };
  };

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.tabActive,
        tabBarInactiveTintColor: Colors.tabInactive,
        headerShown: true,
        headerRight: () => <HeaderActions />,
        headerRightContainerStyle: { paddingRight: 16 },
        headerStyle: { backgroundColor: Colors.surface },
        headerTitleStyle: {
          fontFamily: "Inter_600SemiBold",
          color: Colors.text,
        },
        headerTitle: "",
        tabBarStyle: {
          position: "absolute",
          backgroundColor: isIOS ? "transparent" : Colors.surface,
          borderTopWidth: isWeb ? 1 : 0,
          borderTopColor: Colors.border,
          elevation: 0,
          height: tabBarHeight,
          paddingBottom: isWeb ? 0 : isSmallPhone ? 4 : 8,
          paddingTop: isWeb ? 0 : 6,
        },
        tabBarBackground: () =>
          isIOS ? (
            <BlurView
              intensity={100}
              tint={isDark ? "dark" : "light"}
              style={StyleSheet.absoluteFill}
            />
          ) : isWeb ? (
            <View style={[StyleSheet.absoluteFill, { backgroundColor: Colors.surface }]} />
          ) : null,
      }}
    >
      <Tabs.Screen name="index"     options={makeTabOptions("index")}     />
      <Tabs.Screen name="registros" options={makeTabOptions("registros")} />
      <Tabs.Screen name="alarme"    options={makeTabOptions("alarme")}    />
      <Tabs.Screen name="sensores"  options={makeTabOptions("sensores")}  />
    </Tabs>
  );
}

export default function TabLayout() {
  if (isLiquidGlassAvailable()) {
    return <NativeTabLayout />;
  }
  return <ClassicTabLayout />;
}