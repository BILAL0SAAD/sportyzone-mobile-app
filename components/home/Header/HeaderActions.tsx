// components/home/Header/HeaderActions.tsx - RTL-AWARE VERSION
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useTheme } from "../../../hooks/useTheme";
import { HeaderActionsProps } from "./types";

export const HeaderActions = React.memo<HeaderActionsProps>(
  ({ onSearchPress, onNotificationsPress, notificationCount = 3 }) => {
    const theme = useTheme();
    const { isRTL } = useLanguage();

    return (
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          gap: theme.spacing.md,
        }}
      >
        {/* Search Button */}
        <TouchableOpacity
          style={{
            width: 44,
            height: 44,
            borderRadius: theme.borderRadius.lg,
            backgroundColor: theme.colors.background.tertiary,
            alignItems: "center",
            justifyContent: "center",
            shadowColor: theme.colors.border.primary,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
          }}
          onPress={onSearchPress}
          activeOpacity={0.8}
        >
          <Ionicons
            name="search"
            size={20}
            color={theme.colors.text.secondary}
          />
        </TouchableOpacity>

        {/* Notifications Button */}
        <TouchableOpacity
          style={{
            width: 44,
            height: 44,
            borderRadius: theme.borderRadius.lg,
            backgroundColor: theme.colors.background.tertiary,
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            shadowColor: theme.colors.border.primary,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
          }}
          onPress={onNotificationsPress}
          activeOpacity={0.8}
        >
          <Ionicons
            name="notifications"
            size={20}
            color={theme.colors.text.secondary}
          />

          {/* Notification Badge */}
          {notificationCount > 0 && (
            <View
              style={{
                position: "absolute",
                top: -2,
                right: isRTL ? undefined : -2,
                left: isRTL ? -2 : undefined,
                backgroundColor: theme.colors.status.error,
                borderRadius: theme.borderRadius.full,
                minWidth: 20,
                height: 20,
                alignItems: "center",
                justifyContent: "center",
                paddingHorizontal: theme.spacing.xs,
                borderWidth: 2,
                borderColor: theme.colors.background.card,
              }}
            >
              <Text
                style={{
                  color: theme.colors.text.inverse,
                  fontSize: theme.typography.fontSizes.xs,
                  fontWeight: theme.typography.fontWeights.bold,
                  textAlign: "center",
                }}
              >
                {notificationCount > 99 ? "99+" : notificationCount.toString()}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    );
  }
);

HeaderActions.displayName = "HeaderActions";
