// components/providers/ThemeProvider.tsx - COMPLETE IMPLEMENTATION
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { ReactNode, useEffect, useState } from "react";
import { ActivityIndicator, useColorScheme, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/index";
import {
  initializeTheme,
  setIsDark,
  ThemeMode,
} from "../../store/slices/themeSlice";

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const dispatch = useDispatch();
  const systemColorScheme = useColorScheme();
  const { mode, isInitialized } = useSelector(
    (state: RootState) => state.theme
  );

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initTheme = async () => {
      try {
        console.log("🎨 ThemeProvider: Initializing theme...");

        // Get saved theme mode from AsyncStorage
        const savedMode = (await AsyncStorage.getItem(
          "themeMode"
        )) as ThemeMode | null;

        console.log("💾 ThemeProvider: Saved theme mode:", savedMode);
        console.log(
          "📱 ThemeProvider: System color scheme:",
          systemColorScheme
        );

        const themeMode: ThemeMode = savedMode || "system";

        let isDark = false;
        if (themeMode === "system") {
          isDark = systemColorScheme === "dark";
        } else {
          isDark = themeMode === "dark";
        }

        console.log("🎯 ThemeProvider: Final theme:", {
          mode: themeMode,
          isDark,
        });

        dispatch(initializeTheme({ mode: themeMode, isDark }));

        // Small delay to ensure state is updated
        setTimeout(() => {
          setIsLoading(false);
          console.log("✅ ThemeProvider: Theme initialization complete");
        }, 100);
      } catch (error) {
        console.error("❌ ThemeProvider: Error loading theme:", error);

        // Fallback to light theme
        dispatch(initializeTheme({ mode: "light", isDark: false }));
        setIsLoading(false);
      }
    };

    initTheme();
  }, [dispatch, systemColorScheme]);

  // Update theme when system theme changes (only if mode is 'system')
  useEffect(() => {
    if (mode === "system" && isInitialized) {
      const newIsDark = systemColorScheme === "dark";
      console.log(
        "🔄 ThemeProvider: System theme changed, updating to:",
        newIsDark
      );
      dispatch(setIsDark(newIsDark));
    }
  }, [mode, systemColorScheme, dispatch, isInitialized]);

  // Show loading screen while theme is being initialized
  if (isLoading || !isInitialized) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: systemColorScheme === "dark" ? "#000000" : "#ffffff",
        }}
      >
        <ActivityIndicator
          size="large"
          color={systemColorScheme === "dark" ? "#ffffff" : "#000000"}
        />
      </View>
    );
  }

  return <>{children}</>;
};
