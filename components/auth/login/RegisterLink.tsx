import { router } from "expo-router";
import React from "react";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";

export default function RegisterLink() {
  const { t } = useTranslation();

  return (
    <View className="mt-8 flex-row justify-center">
      <Text className="text-base text-black">
        {t("auth.login.actions.noAccount", "Don't have an account?")}
      </Text>
      <Pressable onPress={() => router.push("/auth/signup")}>
        <Text className="ml-2 text-base font-semibold text-green-600">
          {t("auth.login.actions.register", "Register")}
        </Text>
      </Pressable>
    </View>
  );
}
