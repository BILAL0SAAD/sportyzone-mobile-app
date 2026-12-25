// components/auth/welcome/WelcomeContent.tsx
// ============================================================================
import { useRouter } from "expo-router";
import React from "react";
import { useTranslation } from "react-i18next";
import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
// eslint-disable-next-line import/no-named-as-default
import Button from "../../common/Button";

export default function WelcomeContent() {
  const { width, height } = useWindowDimensions();
  const router = useRouter();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  return (
    <View
      style={[
        styles.content,
        {
          paddingHorizontal: width * 0.06,
          paddingBottom: height * 0.03,
        },
      ]}
    >
      <Text
        style={[
          styles.title,
          { fontSize: width * 0.11, textAlign: isRTL ? "right" : "left" },
        ]}
      >
        {t("auth.welcome.title")}
      </Text>

      <View style={{ marginVertical: height * 0.025 }}>
        <Text
          style={[
            styles.subText,
            { fontSize: width * 0.04, textAlign: isRTL ? "right" : "left" },
          ]}
        >
          {t("auth.welcome.subtitle")}
        </Text>
      </View>

      <Button
        title={t("auth.welcome.getStarted")}
        onPress={() => router.push("/auth/signup")}
        filled
        style={{ marginTop: height * 0.02 }}
      />

      <View
        style={{
          marginTop: height * 0.025,
          flexDirection: isRTL ? "row-reverse" : "row",
          justifyContent: "center",
        }}
      >
        <Text style={[styles.subText, { fontSize: width * 0.04 }]}>
          {t("auth.welcome.alreadyMember")}
        </Text>
        <Pressable onPress={() => router.push("/auth/login")}>
          <Text
            style={[
              styles.loginLink,
              {
                fontSize: width * 0.04,
              },
            ]}
          >
            {t("auth.welcome.signIn")}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    zIndex: 10,
  },
  title: {
    fontWeight: "bold",
    color: "#fff",
  },
  subText: {
    color: "#fff",
  },
  loginLink: {
    fontWeight: "bold",
    color: "#fff",
    textDecorationLine: "underline",
  },
});
