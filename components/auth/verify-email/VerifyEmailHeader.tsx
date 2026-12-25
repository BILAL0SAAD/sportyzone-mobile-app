// components/auth/verify-email/VerifyEmailHeader.tsx
import LanguageToggle from "@/components/common/LanguageToggle";
import { auth } from "@/firebase/config";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import React from "react";
import { useTranslation } from "react-i18next";
import { Alert, TouchableOpacity, View } from "react-native";

type Props = {
  isRTL: boolean;
  topInset: number;
};

const VerifyEmailHeader = ({ isRTL, topInset }: Props) => {
  const { t } = useTranslation();
  const router = useRouter();

  const handleBackToLogin = () => {
    Alert.alert(
      t("auth.confirmBackToLogin", "Go back to login?"),
      t(
        "auth.confirmBackToLoginMessage",
        "You'll need to sign up again if you go back now."
      ),
      [
        {
          text: t("common.cancel", "Cancel"),
          style: "cancel",
        },
        {
          text: t("common.confirm", "Confirm"),
          style: "destructive",
          onPress: async () => {
            try {
              await signOut(auth);
              router.replace("/auth/login");
            } catch (error) {
              console.error("Sign out error:", error);
            }
          },
        },
      ]
    );
  };

  return (
    <View
      className="bg-white px-4 py-3 border-b border-gray-100"
      style={{ paddingTop: topInset }}
    >
      <View className="flex-row items-center justify-between">
        <TouchableOpacity onPress={handleBackToLogin} className="p-2 -ml-2">
          <Ionicons
            name={isRTL ? "chevron-forward" : "chevron-back"}
            size={24}
            color="#374151"
          />
        </TouchableOpacity>
        <LanguageToggle />
      </View>
    </View>
  );
};

export default VerifyEmailHeader;
