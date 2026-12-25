// components/profile/ThemeSelector.tsx
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../contexts/LanguageContext";
import { useTheme } from "../../hooks/useTheme";
import { useAppDispatch, useAppSelector } from "../../store";
import { setThemeMode } from "../../store/slices/themeSlice";

export const ThemeSelector: React.FC = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { isRTL } = useLanguage();
  const dispatch = useAppDispatch();
  const { mode, isDark } = useAppSelector((state) => state.theme);

  const handleThemeModeChange = (newMode: "light" | "dark" | "system") => {
    dispatch(setThemeMode(newMode));
  };

  const getThemeIcon = (themeMode: string) => {
    if (themeMode === "system") return "phone-portrait-outline";
    return themeMode === "dark" ? "moon" : "sunny";
  };

  const getCurrentThemeIcon = () => {
    if (mode === "system") return "phone-portrait-outline";
    return isDark ? "moon" : "sunny";
  };

  const getThemeLabel = () => {
    if (mode === "system") return t("profile.settings.theme.system");
    return isDark
      ? t("profile.settings.theme.dark")
      : t("profile.settings.theme.light");
  };

  return (
    <View
      style={{
        backgroundColor: theme.colors.background.card,
        padding: 16,
        borderRadius: theme.borderRadius.lg,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: theme.colors.border.primary,
      }}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <View
          style={{
            backgroundColor: theme.colors.brand.primaryLight,
            padding: 8,
            borderRadius: theme.borderRadius.md,
            marginRight: isRTL ? 0 : 12,
            marginLeft: isRTL ? 12 : 0,
          }}
        >
          <Ionicons
            name={getCurrentThemeIcon()}
            size={20}
            color={theme.colors.brand.primary}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontWeight: theme.typography.fontWeights.medium,
              color: theme.colors.text.primary,
              fontSize: theme.typography.fontSizes.base,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {t("profile.settings.theme.title")}
          </Text>
          <Text
            style={{
              fontSize: theme.typography.fontSizes.sm,
              color: theme.colors.text.secondary,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {t("profile.settings.theme.current", {
              theme: getThemeLabel(),
            })}
          </Text>
        </View>
      </View>

      {/* Theme Options */}
      <View style={{ gap: 8 }}>
        {["light", "dark", "system"].map((themeMode) => (
          <TouchableOpacity
            key={themeMode}
            style={{
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
              paddingVertical: 8,
              paddingHorizontal: 12,
              borderRadius: theme.borderRadius.md,
              backgroundColor:
                mode === themeMode
                  ? theme.colors.brand.primaryLight
                  : "transparent",
            }}
            onPress={() => handleThemeModeChange(themeMode as any)}
            activeOpacity={0.7}
          >
            <View
              style={{
                width: 20,
                height: 20,
                borderRadius: 10,
                borderWidth: 2,
                borderColor:
                  mode === themeMode
                    ? theme.colors.brand.primary
                    : theme.colors.border.primary,
                backgroundColor:
                  mode === themeMode
                    ? theme.colors.brand.primary
                    : "transparent",
                alignItems: "center",
                justifyContent: "center",
                marginRight: isRTL ? 0 : 12,
                marginLeft: isRTL ? 12 : 0,
              }}
            >
              {mode === themeMode && (
                <Ionicons name="checkmark" size={12} color="white" />
              )}
            </View>
            <Ionicons
              name={getThemeIcon(themeMode)}
              size={16}
              color={theme.colors.text.secondary}
              style={{
                marginRight: isRTL ? 0 : 8,
                marginLeft: isRTL ? 8 : 0,
              }}
            />
            <Text
              style={{
                color:
                  mode === themeMode
                    ? theme.colors.brand.primary
                    : theme.colors.text.primary,
                fontWeight:
                  mode === themeMode
                    ? theme.typography.fontWeights.semibold
                    : theme.typography.fontWeights.normal,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {t(`profile.settings.theme.${themeMode}`)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
