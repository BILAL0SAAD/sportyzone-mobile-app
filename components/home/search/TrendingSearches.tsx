// components/search/TrendingSearches/TrendingSearches.tsx
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../..//contexts/LanguageContext"; // Import useLanguage
import { useTheme } from "../../../hooks/useTheme";

interface TrendingSearchesProps {
  onTrendingPress: (trend: string) => void;
}

interface TrendingItem {
  id: string;
  text: string;
  rank: number;
  category: string;
  isRising: boolean;
}

export default function TrendingSearches({
  onTrendingPress,
}: TrendingSearchesProps) {
  const theme = useTheme();
  const { language, isRTL } = useLanguage(); // Use useLanguage instead of useAppSelector

  const translations = {
    trending: isRTL ? "الأكثر رواجاً" : "Trending",
    sports: isRTL ? "الرياضة" : "Sports",
    events: isRTL ? "الفعاليات" : "Events",
    fitness: isRTL ? "اللياقة" : "Fitness",
    training: isRTL ? "التدريب" : "Training",
    rising: isRTL ? "ترتفع" : "Rising",
  };

  // Mock trending data
  const trendingSearches: TrendingItem[] = isRTL
    ? [
        {
          id: "1",
          text: "كأس العالم 2026",
          rank: 1,
          category: translations.sports,
          isRising: true,
        },
        {
          id: "2",
          text: "تمارين المنزل",
          rank: 2,
          category: translations.fitness,
          isRising: false,
        },
        {
          id: "3",
          text: "دوري أبطال آسيا",
          rank: 3,
          category: translations.sports,
          isRising: true,
        },
        {
          id: "4",
          text: "تدريب كرة القدم",
          rank: 4,
          category: translations.training,
          isRising: false,
        },
        {
          id: "5",
          text: "ماراثون الرياض",
          rank: 5,
          category: translations.events,
          isRising: true,
        },
        {
          id: "6",
          text: "نصائح اللياقة",
          rank: 6,
          category: translations.fitness,
          isRising: false,
        },
        {
          id: "7",
          text: "كرة السلة السعودية",
          rank: 7,
          category: translations.sports,
          isRising: true,
        },
        {
          id: "8",
          text: "تمارين القوة",
          rank: 8,
          category: translations.training,
          isRising: false,
        },
      ]
    : [
        {
          id: "1",
          text: "World Cup 2026",
          rank: 1,
          category: translations.sports,
          isRising: true,
        },
        {
          id: "2",
          text: "Home Workouts",
          rank: 2,
          category: translations.fitness,
          isRising: false,
        },
        {
          id: "3",
          text: "Champions League",
          rank: 3,
          category: translations.sports,
          isRising: true,
        },
        {
          id: "4",
          text: "Football Training",
          rank: 4,
          category: translations.training,
          isRising: false,
        },
        {
          id: "5",
          text: "Riyadh Marathon",
          rank: 5,
          category: translations.events,
          isRising: true,
        },
        {
          id: "6",
          text: "Fitness Tips",
          rank: 6,
          category: translations.fitness,
          isRising: false,
        },
        {
          id: "7",
          text: "Saudi Basketball",
          rank: 7,
          category: translations.sports,
          isRising: true,
        },
        {
          id: "8",
          text: "Strength Training",
          rank: 8,
          category: translations.training,
          isRising: false,
        },
      ];

  return (
    <View style={{ marginVertical: 16 }}>
      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          color: theme.colors.text.primary, // Use text.primary
          marginBottom: 12,
          textAlign: isRTL ? "right" : "left",
        }}
      >
        {translations.trending}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
        }}
      >
        {trendingSearches.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => onTrendingPress(item.text)}
            style={{
              backgroundColor: theme.colors.card, // Assume card is direct color
              borderRadius: 12,
              padding: 12,
              marginRight: isRTL ? 0 : 12,
              marginLeft: isRTL ? 12 : 0,
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
              minWidth: 140,
            }}
          >
            <View
              style={{
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  color: theme.colors.text.primary, // Use text.primary
                  marginRight: isRTL ? 0 : 8,
                  marginLeft: isRTL ? 8 : 0,
                }}
              >
                {item.rank}.
              </Text>
              <View>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: theme.colors.text.primary, // Use text.primary
                  }}
                >
                  {item.text}
                </Text>
                <View
                  style={{
                    flexDirection: isRTL ? "row-reverse" : "row",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 12,
                      color: theme.colors.text.secondary, // Use text.secondary
                      marginRight: isRTL ? 0 : 4,
                      marginLeft: isRTL ? 4 : 0,
                    }}
                  >
                    {item.category}
                  </Text>
                  {item.isRising && (
                    <Ionicons
                      name="trending-up-outline" // Use outline variant
                      size={16}
                      color={theme.colors.primary} // Assume primary is direct color
                      style={{
                        marginLeft: isRTL ? 0 : 4,
                        marginRight: isRTL ? 4 : 0,
                      }}
                    />
                  )}
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
