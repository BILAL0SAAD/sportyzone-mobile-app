// components/CreatePost/BookingSelectionStep.tsx - CLEAN RTL VERSION
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import {
  MOCK_BOOKINGS,
  getSportsConfig,
} from "../../../constants/home/createPost/index";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useTheme } from "../../../hooks/useTheme";
import { getContrastColor } from "../../../utils/home/createPost/theme";
import { Sport } from "./types";

interface BookingSelectionStepProps {
  selectedSport: Sport;
  selectedBooking: string | null;
  onBookingChange: (bookingId: string | null) => void;
  onBack: () => void;
  onSubmit: () => void;
  isLoading: boolean;
  canSubmit: boolean;
}

export const BookingSelectionStep = React.memo<BookingSelectionStepProps>(
  ({
    selectedSport,
    selectedBooking,
    onBookingChange,
    onBack,
    onSubmit,
    isLoading,
    canSubmit,
  }) => {
    const { t } = useTranslation();
    const { isRTL } = useLanguage();
    const theme = useTheme();

    const sports = getSportsConfig(t, theme);
    const filteredBookings = MOCK_BOOKINGS.filter(
      (b) => b.sport === selectedSport
    );

    const handleCreateBooking = () => {
      Alert.alert(
        t("home.createPost.createNewBooking"),
        t("home.createPost.bookVenue"),
        [
          { text: t("common.cancel"), style: "cancel" },
          {
            text: t("common.ok"),
            onPress: () => console.log("Navigate to booking creation"),
          },
        ]
      );
    };

    const handleBookingPress = (bookingId: string) => {
      onBookingChange(selectedBooking === bookingId ? null : bookingId);
    };

    return (
      <View style={{ flex: 1 }}>
        <ScrollView
          style={{
            flex: 1,
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: theme.spacing.lg,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={{ marginBottom: theme.spacing["2xl"] }}>
            <Text
              style={{
                fontSize: theme.typography.fontSizes["3xl"],
                fontWeight: theme.typography.fontWeights.black,
                color: theme.colors.text.primary,
                marginBottom: theme.spacing.md,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {t("home.createPost.selectBooking")}
            </Text>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.lg,
                color: theme.colors.text.secondary,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {t("home.createPost.linkVenueBooking")}
            </Text>
          </View>

          {/* Bookings List */}
          {filteredBookings.length > 0 ? (
            <View style={{ marginBottom: theme.spacing["2xl"] }}>
              {filteredBookings.map((booking) => (
                <TouchableOpacity
                  key={booking.id}
                  style={{
                    borderRadius: theme.borderRadius.md,
                    overflow: "hidden",
                    marginBottom: theme.spacing.md,
                    transform:
                      selectedBooking === booking.id
                        ? [{ scale: 1.02 }]
                        : [{ scale: 1 }],
                    shadowColor:
                      selectedBooking === booking.id
                        ? theme.colors.brand.primary
                        : theme.colors.border.primary,
                    shadowOffset: {
                      width: 0,
                      height: selectedBooking === booking.id ? 8 : 4,
                    },
                    shadowOpacity: selectedBooking === booking.id ? 0.3 : 0.1,
                    shadowRadius: selectedBooking === booking.id ? 16 : 8,
                    elevation: selectedBooking === booking.id ? 12 : 4,
                  }}
                  onPress={() => handleBookingPress(booking.id)}
                  activeOpacity={0.9}
                >
                  <View
                    style={{
                      padding: theme.spacing.lg,
                      backgroundColor:
                        selectedBooking === booking.id
                          ? theme.colors.brand.primary
                          : theme.colors.background.card,
                      borderWidth: selectedBooking === booking.id ? 0 : 2,
                      borderColor: theme.colors.border.secondary,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: isRTL ? "row-reverse" : "row",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        marginBottom: theme.spacing.md,
                      }}
                    >
                      <View style={{ flex: 1 }}>
                        <Text
                          style={{
                            fontSize: theme.typography.fontSizes.xl,
                            fontWeight: theme.typography.fontWeights.bold,
                            marginBottom: theme.spacing.sm,
                            color:
                              selectedBooking === booking.id
                                ? getContrastColor(
                                    theme.colors.brand.primary,
                                    theme
                                  )
                                : theme.colors.text.primary,
                            textAlign: isRTL ? "right" : "left",
                          }}
                        >
                          {booking.venueName}
                        </Text>

                        {/* Date Row */}
                        <View
                          style={{
                            flexDirection: isRTL ? "row-reverse" : "row",
                            alignItems: "center",
                            marginBottom: theme.spacing.sm,
                          }}
                        >
                          <Ionicons
                            name="calendar"
                            size={16}
                            color={
                              selectedBooking === booking.id
                                ? getContrastColor(
                                    theme.colors.brand.primary,
                                    theme
                                  )
                                : theme.colors.text.secondary
                            }
                          />
                          <Text
                            style={{
                              marginLeft: isRTL ? 0 : theme.spacing.sm,
                              marginRight: isRTL ? theme.spacing.sm : 0,
                              fontWeight: theme.typography.fontWeights.medium,
                              color:
                                selectedBooking === booking.id
                                  ? getContrastColor(
                                      theme.colors.brand.primary,
                                      theme
                                    )
                                  : theme.colors.text.secondary,
                              textAlign: isRTL ? "right" : "left",
                            }}
                          >
                            {new Date(booking.date).toLocaleDateString(
                              isRTL ? "ar-SA" : "en-US",
                              {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                              }
                            )}
                          </Text>
                        </View>

                        {/* Time and Price Row */}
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
                            <Ionicons
                              name="time"
                              size={16}
                              color={
                                selectedBooking === booking.id
                                  ? getContrastColor(
                                      theme.colors.brand.primary,
                                      theme
                                    )
                                  : theme.colors.text.secondary
                              }
                            />
                            <Text
                              style={{
                                marginLeft: isRTL ? 0 : theme.spacing.sm,
                                marginRight: isRTL ? theme.spacing.sm : 0,
                                fontWeight: theme.typography.fontWeights.medium,
                                color:
                                  selectedBooking === booking.id
                                    ? getContrastColor(
                                        theme.colors.brand.primary,
                                        theme
                                      )
                                    : theme.colors.text.secondary,
                                textAlign: isRTL ? "right" : "left",
                              }}
                            >
                              {booking.time} • {booking.duration}
                            </Text>
                          </View>
                          <Text
                            style={{
                              fontWeight: theme.typography.fontWeights.bold,
                              fontSize: theme.typography.fontSizes.xl,
                              color:
                                selectedBooking === booking.id
                                  ? getContrastColor(
                                      theme.colors.brand.primary,
                                      theme
                                    )
                                  : theme.colors.brand.primary,
                              textAlign: isRTL ? "left" : "right",
                            }}
                          >
                            ${booking.price}
                          </Text>
                        </View>
                      </View>

                      {/* Checkmark Icon */}
                      {selectedBooking === booking.id && (
                        <View
                          style={{
                            marginLeft: isRTL ? 0 : theme.spacing.md,
                            marginRight: isRTL ? theme.spacing.md : 0,
                          }}
                        >
                          <Ionicons
                            name="checkmark-circle"
                            size={28}
                            color={getContrastColor(
                              theme.colors.brand.primary,
                              theme
                            )}
                          />
                        </View>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            /* Empty State */
            <View
              style={{
                alignItems: "center",
                paddingVertical: theme.spacing["4xl"],
                marginBottom: theme.spacing["2xl"],
              }}
            >
              <View
                style={{
                  width: 80,
                  height: 80,
                  backgroundColor: theme.colors.background.tertiary,
                  borderRadius: theme.borderRadius.lg,
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: theme.spacing.md,
                }}
              >
                <Ionicons
                  name="calendar-outline"
                  size={40}
                  color={theme.colors.text.placeholder}
                />
              </View>
              <Text
                style={{
                  color: theme.colors.text.placeholder,
                  fontSize: theme.typography.fontSizes.xl,
                  fontWeight: theme.typography.fontWeights.bold,
                  marginBottom: theme.spacing.sm,
                  textAlign: "center",
                }}
              >
                {t("home.createPost.noBookingsFound", {
                  sport:
                    sports
                      .find((s) => s.id === selectedSport)
                      ?.label?.toLowerCase() || selectedSport,
                })}
              </Text>
              <Text
                style={{
                  color: theme.colors.text.placeholder,
                  textAlign: "center",
                  fontSize: theme.typography.fontSizes.base,
                }}
              >
                {t("home.createPost.createBookingPrompt")}
              </Text>
            </View>
          )}

          {/* Create New Booking Button */}
          <TouchableOpacity
            style={{
              padding: theme.spacing.lg,
              borderWidth: 2,
              borderStyle: "dashed",
              borderColor: theme.colors.border.secondary,
              borderRadius: theme.borderRadius.md,
              alignItems: "center",
              marginBottom: theme.spacing["2xl"],
            }}
            onPress={handleCreateBooking}
            activeOpacity={0.8}
          >
            <View
              style={{
                width: 64,
                height: 64,
                backgroundColor: theme.colors.background.tertiary,
                borderRadius: theme.borderRadius.lg,
                alignItems: "center",
                justifyContent: "center",
                marginBottom: theme.spacing.md,
              }}
            >
              <Ionicons
                name="add-circle-outline"
                size={32}
                color={theme.colors.text.secondary}
              />
            </View>
            <Text
              style={{
                color: theme.colors.text.secondary,
                fontWeight: theme.typography.fontWeights.bold,
                fontSize: theme.typography.fontSizes.lg,
                textAlign: "center",
              }}
            >
              {t("home.createPost.createNewBooking")}
            </Text>
            <Text
              style={{
                color: theme.colors.text.secondary,
                textAlign: "center",
                marginTop: theme.spacing.sm,
                fontSize: theme.typography.fontSizes.base,
              }}
            >
              {t("home.createPost.bookVenue")}
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Navigation Buttons */}
        <View
          style={{
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: theme.spacing.lg,
            backgroundColor: theme.colors.background.card,
            borderTopWidth: 1,
            borderColor: theme.colors.border.secondary,
          }}
        >
          <View
            style={{
              flexDirection: isRTL ? "row-reverse" : "row",
              gap: theme.spacing.md,
            }}
          >
            <TouchableOpacity
              style={{
                flex: 1,
                paddingVertical: 16,
                paddingHorizontal: theme.spacing.lg,
                backgroundColor: theme.colors.background.tertiary,
                borderRadius: theme.borderRadius.md,
                alignItems: "center",
              }}
              onPress={onBack}
              activeOpacity={0.8}
            >
              <Text
                style={{
                  fontWeight: theme.typography.fontWeights.bold,
                  color: theme.colors.text.secondary,
                  fontSize: 18,
                }}
              >
                {t("common.back")}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flex: 1,
                paddingVertical: 16,
                paddingHorizontal: theme.spacing.lg,
                borderRadius: theme.borderRadius.md,
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: canSubmit
                  ? theme.colors.brand.primary
                  : theme.colors.background.disabled,
                shadowColor: canSubmit
                  ? theme.colors.border.primary
                  : "transparent",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: canSubmit ? 8 : 0,
              }}
              onPress={onSubmit}
              disabled={!canSubmit || isLoading}
              activeOpacity={0.9}
            >
              <Text
                style={{
                  color: canSubmit
                    ? getContrastColor(theme.colors.brand.primary, theme)
                    : theme.colors.text.disabled,
                  fontWeight: theme.typography.fontWeights.bold,
                  fontSize: 18,
                  marginRight: isRTL ? 0 : theme.spacing.sm,
                  marginLeft: isRTL ? theme.spacing.sm : 0,
                }}
              >
                {isLoading
                  ? t("home.createPost.creating")
                  : t("home.createPost.createPost")}
              </Text>
              {!isLoading && (
                <Ionicons
                  name="checkmark"
                  size={20}
                  color={
                    canSubmit
                      ? getContrastColor(theme.colors.brand.primary, theme)
                      : theme.colors.text.disabled
                  }
                />
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }
);

BookingSelectionStep.displayName = "BookingSelectionStep";
