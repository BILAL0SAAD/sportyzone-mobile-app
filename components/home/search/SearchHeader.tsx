// components/search/SearchHeader/SearchHeader.tsx
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import { TextInput, TouchableOpacity, View } from "react-native";

import { useTheme } from "../../../hooks/useTheme";
import { useAppSelector } from "../../../store";

interface SearchHeaderProps {
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  onSearchSubmit: () => void;
  onBackPress: () => void;
}

export default function SearchHeader({
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onBackPress,
}: SearchHeaderProps) {
  const theme = useTheme();
  const { user } = useAppSelector((state) => state.auth);
  // You can get language from your app settings or use a default
  const language = "en" as "en" | "ar"; // Change to 'ar' for Arabic or get from your settings
  const isRTL = language === "ar";

  const inputRef = useRef<TextInput>(null);

  // Auto-focus on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const translations = {
    searchPlaceholder: isRTL
      ? "ابحث عن اللاعبين والأندية..."
      : "Search for players and clubs...",
    back: isRTL ? "رجوع" : "Back",
  };

  return (
    <View
      className="px-4 py-3 border-b border-gray-200 dark:border-gray-700"
      style={{ backgroundColor: theme.colors.background.primary }}
    >
      <View className="flex-row items-center">
        {/* Back Button */}
        <TouchableOpacity
          onPress={onBackPress}
          className="p-2 rounded-full active:bg-gray-100 dark:active:bg-gray-800"
          accessibilityLabel={translations.back}
          style={{
            marginRight: isRTL ? 0 : 12,
            marginLeft: isRTL ? 12 : 0,
          }}
        >
          <Ionicons
            name={isRTL ? "chevron-forward" : "chevron-back"}
            size={24}
            color={theme.colors.text.primary}
          />
        </TouchableOpacity>

        {/* Search Input Container */}
        <View
          className="flex-1 flex-row items-center rounded-xl px-4 py-3"
          style={{ backgroundColor: theme.colors.background.secondary }}
        >
          <Ionicons
            name="search"
            size={20}
            color={theme.colors.text.secondary}
            style={{
              marginRight: isRTL ? 0 : 8,
              marginLeft: isRTL ? 8 : 0,
            }}
          />

          <TextInput
            ref={inputRef}
            value={searchQuery}
            onChangeText={onSearchQueryChange}
            onSubmitEditing={onSearchSubmit}
            placeholder={translations.searchPlaceholder}
            placeholderTextColor={theme.colors.text.secondary}
            className="flex-1 text-base"
            style={{
              color: theme.colors.text.primary,
              textAlign: isRTL ? "right" : "left",
              writingDirection: isRTL ? "rtl" : "ltr",
            }}
            returnKeyType="search"
            autoCorrect={false}
            autoCapitalize="none"
            selectionColor={theme.colors.brand.primary}
          />

          {/* Clear Button */}
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => onSearchQueryChange("")}
              className="p-1 rounded-full active:bg-gray-200 dark:active:bg-gray-700"
              style={{
                marginLeft: isRTL ? 0 : 8,
                marginRight: isRTL ? 8 : 0,
              }}
            >
              <Ionicons
                name="close-circle"
                size={18}
                color={theme.colors.text.secondary}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}
