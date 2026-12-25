// components/home/PostsFilter/LocationSelector.tsx
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useFilterData } from "../../../hooks/home/postsFilter/index";
import { useTheme } from "../../../hooks/useTheme";
import { LocationSelectorProps } from "./types";

export const LocationSelector = React.memo<LocationSelectorProps>(
  ({ activeLocation, onLocationChange }) => {
    const theme = useTheme();
    const { isRTL } = useLanguage();
    const { getActiveLocationLabel } = useFilterData();

    return (
      <TouchableOpacity
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          borderRadius: theme.borderRadius.full,
          backgroundColor:
            activeLocation !== "all"
              ? theme.colors.brand.primary
              : theme.colors.background.secondary,
          borderWidth: 1,
          borderColor:
            activeLocation !== "all"
              ? theme.colors.brand.primary
              : theme.colors.border.secondary,
        }}
        onPress={() => onLocationChange(activeLocation)}
        activeOpacity={0.8}
      >
        <Ionicons
          name="location"
          size={14}
          color={
            activeLocation !== "all"
              ? theme.colors.text.inverse
              : theme.colors.brand.primary
          }
        />
        <Text
          style={{
            [isRTL ? "marginRight" : "marginLeft"]: theme.spacing.xs,
            fontSize: theme.typography.fontSizes.sm,
            fontWeight: theme.typography.fontWeights.medium,
            color:
              activeLocation !== "all"
                ? theme.colors.text.inverse
                : theme.colors.brand.primary,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {getActiveLocationLabel(activeLocation)}
        </Text>
        <Ionicons
          name="chevron-down"
          size={12}
          color={
            activeLocation !== "all"
              ? theme.colors.text.inverse
              : theme.colors.brand.primary
          }
        />
      </TouchableOpacity>
    );
  }
);

LocationSelector.displayName = "LocationSelector";
