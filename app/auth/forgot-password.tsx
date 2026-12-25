// app/(auth)/forgot-password.tsx - FIXED
// ============================================================================
import LanguageToggle from "@/components/common/LanguageToggle";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { SafeAreaView, Text, View } from "react-native";
import ForgotPasswordForm from "../../components/auth/forgot-password/ForgotPasswordForm";
import { useLanguage } from "../../contexts/LanguageContext";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  // Mock scaleFont function; replace with your actual implementation
  const scaleFont = (size: number) => size;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View
        className={`flex-1 px-6 py-8 ${isRTL ? "text-right" : "text-left"}`}
      >
        {/* Language toggle in top-right corner */}
        <View className="absolute left-4 top-4 z-10">
          <LanguageToggle />
        </View>

        {/* Header - ✅ FIXED: Using modular translations */}
        <View className="mb-8 mt-14">
          <Text
            className={`text-2xl font-bold text-black ${
              isRTL ? "text-right" : "text-left"
            }`}
          >
            {t("auth.forgotPassword.headerTitle")}
          </Text>
          <Text
            className={`mt-2 text-base text-gray-600 ${
              isRTL ? "text-right" : "text-left"
            }`}
          >
            {t("auth.forgotPassword.headerSubtitle")}
          </Text>
        </View>

        <ForgotPasswordForm
          scaleFont={scaleFont}
          email={email}
          setEmail={setEmail}
        />
      </View>
    </SafeAreaView>
  );
}
