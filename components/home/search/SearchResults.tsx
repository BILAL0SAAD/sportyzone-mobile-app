// components/search/SearchResults/SearchResults.tsx
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SearchResult } from "../../../app/home/search";
import { useTheme } from "../../../hooks/useTheme";
import { useAppSelector } from "../../../store";

interface SearchResultsProps {
  results: SearchResult[];
  isLoading: boolean;
  searchQuery: string;
  onResultPress: (result: SearchResult) => void;
}

export default function SearchResults({
  results,
  isLoading,
  searchQuery,
  onResultPress,
}: SearchResultsProps) {
  const theme = useTheme();
  const { user } = useAppSelector((state) => state.auth);
  // You can get language from your app settings or use a default
  const language = "en" as "en" | "ar"; // Change to 'ar' for Arabic or get from your settings
  const isRTL = language === "ar";

  const translations = {
    noResults: isRTL ? "لا توجد نتائج" : "No results found",
    tryDifferent: isRTL ? "جرب كلمات مختلفة" : "Try different keywords",
    loading: isRTL ? "جاري البحث..." : "Searching...",
    followers: isRTL ? "متابع" : "followers",
    members: isRTL ? "عضو" : "members",
    posts: isRTL ? "منشور" : "posts",
    rating: isRTL ? "التقييم" : "rating",
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center py-8">
        <ActivityIndicator size="large" color={theme.colors.brand.primary} />
        <Text
          className="mt-4 text-base"
          style={{ color: theme.colors.text.secondary }}
        >
          {translations.loading}
        </Text>
      </View>
    );
  }

  if (results.length === 0 && searchQuery.length >= 3) {
    return (
      <View className="flex-1 items-center justify-center py-8 px-6">
        <View className="text-6xl mb-4">😔</View>
        <Text
          className="text-xl font-semibold text-center"
          style={{ color: theme.colors.text.primary }}
        >
          {translations.noResults}
        </Text>
        <Text
          className="mt-2 text-base text-center"
          style={{ color: theme.colors.text.secondary }}
        >
          {isRTL
            ? `لم نجد أي نتائج لـ "${searchQuery}"`
            : `No results found for "${searchQuery}"`}
        </Text>
        <Text
          className="mt-1 text-sm text-center"
          style={{ color: theme.colors.text.secondary }}
        >
          {translations.tryDifferent}
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ padding: 16 }}
    >
      {results.map((result, index) => (
        <TouchableOpacity
          key={result.id}
          onPress={() => onResultPress(result)}
          className="mb-4 rounded-2xl overflow-hidden active:opacity-90"
          style={{
            backgroundColor: theme.colors.background.secondary,
            shadowColor: theme.colors.text.primary,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          {/* Card Header */}
          <View className="p-4">
            <View className="flex-row items-center">
              {/* Profile Image */}
              <View className="relative">
                <Image
                  source={{ uri: result.image }}
                  className="w-16 h-16 rounded-full"
                  style={{ backgroundColor: theme.colors.background.primary }}
                />

                {/* Type Badge */}
                <View
                  className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full items-center justify-center border-2"
                  style={{
                    backgroundColor:
                      result.type === "player"
                        ? theme.colors.success
                        : theme.colors.brand.primary,
                    borderColor: theme.colors.background.secondary,
                  }}
                >
                  <Ionicons
                    name={result.type === "player" ? "person" : "business"}
                    size={14}
                    color={theme.colors.background.primary}
                  />
                </View>
              </View>

              {/* Name and Info */}
              <View
                className="flex-1"
                style={{
                  marginLeft: isRTL ? 0 : 16,
                  marginRight: isRTL ? 16 : 0,
                }}
              >
                <View className="flex-row items-center">
                  <Text
                    className="text-lg font-bold flex-1"
                    style={{
                      color: theme.colors.text.primary,
                      textAlign: isRTL ? "right" : "left",
                    }}
                    numberOfLines={1}
                  >
                    {result.name}
                  </Text>

                  {result.verified && (
                    <Ionicons
                      name="checkmark-circle"
                      size={20}
                      color={theme.colors.brand.primary}
                      style={{
                        marginLeft: isRTL ? 0 : 8,
                        marginRight: isRTL ? 8 : 0,
                      }}
                    />
                  )}
                </View>

                {result.subtitle && (
                  <Text
                    className="text-sm mt-1"
                    style={{
                      color: theme.colors.text.secondary,
                      textAlign: isRTL ? "right" : "left",
                    }}
                    numberOfLines={1}
                  >
                    {result.subtitle}
                  </Text>
                )}

                {result.location && (
                  <View
                    className="flex-row items-center mt-2"
                    style={{
                      flexDirection: isRTL ? "row-reverse" : "row",
                    }}
                  >
                    <Ionicons
                      name="location"
                      size={14}
                      color={theme.colors.text.secondary}
                      style={{
                        marginRight: isRTL ? 0 : 4,
                        marginLeft: isRTL ? 4 : 0,
                      }}
                    />
                    <Text
                      className="text-xs"
                      style={{
                        color: theme.colors.text.secondary,
                        textAlign: isRTL ? "right" : "left",
                      }}
                    >
                      {result.location}
                    </Text>
                  </View>
                )}
              </View>
            </View>

            {/* Stats */}
            {result.stats && (
              <View className="flex-row justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                {result.type === "player" ? (
                  <>
                    {result.stats.followers !== undefined && (
                      <View className="items-center flex-1">
                        <Text
                          className="text-lg font-bold"
                          style={{ color: theme.colors.text.primary }}
                        >
                          {formatNumber(result.stats.followers)}
                        </Text>
                        <Text
                          className="text-xs"
                          style={{ color: theme.colors.text.secondary }}
                        >
                          {translations.followers}
                        </Text>
                      </View>
                    )}

                    {result.stats.posts !== undefined && (
                      <View className="items-center flex-1">
                        <Text
                          className="text-lg font-bold"
                          style={{ color: theme.colors.text.primary }}
                        >
                          {result.stats.posts}
                        </Text>
                        <Text
                          className="text-xs"
                          style={{ color: theme.colors.text.secondary }}
                        >
                          {translations.posts}
                        </Text>
                      </View>
                    )}

                    {result.stats.rating !== undefined && (
                      <View className="items-center flex-1">
                        <View className="flex-row items-center justify-center">
                          <Text
                            className="text-lg font-bold"
                            style={{
                              color: theme.colors.text.primary,
                              marginRight: isRTL ? 0 : 4,
                              marginLeft: isRTL ? 4 : 0,
                            }}
                          >
                            {result.stats.rating}
                          </Text>
                          <Ionicons name="star" size={16} color="#FFD700" />
                        </View>
                        <Text
                          className="text-xs"
                          style={{ color: theme.colors.text.secondary }}
                        >
                          {translations.rating}
                        </Text>
                      </View>
                    )}
                  </>
                ) : (
                  <>
                    {result.stats.members !== undefined && (
                      <View className="items-center flex-1">
                        <Text
                          className="text-lg font-bold"
                          style={{ color: theme.colors.text.primary }}
                        >
                          {formatNumber(result.stats.members)}
                        </Text>
                        <Text
                          className="text-xs"
                          style={{ color: theme.colors.text.secondary }}
                        >
                          {translations.members}
                        </Text>
                      </View>
                    )}

                    {result.stats.posts !== undefined && (
                      <View className="items-center flex-1">
                        <Text
                          className="text-lg font-bold"
                          style={{ color: theme.colors.text.primary }}
                        >
                          {formatNumber(result.stats.posts)}
                        </Text>
                        <Text
                          className="text-xs"
                          style={{ color: theme.colors.text.secondary }}
                        >
                          {translations.posts}
                        </Text>
                      </View>
                    )}

                    {result.stats.rating !== undefined && (
                      <View className="items-center flex-1">
                        <View className="flex-row items-center justify-center">
                          <Text
                            className="text-lg font-bold"
                            style={{
                              color: theme.colors.text.primary,
                              marginRight: isRTL ? 0 : 4,
                              marginLeft: isRTL ? 4 : 0,
                            }}
                          >
                            {result.stats.rating}
                          </Text>
                          <Ionicons name="star" size={16} color="#FFD700" />
                        </View>
                        <Text
                          className="text-xs"
                          style={{ color: theme.colors.text.secondary }}
                        >
                          {translations.rating}
                        </Text>
                      </View>
                    )}
                  </>
                )}
              </View>
            )}
          </View>

          {/* Action Button */}
          <View
            className="px-4 py-3 border-t border-gray-200 dark:border-gray-700"
            style={{ backgroundColor: theme.colors.background.primary }}
          >
            <View className="flex-row items-center justify-center">
              <Text
                className="text-base font-semibold"
                style={{
                  color: theme.colors.brand.primary,
                  marginRight: isRTL ? 0 : 8,
                  marginLeft: isRTL ? 8 : 0,
                }}
              >
                {result.type === "player"
                  ? isRTL
                    ? "عرض الملف الشخصي"
                    : "View Profile"
                  : isRTL
                  ? "عرض النادي"
                  : "View Club"}
              </Text>
              <Ionicons
                name={isRTL ? "chevron-back" : "chevron-forward"}
                size={16}
                color={theme.colors.brand.primary}
              />
            </View>
          </View>
        </TouchableOpacity>
      ))}

      {/* Bottom padding for navigation */}
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}
