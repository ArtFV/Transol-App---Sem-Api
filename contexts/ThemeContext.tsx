import React, { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type ThemeContextValue = {
  isDark: boolean;
  setIsDark: (value: boolean) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const THEME_STORAGE_KEY = "@appmanager:theme";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDarkState] = useState(false);

  // Carrega tema salvo (não bloqueia o toggle, só inicialização)
  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (stored === "dark") {
          setIsDarkState(true);
        }
      } catch {
        // ignore
      }
    })();
  }, []);

  const setIsDark = (value: boolean) => {
    setIsDarkState(value);
    AsyncStorage.setItem(THEME_STORAGE_KEY, value ? "dark" : "light").catch(() => {});
  };

  const value = useMemo(
    () => ({
      isDark,
      setIsDark,
    }),
    [isDark]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

