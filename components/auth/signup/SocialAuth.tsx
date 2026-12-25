import { useTranslation } from "react-i18next";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";

const SocialAuth = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  return (
    <>
      <View
        className={`my-6 flex-row items-center ${
          isRTL ? "flex-row-reverse" : "flex-row"
        }`}
      >
        <View className="h-px flex-1 bg-gray-300" />
        <Text className="mx-4 text-gray-500">
          {t("auth.signup.actions.orSignUpWith", "Or Sign up with")}
        </Text>
        <View className="h-px flex-1 bg-gray-300" />
      </View>

      <View
        className={`flex-row justify-between ${
          isRTL ? "flex-row-reverse" : "flex-row"
        }`}
      >
        <TouchableOpacity
          className={`ml-2 h-12 flex-1 flex-row items-center justify-center rounded-xl border border-gray-300 ${
            isRTL ? "flex-row-reverse" : ""
          }`}
        >
          <Image
            source={require("../../../assets/images/google.png")}
            className={`h-6 w-6 ${isRTL ? "ml-2" : "mr-2"}`}
          />
          <Text>Google</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default SocialAuth;
