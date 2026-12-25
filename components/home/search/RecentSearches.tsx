// components/search/RecentSearches/RecentSearches.tsx
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useTheme } from "../../../hooks/useTheme";

interface RecentSearchesProps {
  searches: string[];
  onSearchPress: (search: string) => void;
  onClearAll: () => void;
}

export default function RecentSearches({
  searches,
  onSearchPress,
  onClearAll,
}: RecentSearchesProps) {
  const theme = useTheme();
  const { language, isRTL } = useLanguage();

  const translations = {
    recentSearches: isRTL ? "عمليات البحث الأخيرة" : "Recent Searches",
    clearAll: isRTL ? "مسح الكل" : "Clear All",
    noRecentSearches: isRTL ? "لا توجد عمليات بحث سابقة" : "No recent searches",
    startSearching: isRTL
      ? "ابدأ بالبحث لحفظ عمليات البحث هنا"
      : "Start searching to save your searches here",
  };

  if (searches.length === 0) {
    return (
      <View className="flex-1 items-center justify-center py-12 px-6">
        <Ionicons
          name="time-outline"
          size={48}
          color={theme.colors.text.secondary} // Use text.secondary
        />
        <Text
          className="mt-4 text-lg font-semibold text-center"
          style={{ color: theme.colors.text.primary }} // Use text.primary
        >
          {translations.noRecentSearches}
        </Text>
        <Text
          className="mt-2 text-sm text-center"
          style={{ color: theme.colors.text.secondary }} // Use text.secondary
        >
          {translations.startSearching}
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <Text
          className="text-lg font-semibold"
          style={{
            color: theme.colors.text.primary, // Use text.primary
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {translations.recentSearches}
        </Text>

        <TouchableOpacity
          onPress={onClearAll}
          className="px-3 py-2 rounded-lg active:bg-gray-100 dark:active:bg-gray-800"
        >
          <Text
            className="text-sm font-medium"
            style={{ color: theme.colors.brandPrimary }} // Assume primary is a direct color value
          >
            {translations.clearAll}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Recent Searches List */}
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8 }}
      >
        {searches.map((search, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => onSearchPress(search)}
            className="flex-row items-center py-3 px-2 rounded-lg active:bg-gray-50 dark:active:bg-gray-800"
          >
            <View
              className="w-8 h-8 rounded-full items-center justify-center mr-3"
              style={{
                backgroundColor: theme.colors.backgroundSecondary, // Assume backgroundSecondary is a direct color value
                marginRight: isRTL ? 0 : 12,
                marginLeft: isRTL ? 12 : 0,
              }}
            >
              <Ionicons
                name="time"
                size={16}
                color={theme.colors.text.secondary} // Use text.secondary
              />
            </View>

            <Text
              className="flex-1 text-base"
              style={{
                color: theme.colors.text.primary, // Use text.primary
                textAlign: isRTL ? "right" : "left",
              }}
              numberOfLines={1}
            >
              {search}
            </Text>

            <TouchableOpacity
              onPress={(e) => {
                e.stopPropagation();
                // Remove individual search - implementation would be provided by parent
                console.log("Remove search:", search);
              }}
              className="p-2 rounded-full active:bg-gray-200 dark:active:bg-gray-700"
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons
                name="close"
                size={16}
                color={theme.colors.text.secondary} // Use text.secondary
              />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
