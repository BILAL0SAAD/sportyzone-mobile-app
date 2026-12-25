// components/common/LanguageToggle.tsx - FIXED
// ============================================================================
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { useLanguage } from "../../contexts/LanguageContext";

export default function LanguageToggle() {
  const { t, i18n } = useTranslation();
  const { language, toggleLanguage, isRTL } = useLanguage();

  const handleLanguageToggle = () => {
    const newLanguage = language === "en" ? "ar" : "en";

    i18n.changeLanguage(newLanguage);
    toggleLanguage();
  };

  return (
    <TouchableOpacity
      onPress={handleLanguageToggle}
      style={[styles.button, isRTL && styles.buttonRTL]}
    >
      <Ionicons name="language" size={20} color="#2f855a" />
      <Text style={[styles.text, isRTL && styles.textRTL]}>
        {
          language === "en"
            ? t("common.language.arabic") // ✅ FIXED: was "languageToggle.arabic"
            : t("common.language.english") // ✅ FIXED: was "languageToggle.english"
        }
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e6fffa", // soft teal-ish background
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#2f855a", // matching icon color for subtle border
  },
  buttonRTL: {
    flexDirection: "row-reverse", // RTL support
  },
  text: {
    color: "#2f855a",
    fontWeight: "600",
    fontSize: 14,
    marginLeft: 8,
  },
  textRTL: {
    marginLeft: 0,
    marginRight: 8, // RTL margin
  },
});
