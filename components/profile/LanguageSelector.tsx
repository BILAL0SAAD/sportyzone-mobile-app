// components/profile/LanguageSelector.tsx - UPDATED VERSION
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useLanguage } from "../../contexts/LanguageContext";
import { useTheme } from "../../hooks/useTheme";

export const LanguageSelector: React.FC = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { language, toggleLanguage, isRTL, isLanguageLoaded } = useLanguage();

  const handleLanguageToggle = () => {
    Alert.alert(t("settings.languageToggle.selectLanguage"), "", [
      {
        text: t("common.cancel"),
        style: "cancel",
      },
      {
        text:
          language === "en"
            ? t("settings.languageToggle.arabic")
            : t("settings.languageToggle.english"),
        onPress: toggleLanguage,
      },
    ]);
  };

  const getCurrentLanguageLabel = () => {
    return language === "en"
      ? t("settings.languageToggle.english")
      : t("settings.languageToggle.arabic");
  };

  // Show loading state if language is not loaded yet
  if (!isLanguageLoaded) {
    return (
      <View
        style={{
          backgroundColor: theme.colors.background.card,
          padding: 16,
          borderRadius: theme.borderRadius.lg,
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 12,
          borderWidth: 1,
          borderColor: theme.colors.border.primary,
        }}
      >
        <View
          style={{
            backgroundColor: theme.colors.status.info + "20",
            padding: 8,
            borderRadius: theme.borderRadius.md,
            marginRight: 12,
          }}
        >
          <Ionicons
            name="language"
            size={20}
            color={theme.colors.status.info}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontWeight: theme.typography.fontWeights.medium,
              color: theme.colors.text.primary,
            }}
          >
            Loading language...
          </Text>
        </View>
        <ActivityIndicator size="small" color={theme.colors.text.tertiary} />
      </View>
    );
  }

  return (
    <TouchableOpacity
      style={{
        backgroundColor: theme.colors.background.card,
        padding: 16,
        borderRadius: theme.borderRadius.lg,
        flexDirection: isRTL ? "row-reverse" : "row",
        alignItems: "center",
        marginBottom: 12,
        borderWidth: 1,
        borderColor: theme.colors.border.primary,
      }}
      onPress={handleLanguageToggle}
      activeOpacity={0.8}
    >
      <View
        style={{
          backgroundColor: theme.colors.status.info + "20",
          padding: 8,
          borderRadius: theme.borderRadius.md,
          marginRight: isRTL ? 0 : 12,
          marginLeft: isRTL ? 12 : 0,
        }}
      >
        <Ionicons name="language" size={20} color={theme.colors.status.info} />
      </View>
      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontWeight: theme.typography.fontWeights.medium,
            color: theme.colors.text.primary,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {t("settings.language.title")}
        </Text>
        <Text
          style={{
            fontSize: theme.typography.fontSizes.sm,
            color: theme.colors.text.secondary,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {t("profile.settings.language.current", {
            language: getCurrentLanguageLabel(),
          })}
        </Text>
      </View>
      <Ionicons
        name={isRTL ? "chevron-back" : "chevron-forward"}
        size={20}
        color={theme.colors.text.tertiary}
      />
    </TouchableOpacity>
  );
};
