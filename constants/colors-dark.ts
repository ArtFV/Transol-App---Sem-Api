import Colors from "./colors";

export type ThemeColors = typeof Colors;

// Paleta escura com fundo quase preto e bom contraste
const DarkColors: ThemeColors = {
  ...Colors,
  background: "#020617", // slate-950
  surface: "#020617",
  surfaceAlt: "#020617",
  cardBg: "#020617",
  text: "#F9FAFB", // zinc-50
  textSecondary: "#E5E7EB",
  textTertiary: "#9CA3AF",
  border: "#1F2937",
  borderLight: "#111827",
  primary: "#E5E7EB",
  primaryLight: "#9CA3AF",
  accent: "#60A5FA",
  accentLight: "#1D4ED8",
  success: "#34D399",
  successLight: "#064E3B",
  warning: "#FBBF24",
  warningLight: "#78350F",
  error: "#F87171",
  errorLight: "#7F1D1D",
  sensorOrange: "#F59E0B",
  sensorOrangeBg: "#451A03",
  overlay: "rgba(0, 0, 0, 0.7)",
  tabActive: "#F9FAFB",
  tabInactive: "#6B7280",
  toggleOn: "#60A5FA",
  toggleOff: "#111827",
  notificationDot: "#F97373",
  chartLine1: "#60A5FA",
  chartLine2: "#9CA3AF",
  light: Colors.light,
};

export default DarkColors;

