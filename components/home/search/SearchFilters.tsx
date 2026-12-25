// components/search/SearchFilters/SearchFilters.tsx
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SearchFilters as SearchFiltersType } from "../../../app/home/search";
import { useLanguage } from "../../../contexts/LanguageContext"; // Import useLanguage
import { useTheme } from "../../../hooks/useTheme";

interface SearchFiltersProps {
  visible: boolean;
  filters: SearchFiltersType;
  onFiltersChange: (filters: SearchFiltersType) => void;
  onClose: () => void;
}

interface FilterOption {
  value: string;
  label: string;
  icon?: string;
}

export default function SearchFilters({
  visible,
  filters,
  onFiltersChange,
  onClose,
}: SearchFiltersProps) {
  const theme = useTheme();
  const { language, isRTL } = useLanguage(); // Use useLanguage instead of useAppSelector

  const [tempFilters, setTempFilters] = useState<SearchFiltersType>(filters);

  const translations = {
    filters: isRTL ? "الفلاتر" : "Filters",
    category: isRTL ? "الفئة" : "Category",
    sport: isRTL ? "الرياضة" : "Sport",
    location: isRTL ? "الموقع" : "Location",
    dateRange: isRTL ? "النطاق الزمني" : "Date Range",
    sortBy: isRTL ? "ترتيب حسب" : "Sort By",
    apply: isRTL ? "تطبيق" : "Apply",
    reset: isRTL ? "إعادة تعيين" : "Reset",
    close: isRTL ? "إغلاق" : "Close",
    all: isRTL ? "الكل" : "All",
    posts: isRTL ? "المنشورات" : "Posts",
    users: isRTL ? "المستخدمون" : "Users",
    events: isRTL ? "الفعاليات" : "Events",
    locations: isRTL ? "الأماكن" : "Locations",
    football: isRTL ? "كرة القدم" : "Football",
    basketball: isRTL ? "كرة السلة" : "Basketball",
    tennis: isRTL ? "التنس" : "Tennis",
    swimming: isRTL ? "السباحة" : "Swimming",
    running: isRTL ? "الجري" : "Running",
    fitness: isRTL ? "اللياقة البدنية" : "Fitness",
    today: isRTL ? "اليوم" : "Today",
    thisWeek: isRTL ? "هذا الأسبوع" : "This Week",
    thisMonth: isRTL ? "هذا الشهر" : "This Month",
    thisYear: isRTL ? "هذا العام" : "This Year",
    relevance: isRTL ? "الصلة" : "Relevance",
    newest: isRTL ? "الأحدث" : "Newest",
    oldest: isRTL ? "الأقدم" : "Oldest",
    popular: isRTL ? "الأكثر شعبية" : "Most Popular",
    nearby: isRTL ? "الأقرب" : "Nearby",
  };

  const categoryOptions: FilterOption[] = [
    { value: "all", label: translations.all, icon: "apps" },
    { value: "posts", label: translations.posts, icon: "document-text" },
    { value: "users", label: translations.users, icon: "people" },
    { value: "events", label: translations.events, icon: "calendar" },
    { value: "locations", label: translations.locations, icon: "location" },
  ];

  const sportOptions: FilterOption[] = [
    { value: "all", label: translations.all, icon: "trophy" },
    { value: "football", label: translations.football, icon: "football" },
    { value: "basketball", label: translations.basketball, icon: "basketball" },
    { value: "tennis", label: translations.tennis, icon: "tennisball" },
    { value: "swimming", label: translations.swimming, icon: "water" },
    { value: "running", label: translations.running, icon: "walk" },
    { value: "fitness", label: translations.fitness, icon: "fitness" },
  ];

  const dateRangeOptions: FilterOption[] = [
    { value: "all", label: translations.all, icon: "time" },
    { value: "today", label: translations.today, icon: "today" },
    { value: "week", label: translations.thisWeek, icon: "calendar" },
    { value: "month", label: translations.thisMonth, icon: "calendar" },
    { value: "year", label: translations.thisYear, icon: "calendar" },
  ];

  const sortByOptions: FilterOption[] = [
    { value: "relevance", label: translations.relevance, icon: "star" },
    { value: "newest", label: translations.newest, icon: "time" },
    { value: "oldest", label: translations.oldest, icon: "hourglass" },
    { value: "popular", label: translations.popular, icon: "trending-up" },
    { value: "nearby", label: translations.nearby, icon: "location" },
  ];

  const handleFilterChange = (
    filterType: keyof SearchFiltersType,
    value: string
  ) => {
    setTempFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  };

  const handleApply = () => {
    onFiltersChange(tempFilters);
    onClose();
  };

  const handleReset = () => {
    const resetFilters: SearchFiltersType = {
      category: "all",
      sport: "all",
      location: "",
      dateRange: "all",
      sortBy: "relevance",
    };
    setTempFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  const renderFilterSection = (
    title: string,
    options: FilterOption[],
    currentValue: string,
    filterType: keyof SearchFiltersType
  ) => (
    <View className="mb-6">
      <Text
        className="text-lg font-semibold mb-3"
        style={{
          color: theme.colors.text.primary,
          textAlign: isRTL ? "right" : "left",
        }}
      >
        {title}
      </Text>
      <View className="flex-row flex-wrap">
        {options.map((option) => {
          const isSelected = currentValue === option.value;
          return (
            <TouchableOpacity
              key={option.value}
              onPress={() => handleFilterChange(filterType, option.value)}
              className={`flex-row items-center px-4 py-2 rounded-full mr-2 mb-2 ${
                isSelected ? "bg-blue-500" : "bg-gray-100 dark:bg-gray-800"
              }`}
              style={{
                backgroundColor: isSelected
                  ? theme.colors.brand.primary
                  : theme.colors.background.secondary,
                marginLeft: isRTL ? 8 : 0,
                marginRight: isRTL ? 0 : 8,
              }}
            >
              {option.icon && (
                <Ionicons
                  name={option.icon as any}
                  size={16}
                  color={
                    isSelected
                      ? theme.colors.background.primary
                      : theme.colors.text.secondary
                  }
                  style={{
                    marginRight: isRTL ? 0 : 6,
                    marginLeft: isRTL ? 6 : 0,
                  }}
                />
              )}
              <Text
                className="text-sm font-medium"
                style={{
                  color: isSelected
                    ? theme.colors.background.primary
                    : theme.colors.text.primary,
                }}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View
        className="flex-1"
        style={{ backgroundColor: theme.colors.background.primary }}
      >
        {/* Header */}
        <View
          className="flex-row items-center justify-between px-4 py-4 border-b border-gray-200 dark:border-gray-700"
          style={{ backgroundColor: theme.colors.background.primary }}
        >
          <TouchableOpacity
            onPress={onClose}
            className="p-2 rounded-full active:bg-gray-100 dark:active:bg-gray-800"
          >
            <Ionicons
              name="close"
              size={24}
              color={theme.colors.text.primary}
            />
          </TouchableOpacity>

          <Text
            className="text-xl font-bold"
            style={{ color: theme.colors.text.primary }}
          >
            {translations.filters}
          </Text>

          <TouchableOpacity
            onPress={handleReset}
            className="p-2 rounded-full active:bg-gray-100 dark:active:bg-gray-800"
          >
            <Text
              className="text-base font-medium"
              style={{ color: theme.colors.brand.primary }}
            >
              {translations.reset}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Filters Content */}
        <ScrollView
          className="flex-1 px-4 py-6"
          showsVerticalScrollIndicator={false}
        >
          {renderFilterSection(
            translations.category,
            categoryOptions,
            tempFilters.category,
            "category"
          )}

          {renderFilterSection(
            translations.sport,
            sportOptions,
            tempFilters.sport,
            "sport"
          )}

          {renderFilterSection(
            translations.dateRange,
            dateRangeOptions,
            tempFilters.dateRange,
            "dateRange"
          )}

          {renderFilterSection(
            translations.sortBy,
            sortByOptions,
            tempFilters.sortBy,
            "sortBy"
          )}

          {/* Location Input */}
          <View className="mb-6">
            <Text
              className="text-lg font-semibold mb-3"
              style={{
                color: theme.colors.text.primary,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {translations.location}
            </Text>
            <View
              className="flex-row items-center bg-gray-100 dark:bg-gray-800 rounded-xl px-4 py-3"
              style={{ backgroundColor: theme.colors.background.secondary }}
            >
              <Ionicons
                name="location-outline"
                size={20}
                color={theme.colors.text.secondary}
                style={{
                  marginRight: isRTL ? 0 : 8,
                  marginLeft: isRTL ? 8 : 0,
                }}
              />
              <Text
                className="flex-1 text-base"
                style={{
                  color: tempFilters.location
                    ? theme.colors.text.primary
                    : theme.colors.text.secondary,
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {tempFilters.location ||
                  (isRTL ? "اختر الموقع" : "Select location")}
              </Text>
              <Ionicons
                name="chevron-down"
                size={20}
                color={theme.colors.text.secondary}
              />
            </View>
          </View>
        </ScrollView>

        {/* Apply Button */}
        <View
          className="px-4 py-4 border-t border-gray-200 dark:border-gray-700"
          style={{ backgroundColor: theme.colors.background.primary }}
        >
          <TouchableOpacity
            onPress={handleApply}
            className="w-full py-4 rounded-xl items-center"
            style={{ backgroundColor: theme.colors.brand.primary }}
          >
            <Text
              className="text-lg font-semibold"
              style={{ color: theme.colors.background.primary }}
            >
              {translations.apply}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
