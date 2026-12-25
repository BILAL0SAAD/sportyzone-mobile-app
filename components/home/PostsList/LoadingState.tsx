// components/home/PostsList/LoadingState.tsx
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { useTheme } from "../../../hooks/useTheme";
import { LoadingStateProps } from "./types";

export const LoadingState = React.memo<LoadingStateProps>(() => {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: theme.spacing["6xl"],
      }}
    >
      <View
        style={{
          width: 48,
          height: 48,
          borderWidth: 4,
          borderTopColor: "transparent",
          borderRadius: 24,
          marginBottom: theme.spacing.lg,
          borderColor: theme.colors.brand.primary,
        }}
      />
      <Text
        style={{
          fontSize: theme.typography.fontSizes.base,
          color: theme.colors.text.secondary,
          textAlign: "center",
        }}
      >
        {t("common.loading")}
      </Text>
    </View>
  );
});

LoadingState.displayName = "LoadingState";
