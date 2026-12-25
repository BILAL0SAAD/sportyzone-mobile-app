// store/slices/themeSlice.ts - UPDATED WITH isInitialized
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ThemeMode = "light" | "dark" | "system";

interface ThemeState {
  mode: ThemeMode;
  isDark: boolean;
  isInitialized: boolean; // Add this flag
}

const initialState: ThemeState = {
  mode: "system", // Default to system
  isDark: false,
  isInitialized: false, // Start as false
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
      console.log("🎨 Setting theme mode to:", action.payload);

      state.mode = action.payload;

      // Update isDark based on mode (except for system mode)
      if (action.payload === "light") {
        state.isDark = false;
      } else if (action.payload === "dark") {
        state.isDark = true;
      }
      // For 'system', isDark will be set by the ThemeProvider

      // Save to AsyncStorage
      AsyncStorage.setItem("themeMode", action.payload).catch((error) => {
        console.error("❌ Failed to save theme mode to AsyncStorage:", error);
      });
    },

    setIsDark: (state, action: PayloadAction<boolean>) => {
      console.log("🌓 Setting isDark to:", action.payload);
      state.isDark = action.payload;
    },

    toggleTheme: (state) => {
      let newMode: ThemeMode;

      if (state.mode === "system") {
        newMode = "light";
        state.isDark = false;
      } else if (state.mode === "light") {
        newMode = "dark";
        state.isDark = true;
      } else {
        newMode = "light";
        state.isDark = false;
      }

      state.mode = newMode;
      console.log("🔄 Theme toggled to:", newMode);

      // Save to AsyncStorage
      AsyncStorage.setItem("themeMode", newMode).catch((error) => {
        console.error("❌ Failed to save theme mode:", error);
      });
    },

    initializeTheme: (
      state,
      action: PayloadAction<{ mode: ThemeMode; isDark: boolean }>
    ) => {
      console.log("🚀 Initializing theme with:", action.payload);

      state.mode = action.payload.mode;
      state.isDark = action.payload.isDark;
      state.isInitialized = true; // Mark as initialized
    },

    resetTheme: (state) => {
      console.log("🔄 Resetting theme to defaults");

      state.mode = "system";
      state.isDark = false;
      state.isInitialized = false;

      AsyncStorage.removeItem("themeMode").catch((error) => {
        console.error(
          "❌ Failed to remove theme mode from AsyncStorage:",
          error
        );
      });
    },
  },
});

export const {
  setThemeMode,
  setIsDark,
  toggleTheme,
  initializeTheme,
  resetTheme,
} = themeSlice.actions;

export default themeSlice.reducer;

// Selectors
export const selectThemeMode = (state: { theme: ThemeState }) =>
  state.theme.mode;
export const selectIsDark = (state: { theme: ThemeState }) =>
  state.theme.isDark;
export const selectIsThemeInitialized = (state: { theme: ThemeState }) =>
  state.theme.isInitialized;
