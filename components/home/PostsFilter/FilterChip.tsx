// components/home/PostsFilter/FilterChip.tsx - FIXED RTL VERSION
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useTheme } from "../../../hooks/useTheme";
import { FilterChipProps } from "./types";

export const FilterChip = React.memo<FilterChipProps>(
  ({ item, isActive, onPress, showCount = false }) => {
    const theme = useTheme();
    const { isRTL } = useLanguage();

    return (
      <TouchableOpacity
        style={{
          marginRight: theme.spacing.sm, // Always use marginRight for consistent spacing
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          borderRadius: theme.borderRadius.full,
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          backgroundColor: isActive
            ? theme.colors.brand.primary
            : theme.colors.background.tertiary,
          borderWidth: 1,
          borderColor: isActive
            ? theme.colors.brand.primary
            : theme.colors.border.secondary,
        }}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <Ionicons
          name={item.icon as any}
          size={14}
          color={
            isActive
              ? theme.colors.text.inverse
              : item.color || theme.colors.text.secondary
          }
        />
        <Text
          style={{
            marginLeft: isRTL ? 0 : theme.spacing.xs,
            marginRight: isRTL ? theme.spacing.xs : 0,
            fontSize: theme.typography.fontSizes.sm,
            fontWeight: theme.typography.fontWeights.medium,
            color: isActive
              ? theme.colors.text.inverse
              : theme.colors.text.primary,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {item.label}
        </Text>
        {showCount && item.count && (
          <View
            style={{
              marginLeft: isRTL ? 0 : theme.spacing.xs,
              marginRight: isRTL ? theme.spacing.xs : 0,
              paddingHorizontal: theme.spacing.xs,
              paddingVertical: 2,
              borderRadius: theme.borderRadius.sm,
              backgroundColor: isActive
                ? "rgba(255,255,255,0.3)"
                : theme.colors.brand.primary,
            }}
          >
            <Text
              style={{
                fontSize: theme.typography.fontSizes.xs,
                fontWeight: theme.typography.fontWeights.bold,
                color: theme.colors.text.inverse,
                textAlign: "center",
              }}
            >
              {item.count}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  }
);

FilterChip.displayName = "FilterChip";
