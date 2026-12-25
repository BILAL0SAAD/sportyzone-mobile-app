// components/home/Header/UserInfo.tsx
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useHeaderGreeting } from "../../../hooks/home/header/index";
import { useTheme } from "../../../hooks/useTheme";
import { UserInfoProps } from "./types";

export const UserInfo = React.memo<UserInfoProps>(({ user }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { isRTL } = useLanguage();
  const { getGreeting, getGreetingEmoji } = useHeaderGreeting();

  return (
    <View
      style={{
        flex: 1,
        [isRTL ? "marginRight" : "marginLeft"]: theme.spacing.lg,
      }}
    >
      {/* Greeting */}
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          marginBottom: 4,
        }}
      >
        <Text
          style={{
            fontSize: theme.typography.fontSizes.sm,
            fontWeight: theme.typography.fontWeights.medium,
            color: theme.colors.text.secondary,
            letterSpacing: 0.3,
          }}
        >
          {getGreeting()}
        </Text>
        <Text
          style={{
            fontSize: 16,
            [isRTL ? "marginRight" : "marginLeft"]: 6,
          }}
        >
          {getGreetingEmoji()}
        </Text>
      </View>

      {/* User Name */}
      <Text
        style={{
          fontSize: theme.typography.fontSizes["2xl"],
          fontWeight: theme.typography.fontWeights.extrabold,
          color: theme.colors.text.primary,
          letterSpacing: -0.3,
          marginBottom: 4,
          textAlign: isRTL ? "right" : "left",
        }}
        numberOfLines={1}
      >
        {user?.name
          ? user.name.split(" ")[0]
          : t("home.header.shortWelcome", "Hi there!")}
      </Text>

      {/* Location */}
      <View
        style={{
          backgroundColor: theme.colors.brand.primaryLight,
          borderRadius: theme.borderRadius.md,
          paddingHorizontal: theme.spacing.sm,
          paddingVertical: 4,
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          alignSelf: isRTL ? "flex-end" : "flex-start",
        }}
      >
        <Ionicons
          name="location"
          size={12}
          color={theme.colors.brand.primary}
          style={{
            [isRTL ? "marginLeft" : "marginRight"]: 4,
          }}
        />
        <Text
          style={{
            fontSize: 12,
            fontWeight: theme.typography.fontWeights.semibold,
            color: theme.colors.brand.primary,
            letterSpacing: 0.2,
          }}
          numberOfLines={1}
        >
          {user?.location || t("home.header.defaultLocation", "Unknown")}
        </Text>
      </View>
    </View>
  );
});

UserInfo.displayName = "UserInfo";
