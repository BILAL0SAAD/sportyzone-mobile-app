// components/auth/verify-email/NavigationLinks.tsx
import { Link } from "expo-router";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";

type Props = {
  handleSignOut: () => void;
  isRTL: boolean;
};

const NavigationLinks = ({ handleSignOut, isRTL }: Props) => {
  const { t } = useTranslation();

  return (
    <>
      <View className="items-center mt-4">
        <TouchableOpacity onPress={handleSignOut}>
          <Text
            className={`text-base text-blue-600 ${
              isRTL ? "text-right" : "text-left"
            }`}
          >
            {t("auth.signOut")}
          </Text>
        </TouchableOpacity>
      </View>
      <View className="items-center mt-2">
        <Link href="/auth/login" asChild>
          <TouchableOpacity>
            <Text
              className={`text-base text-blue-600 ${
                isRTL ? "text-right" : "text-left"
              }`}
            >
              {t("auth.backToLogin")}
            </Text>
          </TouchableOpacity>
        </Link>
      </View>
    </>
  );
};

export default NavigationLinks;
