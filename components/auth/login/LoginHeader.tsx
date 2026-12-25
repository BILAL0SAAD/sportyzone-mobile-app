// components/auth/login/LoginHeader.tsx
// ============================================================================
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";

export default function LoginHeader({
  scaleFont,
}: {
  scaleFont: (size: number) => number;
}) {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  return (
    <View className={`${isRTL ? "items-end" : "items-start"}`}>
      <Text
        className={`mt-6 font-bold text-black ${
          isRTL ? "text-right" : "text-left"
        }`}
        style={{ fontSize: scaleFont(24) }}
      >
        {t("auth.login.welcomeBack")}
      </Text>
      <Text
        className={`mb-6 text-base text-gray-600 ${
          isRTL ? "text-right" : "text-left"
        }`}
      >
        {t("auth.login.missedYou")}
      </Text>
    </View>
  );
}
