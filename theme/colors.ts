// theme/colors.ts - FIXED CLEAN INTERFACE

import { ColorValue, OpaqueColorValue } from "react-native";

export interface ColorScheme {
  primary: string | OpaqueColorValue | undefined;
  card: ColorValue | undefined;
  background: {
    primary: string;
    secondary: string;
    tertiary: string;
    card: string;
    overlay: string;
    disabled: string;
  };
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
    inverse: string;
    placeholder: string;
    disabled: string;
  };
  brand: {
    primary: string;
    primaryLight: string;
    primaryDark: string;
    secondary: string;
    accent: string;
  };
  status: {
    success: string;
    warning: string;
    error: string;
    info: string;
  };
  border: {
    primary: string;
    secondary: string;
    focus: string;
  };
  interactive: {
    buttonBg: string;
    hover: string;
    pressed: string;
  };
}

export const lightColors: ColorScheme = {
  background: {
    primary: "#FFFFFF",
    secondary: "#F8FAFC",
    tertiary: "#F1F5F9",
    card: "#FFFFFF",
    overlay: "rgba(0, 0, 0, 0.5)",
    disabled: "#E5E7EB",
  },
  text: {
    primary: "#1A1A1A",
    secondary: "rgba(26, 26, 26, 0.7)",
    tertiary: "rgba(26, 26, 26, 0.5)",
    inverse: "#FFFFFF",
    placeholder: "#9CA3AF",
    disabled: "#9CA3AF",
  },
  brand: {
    primary: "#05a759",
    primaryLight: "rgba(5, 167, 89, 0.1)",
    primaryDark: "#059669",
    secondary: "#3B82F6",
    accent: "#F59E0B",
  },
  status: {
    success: "#10B981",
    warning: "#F59E0B",
    error: "#EF4444",
    info: "#3B82F6",
  },
  border: {
    primary: "rgba(0, 0, 0, 0.1)",
    secondary: "rgba(0, 0, 0, 0.05)",
    focus: "#05a759",
  },
  interactive: {
    buttonBg: "rgba(0, 0, 0, 0.05)",
    hover: "rgba(0, 0, 0, 0.03)",
    pressed: "rgba(0, 0, 0, 0.08)",
  },
  primary: undefined,
  card: undefined,
};

export const darkColors: ColorScheme = {
  background: {
    primary: "#000000",
    secondary: "#111827",
    tertiary: "#1F2937",
    card: "#111827",
    overlay: "rgba(0, 0, 0, 0.8)",
    disabled: "#374151",
  },
  text: {
    primary: "#FFFFFF",
    secondary: "rgba(255, 255, 255, 0.8)",
    tertiary: "rgba(255, 255, 255, 0.6)",
    inverse: "#000000",
    placeholder: "#6B7280",
    disabled: "#6B7280",
  },
  brand: {
    primary: "#05a759",
    primaryLight: "rgba(5, 167, 89, 0.2)",
    primaryDark: "#059669",
    secondary: "#3B82F6",
    accent: "#F59E0B",
  },
  status: {
    success: "#10B981",
    warning: "#F59E0B",
    error: "#EF4444",
    info: "#3B82F6",
  },
  border: {
    primary: "rgba(255, 255, 255, 0.1)",
    secondary: "rgba(255, 255, 255, 0.05)",
    focus: "#05a759",
  },
  interactive: {
    buttonBg: "rgba(255, 255, 255, 0.08)",
    hover: "rgba(255, 255, 255, 0.05)",
    pressed: "rgba(255, 255, 255, 0.12)",
  },
  primary: undefined,
  card: undefined,
};
