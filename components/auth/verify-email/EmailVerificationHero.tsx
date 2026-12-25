// components/auth/verify-email/EmailVerificationHero.tsx
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";

type Props = {
  email: string;
  isRTL: boolean;
};

const EmailVerificationHero = ({ email, isRTL }: Props) => {
  const { t } = useTranslation();

  return (
    <View className="items-center mb-10">
      {/* Icon with enhanced styling */}
      <View className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full items-center justify-center mb-6 shadow-sm">
        <Ionicons name="mail" size={40} color="#3B82F6" />
      </View>

      {/* Title */}
      <Text
        className="text-3xl font-bold text-gray-900 mb-3 text-center"
        style={{ writingDirection: isRTL ? "rtl" : "ltr" }}
      >
        {t("auth.verifyEmailTitle", "Verify Your Email")}
      </Text>

      {/* Subtitle */}
      <Text
        className="text-center text-gray-600 leading-7 mb-8 px-4"
        style={{ writingDirection: isRTL ? "rtl" : "ltr" }}
      >
        {t("auth.verifyEmailMessage", "We've sent a verification link to")}
      </Text>

      {/* Email Display with enhanced styling */}
      <View className="bg-white rounded-xl p-5 mb-6 border border-gray-200 w-full shadow-sm">
        <View className="flex-row items-center justify-center">
          <Ionicons
            name="mail-outline"
            size={20}
            color="#6B7280"
            style={{ marginRight: 8 }}
          />
          <Text
            className="text-lg font-semibold text-gray-900 flex-1 text-center"
            numberOfLines={1}
            ellipsizeMode="middle"
          >
            {email}
          </Text>
        </View>
      </View>

      {/* Instructions with better styling */}
      <View className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-5 w-full border border-blue-100">
        <Text
          className="text-blue-800 leading-7 text-center font-medium"
          style={{ writingDirection: isRTL ? "rtl" : "ltr" }}
        >
          {t(
            "auth.verifyEmailInstructions",
            "Click the link in your email to verify your account. Check your spam folder if you don't see it."
          )}
        </Text>
      </View>
    </View>
  );
};

export default EmailVerificationHero;
