// components/home/PostsList/EmptyState.tsx
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useTheme } from "../../../hooks/useTheme";
import { EmptyStateProps } from "./types";

export const EmptyState = React.memo<EmptyStateProps>(({ onCreatePost }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { isRTL } = useLanguage();

  return (
    <View
      style={{
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: theme.spacing["6xl"],
      }}
    >
      <View
        style={{
          width: 96,
          height: 96,
          borderRadius: 48,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: theme.spacing.lg,
          backgroundColor: theme.colors.brand.primaryLight,
        }}
      >
        <Text style={{ fontSize: 48 }}>🔍</Text>
      </View>
      <Text
        style={{
          fontSize: theme.typography.fontSizes.xl,
          fontWeight: theme.typography.fontWeights.bold,
          marginBottom: theme.spacing.sm,
          color: theme.colors.text.primary,
          textAlign: "center",
        }}
      >
        {t("home.posts.emptyState.title")}
      </Text>
      <Text
        style={{
          textAlign: "center",
          fontSize: theme.typography.fontSizes.base,
          lineHeight:
            theme.typography.lineHeights.relaxed *
            theme.typography.fontSizes.base,
          maxWidth: 300,
          color: theme.colors.text.secondary,
          marginBottom: theme.spacing.lg,
        }}
      >
        {t("home.posts.emptyState.description")}
      </Text>
      <TouchableOpacity
        style={{
          paddingHorizontal: theme.spacing.lg,
          paddingVertical: theme.spacing.md,
          borderRadius: theme.borderRadius.full,
          backgroundColor: theme.colors.brand.primary,
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
        }}
        onPress={onCreatePost}
      >
        <Text
          style={{
            color: theme.colors.text.inverse,
            fontWeight: theme.typography.fontWeights.semibold,
            textAlign: "center",
          }}
        >
          {t("home.posts.emptyState.createPost")}
        </Text>
      </TouchableOpacity>
    </View>
  );
});

EmptyState.displayName = "EmptyState";
