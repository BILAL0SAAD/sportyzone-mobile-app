import React from "react";
import { useTranslation } from "react-i18next";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function SocialLogin() {
  const { t } = useTranslation();

  return (
    <>
      <View className="my-6 flex-row items-center">
        <View className="h-px flex-1 bg-gray-300" />
        <Text className="mx-4 text-gray-500">
          {t("auth.login.actions.orContinueWith", "auth.login.social.google")}
        </Text>
        <View className="h-px flex-1 bg-gray-300" />
      </View>

      <View className="flex-row space-x-4">
        <TouchableOpacity className="h-12 flex-1 flex-row items-center justify-center rounded-lg border border-gray-300">
          <Image
            source={require("../../../assets/images/google.png")}
            className="mr-2 h-5 w-5"
            resizeMode="contain"
          />
          <Text className="text-base text-black">Google</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}
