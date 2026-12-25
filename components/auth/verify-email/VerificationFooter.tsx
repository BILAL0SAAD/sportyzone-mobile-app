import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";

type Props = {
  isRTL: boolean;
};

const VerificationFooter = ({ isRTL }: Props) => {
  const { t } = useTranslation();

  return (
    <View className="px-6 pb-8 pt-4">
      {/* Help Section */}
      <View className="bg-gray-50 rounded-xl p-5 border border-gray-100">
        <View className="flex-row items-center justify-center mb-3">
          <Ionicons
            name="help-circle-outline"
            size={20}
            color="#6B7280"
            style={{
              marginRight: isRTL ? 0 : 8,
              marginLeft: isRTL ? 8 : 0,
            }}
          />
          <Text
            className="text-gray-700 font-semibold text-base"
            style={{ writingDirection: isRTL ? "rtl" : "ltr" }}
          >
            {t("auth.needHelp", "Need Help?")}
          </Text>
        </View>

        <Text
          className="text-center text-gray-600 text-sm leading-6 mb-4"
          style={{ writingDirection: isRTL ? "rtl" : "ltr" }}
        >
          {t(
            "auth.verifyEmailFooter",
            "If you're having trouble, contact our support team"
          )}
        </Text>

        {/* Contact Support Button */}
        <TouchableOpacity
          className="bg-white rounded-lg py-3 px-4 border border-gray-200 flex-row items-center justify-center"
          activeOpacity={0.7}
        >
          <Ionicons
            name="mail-outline"
            size={16}
            color="#3B82F6"
            style={{
              marginRight: isRTL ? 0 : 6,
              marginLeft: isRTL ? 6 : 0,
            }}
          />
          <Text
            className="text-blue-600 font-semibold text-sm"
            style={{ writingDirection: isRTL ? "rtl" : "ltr" }}
          >
            {t("auth.contactSupport", "Contact Support")}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default VerificationFooter;
