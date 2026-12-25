// components/home/PostsFilter/FilterSection.tsx
import React from "react";
import { ScrollView, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useTheme } from "../../../hooks/useTheme";
import { FilterChip } from "./FilterChip";
import { FilterItem } from "./types";

interface FilterSectionProps {
  items: FilterItem[];
  activeId: string;
  onItemPress: (id: string) => void;
  showCount?: boolean;
}

export const FilterSection = React.memo<FilterSectionProps>(
  ({ items, activeId, onItemPress, showCount = false }) => {
    const theme = useTheme();
    const { isRTL } = useLanguage();

    return (
      <View style={{ paddingHorizontal: theme.spacing.md }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            flexDirection: isRTL ? "row" : "row",
          }}
        >
          {items.map((item) => (
            <FilterChip
              key={item.id}
              item={item}
              isActive={activeId === item.id}
              onPress={() => onItemPress(item.id)}
              showCount={showCount}
            />
          ))}
        </ScrollView>
      </View>
    );
  }
);

FilterSection.displayName = "FilterSection";
