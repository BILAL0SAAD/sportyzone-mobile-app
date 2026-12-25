// components/home/PostsFilter/PostsFilter.tsx - MAIN COMPONENT (SIMPLIFIED)
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useFilterData } from "../../../hooks/home/postsFilter/index";
import { useTheme } from "../../../hooks/useTheme";
import { ActiveFiltersIndicator } from "./ActiveFiltersIndicator";
import { FilterSection } from "./FilterSection";
import { LocationModal } from "./LocationModal";
import { LocationSelector } from "./LocationSelector";
import { PostsFilterProps } from "./types";

const PostsFilter: React.FC<PostsFilterProps> = ({
  activeFilter,
  activeSport,
  activeLocation,
  onFilterChange,
  onSportChange,
  onLocationChange,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { isRTL } = useLanguage();
  const { filters, sports } = useFilterData();
  const [showLocationModal, setShowLocationModal] = useState(false);

  const handleClearFilters = () => {
    onFilterChange("all");
    onSportChange("all");
    onLocationChange("all");
  };

  const handleLocationSelectorPress = () => {
    setShowLocationModal(true);
  };

  return (
    <View style={{ marginBottom: 2 }}>
      {/* Header */}
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: theme.spacing.md,
          marginBottom: theme.spacing.sm,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.bold,
              color: theme.colors.text.primary,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {t("home.filters.title")}
          </Text>
        </View>

        <LocationSelector
          activeLocation={activeLocation}
          onLocationChange={handleLocationSelectorPress}
        />
      </View>

      {/* Post Type Filters */}
      <View style={{ marginBottom: theme.spacing.sm }}>
        <FilterSection
          items={filters}
          activeId={activeFilter}
          onItemPress={onFilterChange}
          showCount={true}
        />
      </View>

      {/* Sports Filters */}
      <FilterSection
        items={sports}
        activeId={activeSport}
        onItemPress={onSportChange}
      />

      {/* Active Filters Indicator */}
      <ActiveFiltersIndicator
        activeFilter={activeFilter}
        activeSport={activeSport}
        activeLocation={activeLocation}
        onClearFilters={handleClearFilters}
      />

      {/* Location Modal */}
      <LocationModal
        visible={showLocationModal}
        activeLocation={activeLocation}
        onLocationChange={onLocationChange}
        onClose={() => setShowLocationModal(false)}
      />
    </View>
  );
};

export default PostsFilter;
