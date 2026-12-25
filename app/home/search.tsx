import { useRouter } from "expo-router";
import React, { useCallback, useMemo, useState } from "react";
import { Keyboard, StatusBar, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import SearchHeader from "../../components/home/search/SearchHeader";
import SearchResults from "../../components/home/search/SearchResults";
import SearchSuggestions from "../../components/home/search/SearchSuggestions";
import { useTheme } from "../../hooks/useTheme";
import { useAppSelector } from "../../store";

export interface SearchResult {
  id: string;
  type: "player" | "club";
  name: string;
  subtitle?: string;
  image?: string;
  verified?: boolean;
  location?: string;
  stats?: {
    followers?: number;
    posts?: number;
    rating?: number;
    members?: number;
  };
}

export default function SearchScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { user } = useAppSelector((state) => state.auth);
  // You can get language from your app settings or use a default
  const language = "en" as "en" | "ar"; // Change to 'ar' for Arabic or get from your settings
  const isRTL = language === "ar";

  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const performSearch = useCallback(
    async (query: string) => {
      if (!query.trim()) return;

      setIsLoading(true);
      setShowSuggestions(false);

      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Mock search results
        const mockResults: SearchResult[] = [
          {
            id: "1",
            type: "player",
            name: isRTL ? "محمد صلاح" : "Mohamed Salah",
            subtitle: isRTL
              ? "لاعب كرة قدم محترف"
              : "Professional Football Player",
            image:
              "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=200&h=200&fit=crop&crop=face",
            verified: true,
            location: isRTL ? "ليفربول، إنجلترا" : "Liverpool, England",
            stats: {
              followers: 12500,
              posts: 245,
              rating: 4.8,
            },
          },
          {
            id: "2",
            type: "club",
            name: isRTL ? "نادي الهلال" : "Al Hilal Club",
            subtitle: isRTL ? "نادي كرة قدم سعودي" : "Saudi Football Club",
            image:
              "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=200&h=200&fit=crop",
            verified: true,
            location: isRTL ? "الرياض، السعودية" : "Riyadh, Saudi Arabia",
            stats: {
              members: 85000,
              posts: 1200,
              rating: 4.9,
            },
          },
          {
            id: "3",
            type: "player",
            name: isRTL ? "كريستيانو رونالدو" : "Cristiano Ronaldo",
            subtitle: isRTL
              ? "لاعب كرة قدم محترف"
              : "Professional Football Player",
            image:
              "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=200&h=200&fit=crop&crop=face",
            verified: true,
            location: isRTL ? "الرياض، السعودية" : "Riyadh, Saudi Arabia",
            stats: {
              followers: 45000,
              posts: 180,
              rating: 4.9,
            },
          },
          {
            id: "4",
            type: "club",
            name: isRTL ? "نادي النصر" : "Al Nassr Club",
            subtitle: isRTL ? "نادي كرة قدم سعودي" : "Saudi Football Club",
            image:
              "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=200&h=200&fit=crop",
            verified: true,
            location: isRTL ? "الرياض، السعودية" : "Riyadh, Saudi Arabia",
            stats: {
              members: 72000,
              posts: 980,
              rating: 4.7,
            },
          },
          {
            id: "5",
            type: "player",
            name: isRTL ? "سالم الدوسري" : "Salem Al-Dawsari",
            subtitle: isRTL
              ? "لاعب منتخب السعودية"
              : "Saudi National Team Player",
            image:
              "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=200&h=200&fit=crop&crop=face",
            verified: true,
            location: isRTL ? "الرياض، السعودية" : "Riyadh, Saudi Arabia",
            stats: {
              followers: 8900,
              posts: 156,
              rating: 4.6,
            },
          },
        ];

        // Filter results based on query
        const filteredResults = mockResults.filter(
          (result) =>
            result.name.toLowerCase().includes(query.toLowerCase()) ||
            result.subtitle?.toLowerCase().includes(query.toLowerCase())
        );

        setSearchResults(filteredResults);
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [isRTL]
  );

  const handleSearchQueryChange = useCallback(
    (query: string) => {
      setSearchQuery(query);
      setShowSuggestions(query.length > 0 && query.length < 3);

      if (query.length === 0) {
        setSearchResults([]);
      } else if (query.length >= 3) {
        performSearch(query);
      }
    },
    [performSearch]
  );

  const handleSearchSubmit = useCallback(() => {
    if (searchQuery.trim() && searchQuery.length >= 1) {
      performSearch(searchQuery);
      Keyboard.dismiss();
    }
  }, [searchQuery, performSearch]);

  const handleSuggestionPress = useCallback(
    (suggestion: string) => {
      setSearchQuery(suggestion);
      performSearch(suggestion);
    },
    [performSearch]
  );

  const renderSearchContent = useMemo(() => {
    if (showSuggestions && searchQuery.length > 0 && searchQuery.length < 3) {
      return (
        <SearchSuggestions
          query={searchQuery}
          onSuggestionPress={handleSuggestionPress}
        />
      );
    }

    if (searchQuery.length >= 3 || searchResults.length > 0) {
      return (
        <SearchResults
          results={searchResults}
          isLoading={isLoading}
          searchQuery={searchQuery}
          onResultPress={(result) => {
            console.log("Result pressed:", result.id);
            if (result.type === "player") {
              router.push(`/profile/${result.id}`);
            } else {
              router.push(`/club/${result.id}`);
            }
          }}
        />
      );
    }

    return (
      <View className="flex-1 items-center justify-center px-6">
        <View
          className="w-20 h-20 rounded-full items-center justify-center mb-4"
          style={{ backgroundColor: theme.colors.background.secondary }}
        >
          <View className="text-3xl">🔍</View>
        </View>
        <View
          className="text-xl font-semibold text-center"
          style={{ color: theme.colors.text.primary }}
        >
          {isRTL ? "ابحث عن اللاعبين والأندية" : "Search for Players and Clubs"}
        </View>
        <View
          className="text-sm text-center mt-2"
          style={{ color: theme.colors.text.secondary }}
        >
          {isRTL
            ? "اكتشف لاعبيك المفضلين والأندية الرياضية"
            : "Discover your favorite players and sports clubs"}
        </View>
      </View>
    );
  }, [
    showSuggestions,
    searchQuery,
    searchResults,
    isLoading,
    handleSuggestionPress,
    router,
    theme,
    isRTL,
  ]);

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: theme.colors.background.primary }}
      edges={["top"]}
    >
      <StatusBar
        barStyle={theme.isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.background.primary}
        translucent={false}
      />

      <SearchHeader
        searchQuery={searchQuery}
        onSearchQueryChange={handleSearchQueryChange}
        onSearchSubmit={handleSearchSubmit}
        onBackPress={() => router.back()}
      />

      <View className="flex-1">{renderSearchContent}</View>
    </SafeAreaView>
  );
}
