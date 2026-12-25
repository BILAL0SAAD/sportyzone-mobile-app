// components/home/PostsFilter/ActiveFiltersIndicator.tsx
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useActiveFilters } from "../../../hooks/home/postsFilter/index";
import { useTheme } from "../../../hooks/useTheme";
import { ActiveFiltersIndicatorProps } from "./types";

export const ActiveFiltersIndicator = React.memo<ActiveFiltersIndicatorProps>(
  ({ activeFilter, activeSport, activeLocation, onClearFilters }) => {
    const { t } = useTranslation();
    const theme = useTheme();
    const { isRTL } = useLanguage();
    const { hasActiveFilters, activeFiltersText } = useActiveFilters(
      activeFilter,
      activeSport,
      activeLocation
    );

    if (!hasActiveFilters) return null;

    return (
      <View
        style={{
          paddingHorizontal: theme.spacing.md,
          marginTop: theme.spacing.sm,
        }}
      >
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
          }}
        >
          <View
            style={{
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
              paddingHorizontal: theme.spacing.sm,
              paddingVertical: theme.spacing.xs,
              borderRadius: theme.borderRadius.full,
              flex: 1,
              backgroundColor: theme.colors.brand.primaryLight,
            }}
          >
            <Ionicons
              name="funnel"
              size={12}
              color={theme.colors.brand.primary}
            />
            <Text
              style={{
                [isRTL ? "marginRight" : "marginLeft"]: theme.spacing.xs,
                fontSize: theme.typography.fontSizes.xs,
                fontWeight: theme.typography.fontWeights.medium,
                color: theme.colors.brand.primary,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {activeFiltersText}
            </Text>
          </View>
          <TouchableOpacity
            style={{
              [isRTL ? "marginRight" : "marginLeft"]: theme.spacing.sm,
              padding: theme.spacing.xs,
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
            }}
            onPress={onClearFilters}
          >
            <Ionicons
              name="close-circle"
              size={16}
              color={theme.colors.brand.primary}
            />
            <Text
              style={{
                fontSize: theme.typography.fontSizes.xs,
                color: theme.colors.brand.primary,
                [isRTL ? "marginRight" : "marginLeft"]: theme.spacing.xs,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {t("home.filters.clearFilters")}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
);

ActiveFiltersIndicator.displayName = "ActiveFiltersIndicator";
