import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../contexts/LanguageContext";
import { useTheme } from "../../hooks/useTheme";

interface Venue {
  id: string;
  name: string;
  location: string;
  image: string;
  rating: number;
  totalBookings: number;
  sports: string[];
  priceRange: {
    min: number;
    max: number;
    currency: string;
  };
  distance: number;
  isOpen: boolean;
}

interface FavoriteVenuesProps {
  venues?: Venue[];
  onViewAll?: () => void;
  onVenuePress?: (venue: Venue) => void;
  onBookVenue?: (venueId: string) => void;
}

const mockVenues: Venue[] = [
  {
    id: "1",
    name: "Al Wasl Sports Club",
    location: "Jumeirah, Dubai",
    image:
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=200&fit=crop",
    rating: 4.8,
    totalBookings: 23,
    sports: ["Football", "Basketball", "Tennis"],
    priceRange: { min: 150, max: 300, currency: "AED" },
    distance: 2.5,
    isOpen: true,
  },
  {
    id: "2",
    name: "Dubai Sports City",
    location: "Sports City, Dubai",
    image:
      "https://images.unsplash.com/photo-1544619187-4ce2f6f01502?w=300&h=200&fit=crop",
    rating: 4.6,
    totalBookings: 15,
    sports: ["Football", "Cricket", "Basketball"],
    priceRange: { min: 120, max: 250, currency: "AED" },
    distance: 5.2,
    isOpen: true,
  },
  {
    id: "3",
    name: "JLT Football Fields",
    location: "JLT, Dubai",
    image:
      "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=300&h=200&fit=crop",
    rating: 4.4,
    totalBookings: 8,
    sports: ["Football", "Futsal"],
    priceRange: { min: 100, max: 200, currency: "AED" },
    distance: 1.8,
    isOpen: false,
  },
];

export const FavoriteVenues: React.FC<FavoriteVenuesProps> = ({
  venues = mockVenues,
  onViewAll,
  onVenuePress,
  onBookVenue,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { isRTL } = useLanguage();

  if (!venues || venues.length === 0) {
    return (
      <View
        style={{
          backgroundColor: theme.colors.background.card,
          marginHorizontal: theme.spacing.lg,
          marginBottom: theme.spacing.lg,
          borderRadius: theme.borderRadius.xl,
          borderWidth: 1,
          borderColor: theme.colors.border.primary,
          padding: theme.spacing.lg,
        }}
      >
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            marginBottom: theme.spacing.md,
          }}
        >
          <View
            style={{
              backgroundColor: theme.colors.brand.primaryLight,
              borderRadius: theme.borderRadius.lg,
              padding: theme.spacing.sm,
              marginRight: isRTL ? 0 : theme.spacing.md,
              marginLeft: isRTL ? theme.spacing.md : 0,
            }}
          >
            <Ionicons
              name="heart-outline"
              size={20}
              color={theme.colors.brand.primary}
            />
          </View>
          <Text
            style={{
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.semibold,
              color: theme.colors.text.primary,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {t("profile.favoriteVenues.title")}
          </Text>
        </View>

        <View
          style={{ alignItems: "center", paddingVertical: theme.spacing.xl }}
        >
          <Ionicons
            name="heart-outline"
            size={48}
            color={theme.colors.text.tertiary}
            style={{ marginBottom: theme.spacing.md }}
          />
          <Text
            style={{
              fontSize: theme.typography.fontSizes.base,
              color: theme.colors.text.secondary,
              textAlign: "center",
              marginBottom: theme.spacing.sm,
            }}
          >
            {t("profile.favoriteVenues.noFavorites")}
          </Text>
          <TouchableOpacity
            style={{
              backgroundColor: theme.colors.brand.primary,
              paddingHorizontal: theme.spacing.lg,
              paddingVertical: theme.spacing.sm,
              borderRadius: theme.borderRadius.lg,
            }}
            activeOpacity={0.8}
          >
            <Text
              style={{
                color: "white",
                fontSize: theme.typography.fontSizes.sm,
                fontWeight: theme.typography.fontWeights.medium,
              }}
            >
              {t("profile.favoriteVenues.exploreVenues")}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View
      style={{
        backgroundColor: theme.colors.background.card,
        marginHorizontal: theme.spacing.lg,
        marginBottom: theme.spacing.lg,
        borderRadius: theme.borderRadius.xl,
        borderWidth: 1,
        borderColor: theme.colors.border.primary,
      }}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: theme.spacing.lg,
          paddingTop: theme.spacing.lg,
          paddingBottom: theme.spacing.md,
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
              backgroundColor: theme.colors.status.error + "20",
              borderRadius: theme.borderRadius.lg,
              padding: theme.spacing.sm,
              marginRight: isRTL ? 0 : theme.spacing.md,
              marginLeft: isRTL ? theme.spacing.md : 0,
            }}
          >
            <Ionicons
              name="heart"
              size={20}
              color={theme.colors.status.error}
            />
          </View>
          <Text
            style={{
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.semibold,
              color: theme.colors.text.primary,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {t("profile.favoriteVenues.title")}
          </Text>
        </View>

        {venues.length > 2 && (
          <TouchableOpacity onPress={onViewAll} activeOpacity={0.7}>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.sm,
                color: theme.colors.brand.primary,
                fontWeight: theme.typography.fontWeights.medium,
              }}
            >
              {t("common.viewAll")}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Venues List */}
      <View style={{ paddingHorizontal: theme.spacing.lg }}>
        {venues.slice(0, 3).map((venue, index) => (
          <TouchableOpacity
            key={venue.id}
            style={{
              backgroundColor: theme.colors.background.secondary,
              borderRadius: theme.borderRadius.lg,
              padding: theme.spacing.md,
              marginBottom:
                index === venues.slice(0, 3).length - 1
                  ? theme.spacing.lg
                  : theme.spacing.sm,
              borderWidth: 1,
              borderColor: theme.colors.border.secondary,
            }}
            onPress={() => onVenuePress?.(venue)}
            activeOpacity={0.7}
          >
            <View
              style={{
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center",
              }}
            >
              {/* Venue Image */}
              <Image
                source={{ uri: venue.image }}
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: theme.borderRadius.lg,
                  marginRight: isRTL ? 0 : theme.spacing.md,
                  marginLeft: isRTL ? theme.spacing.md : 0,
                }}
              />

              {/* Venue Info */}
              <View style={{ flex: 1 }}>
                <View
                  style={{
                    flexDirection: isRTL ? "row-reverse" : "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: theme.spacing.xs,
                  }}
                >
                  <Text
                    style={{
                      fontSize: theme.typography.fontSizes.base,
                      fontWeight: theme.typography.fontWeights.semibold,
                      color: theme.colors.text.primary,
                      textAlign: isRTL ? "right" : "left",
                      flex: 1,
                    }}
                    numberOfLines={1}
                  >
                    {venue.name}
                  </Text>

                  {/* Status Indicator */}
                  <View
                    style={{
                      backgroundColor: venue.isOpen
                        ? theme.colors.status.success + "20"
                        : theme.colors.status.error + "20",
                      borderRadius: theme.borderRadius.sm,
                      paddingHorizontal: theme.spacing.xs,
                      paddingVertical: 2,
                      marginLeft: isRTL ? 0 : theme.spacing.sm,
                      marginRight: isRTL ? theme.spacing.sm : 0,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: theme.typography.fontSizes.xs,
                        color: venue.isOpen
                          ? theme.colors.status.success
                          : theme.colors.status.error,
                        fontWeight: theme.typography.fontWeights.medium,
                      }}
                    >
                      {venue.isOpen
                        ? t("profile.venue.status.open")
                        : t("profile.venue.status.closed")}
                    </Text>
                  </View>
                </View>

                {/* Location and Distance */}
                <View
                  style={{
                    flexDirection: isRTL ? "row-reverse" : "row",
                    alignItems: "center",
                    marginBottom: theme.spacing.xs,
                  }}
                >
                  <Ionicons
                    name="location-outline"
                    size={14}
                    color={theme.colors.text.secondary}
                    style={{
                      marginRight: isRTL ? 0 : theme.spacing.xs,
                      marginLeft: isRTL ? theme.spacing.xs : 0,
                    }}
                  />
                  <Text
                    style={{
                      fontSize: theme.typography.fontSizes.sm,
                      color: theme.colors.text.secondary,
                      textAlign: isRTL ? "right" : "left",
                      flex: 1,
                    }}
                    numberOfLines={1}
                  >
                    {venue.location} • {venue.distance}km
                  </Text>
                </View>

                {/* Rating, Bookings, and Price */}
                <View
                  style={{
                    flexDirection: isRTL ? "row-reverse" : "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <View
                    style={{
                      flexDirection: isRTL ? "row-reverse" : "row",
                      alignItems: "center",
                    }}
                  >
                    {/* Rating */}
                    <View
                      style={{
                        flexDirection: isRTL ? "row-reverse" : "row",
                        alignItems: "center",
                        marginRight: isRTL ? 0 : theme.spacing.md,
                        marginLeft: isRTL ? theme.spacing.md : 0,
                      }}
                    >
                      <Ionicons
                        name="star"
                        size={14}
                        color="#FFD700"
                        style={{
                          marginRight: isRTL ? 0 : theme.spacing.xs / 2,
                          marginLeft: isRTL ? theme.spacing.xs / 2 : 0,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: theme.typography.fontSizes.sm,
                          color: theme.colors.text.secondary,
                          fontWeight: theme.typography.fontWeights.medium,
                        }}
                      >
                        {venue.rating}
                      </Text>
                    </View>

                    {/* Bookings Count */}
                    <Text
                      style={{
                        fontSize: theme.typography.fontSizes.xs,
                        color: theme.colors.text.tertiary,
                      }}
                    >
                      {venue.totalBookings} {t("profile.venue.bookings")}
                    </Text>
                  </View>

                  {/* Price Range */}
                  <Text
                    style={{
                      fontSize: theme.typography.fontSizes.sm,
                      fontWeight: theme.typography.fontWeights.semibold,
                      color: theme.colors.brand.primary,
                    }}
                  >
                    {venue.priceRange.min}-{venue.priceRange.max}{" "}
                    {venue.priceRange.currency}
                  </Text>
                </View>

                {/* Sports Tags */}
                <View
                  style={{
                    flexDirection: isRTL ? "row-reverse" : "row",
                    flexWrap: "wrap",
                    marginTop: theme.spacing.sm,
                  }}
                >
                  {venue.sports.slice(0, 3).map((sport, sportIndex) => (
                    <View
                      key={sportIndex}
                      style={{
                        backgroundColor: theme.colors.brand.primaryLight,
                        borderRadius: theme.borderRadius.sm,
                        paddingHorizontal: theme.spacing.xs,
                        paddingVertical: 2,
                        marginRight: isRTL ? 0 : theme.spacing.xs,
                        marginLeft: isRTL ? theme.spacing.xs : 0,
                        marginBottom: theme.spacing.xs / 2,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: theme.typography.fontSizes.xs,
                          color: theme.colors.brand.primary,
                          fontWeight: theme.typography.fontWeights.medium,
                        }}
                      >
                        {sport}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>

            {/* Quick Book Button */}
            {venue.isOpen && (
              <TouchableOpacity
                style={{
                  backgroundColor: theme.colors.brand.primary,
                  borderRadius: theme.borderRadius.md,
                  paddingVertical: theme.spacing.sm,
                  marginTop: theme.spacing.md,
                  alignItems: "center",
                }}
                onPress={() => onBookVenue?.(venue.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={{
                    fontSize: theme.typography.fontSizes.sm,
                    color: "white",
                    fontWeight: theme.typography.fontWeights.semibold,
                  }}
                >
                  {t("profile.venue.actions.quickBook")}
                </Text>
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
