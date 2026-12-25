import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";

export default function RedirectToLogin() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  return (
    <View
      className={`mt-8 flex-row justify-center ${
        isRTL ? "flex-row-reverse" : "flex-row"
      }`}
    >
      <Text className="text-base text-black">
        {t(
          "auth.signup.actions.alreadyHaveAccount",
          "Already have an account?"
        )}
      </Text>
      <Pressable onPress={() => router.push("/auth/login")}>
        <Text
          className={`ml-2 font-bold text-green-600 ${isRTL ? "mr-2" : "ml-2"}`}
        >
          {t("auth.signup.actions.login")}
        </Text>
      </Pressable>
    </View>
  );
}
