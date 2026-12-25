// components/auth/signup/TermsCheckbox.tsx - Updated to use modular translations
// ============================================================================
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";

interface TermsCheckboxProps {
  agreedToTerms: boolean;
  setAgreedToTerms: (agreed: boolean) => void;
  termsLocalError: string | null;
  attemptedSubmit: boolean;
}

const TermsCheckbox: React.FC<TermsCheckboxProps> = ({
  agreedToTerms,
  setAgreedToTerms,
  termsLocalError,
  attemptedSubmit,
}) => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  return (
    <View className="flex-col mb-4">
      <TouchableOpacity
        onPress={() => setAgreedToTerms(!agreedToTerms)}
        className={`flex-row items-center ${isRTL ? "self-end" : "self-start"}`}
      >
        <Ionicons
          name={agreedToTerms ? "checkbox-outline" : "square-outline"}
          size={24}
          color={agreedToTerms ? "#10B981" : "#6B7280"}
        />
        <Text
          className={`text-base text-gray-700 ml-2 ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          {t("auth.signup.terms.agreement")}
        </Text>
      </TouchableOpacity>
      {termsLocalError && (attemptedSubmit || termsLocalError) && (
        <Text className="text-red-500 text-sm mt-1 px-1">
          {termsLocalError}
        </Text>
      )}
    </View>
  );
};

export default TermsCheckbox;
