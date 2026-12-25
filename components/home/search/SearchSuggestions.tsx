// components/search/SearchSuggestions/SearchSuggestions.tsx
import { Ionicons } from "@expo/vector-icons";
import React, { useMemo } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

import { useTheme } from "../../../hooks/useTheme";
import { useAppSelector } from "../../../store";

interface SearchSuggestionsProps {
  query: string;
  onSuggestionPress: (suggestion: string) => void;
}

interface Suggestion {
  id: string;
  text: string;
  type: "player" | "club";
  icon: string;
}

export default function SearchSuggestions({
  query,
  onSuggestionPress,
}: SearchSuggestionsProps) {
  const theme = useTheme();
  const { user } = useAppSelector((state) => state.auth);
  // You can get language from your app settings or use a default
  const language = "en" as "en" | "ar"; // Change to 'ar' for Arabic or get from your settings
  const isRTL = language === "ar";

  const suggestions = useMemo(() => {
    if (!query || query.length < 1) return [];

    const mockSuggestions: Suggestion[] = [];

    // Generate player suggestions
    const playerSuggestions = isRTL
      ? [
          "محمد صلاح",
          "كريستيانو رونالدو",
          "سالم الدوسري",
          "ياسر القحطاني",
          "فهد المولد",
        ]
      : [
          "Mohamed Salah",
          "Cristiano Ronaldo",
          "Salem Al-Dawsari",
          "Yasser Al-Qahtani",
          "Fahad Al-Muwallad",
        ];

    playerSuggestions
      .filter((name) => name.toLowerCase().includes(query.toLowerCase()))
      .forEach((player, index) => {
        mockSuggestions.push({
          id: `player-${index}`,
          text: player,
          type: "player",
          icon: "person",
        });
      });

    // Generate club suggestions
    const clubSuggestions = isRTL
      ? [
          "نادي الهلال",
          "نادي النصر",
          "نادي الاتحاد",
          "نادي الأهلي",
          "نادي الشباب",
        ]
      : [
          "Al Hilal Club",
          "Al Nassr Club",
          "Al Ittihad Club",
          "Al Ahli Club",
          "Al Shabab Club",
        ];

    clubSuggestions
      .filter((name) => name.toLowerCase().includes(query.toLowerCase()))
      .forEach((club, index) => {
        mockSuggestions.push({
          id: `club-${index}`,
          text: club,
          type: "club",
          icon: "business",
        });
      });

    return mockSuggestions.slice(0, 8);
  }, [query, isRTL]);

  if (suggestions.length === 0) {
    return null;
  }

  return (
    <ScrollView
      className="flex-1"
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View className="px-4 py-2">
        {suggestions.map((suggestion) => (
          <TouchableOpacity
            key={suggestion.id}
            onPress={() => onSuggestionPress(suggestion.text)}
            className="flex-row items-center py-3 px-2 rounded-lg active:bg-gray-50 dark:active:bg-gray-800"
          >
            <View
              className="w-10 h-10 rounded-full items-center justify-center"
              style={{
                backgroundColor: theme.colors.background.secondary,
                marginRight: isRTL ? 0 : 12,
                marginLeft: isRTL ? 12 : 0,
              }}
            >
              <Ionicons
                name={suggestion.icon as any}
                size={20}
                color={
                  suggestion.type === "player"
                    ? theme.colors.success
                    : theme.colors.brand.primary
                }
              />
            </View>

            <View className="flex-1">
              <Text
                className="text-base font-medium"
                style={{
                  color: theme.colors.text.primary,
                  textAlign: isRTL ? "right" : "left",
                }}
                numberOfLines={1}
              >
                {suggestion.text}
              </Text>

              <Text
                className="text-sm mt-1"
                style={{
                  color: theme.colors.text.secondary,
                  textAlign: isRTL ? "right" : "left",
                }}
                numberOfLines={1}
              >
                {suggestion.type === "player"
                  ? isRTL
                    ? "لاعب"
                    : "Player"
                  : isRTL
                  ? "نادي"
                  : "Club"}
              </Text>
            </View>

            <Ionicons
              name="arrow-up-outline"
              size={16}
              color={theme.colors.text.secondary}
              style={{
                transform: [{ rotate: isRTL ? "135deg" : "45deg" }],
                marginLeft: isRTL ? 0 : 8,
                marginRight: isRTL ? 8 : 0,
              }}
            />
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}
