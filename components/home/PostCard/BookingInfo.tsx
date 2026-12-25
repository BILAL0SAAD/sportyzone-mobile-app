// components/home/PostCard/BookingInfo.tsx - Fixed RTL Support with Two-Line Date
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { usePostConfig } from "../../../hooks/home/postCard";
import { useTheme } from "../../../hooks/useTheme";
import { BookingInfoProps } from "./types";

export const BookingInfo = React.memo<BookingInfoProps>(({ booking }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { isRTL } = useLanguage();
  const { getWeatherIcons, getWeatherLabel } = usePostConfig();

  const weatherIcons = getWeatherIcons();

  const containsArabic = (text: string) => {
    return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(
      text
    );
  };

  const containsLatin = (text: string) => {
    return /[A-Za-z]/.test(text);
  };

  const getTextDirection = (text: string) => {
    const hasArabic = containsArabic(text);
    const hasLatin = containsLatin(text);

    if (hasArabic && !hasLatin) return "rtl";
    if (hasLatin && !hasArabic) return "ltr";
    if (hasArabic && hasLatin) {
      const arabicIndex = text.search(
        /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/
      );
      const latinIndex = text.search(/[A-Za-z]/);
      return arabicIndex < latinIndex ? "rtl" : "ltr";
    }
    return "neutral";
  };

  const getTextAlign = (text: string) => {
    const textDirection = getTextDirection(text);
    if (textDirection === "rtl") return "right";
    if (textDirection === "ltr") return "left";
    return isRTL ? "right" : "left";
  };

  // NEW: Two-line date formatters
  const formatDateWithArabicMonths = (date: Date) => {
    const arabicMonths = [
      "كانون الثاني",
      "شباط",
      "آذار",
      "نيسان",
      "أيار",
      "حزيران",
      "تموز",
      "آب",
      "أيلول",
      "تشرين الأول",
      "تشرين الثاني",
      "كانون الأول",
    ];

    const weekdays = [
      "الأحد",
      "الاثنين",
      "الثلاثاء",
      "الأربعاء",
      "الخميس",
      "الجمعة",
      "السبت",
    ];

    const dayName = weekdays[date.getDay()];
    const month = arabicMonths[date.getMonth()];

    return {
      dateNumbers: `${date.getFullYear()}/${
        date.getMonth() + 1
      }/${date.getDate()}`,
      dateText: `${dayName} - ${month}`,
    };
  };

  const formatEnglishDate = (date: Date) => {
    const weekdays = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const dayName = weekdays[date.getDay()];
    const month = months[date.getMonth()];

    return {
      dateNumbers: `${date.getFullYear()}/${
        date.getMonth() + 1
      }/${date.getDate()}`,
      dateText: `${dayName} - ${month}`,
    };
  };

  const venueDirection = getTextDirection(booking.venue);

  return (
    <View
      style={{
        marginHorizontal: theme.spacing.lg,
        marginBottom: theme.spacing.lg,
        padding: theme.spacing.lg,
        borderRadius: theme.borderRadius.xl,
        backgroundColor: theme.colors.background.secondary,
        shadowColor: theme.colors.text.primary,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
      }}
    >
      {/* Venue and Price */}
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: theme.spacing.md,
        }}
      >
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            flex: 1,
          }}
        >
          <Ionicons
            name="location"
            size={16}
            color={theme.colors.brand.primary}
          />
          <Text
            style={{
              fontWeight: theme.typography.fontWeights.bold,
              fontSize: theme.typography.fontSizes.sm,
              marginLeft: isRTL ? 0 : theme.spacing.sm,
              marginRight: isRTL ? theme.spacing.sm : 0,
              flex: 1,
              color: theme.colors.text.primary,
              textAlign: isRTL ? "right" : "left",
              writingDirection: venueDirection === "rtl" ? "rtl" : "ltr",
              letterSpacing: venueDirection === "ltr" ? 0.2 : 0,
            }}
            numberOfLines={1}
          >
            {booking.venue}
          </Text>
        </View>
        <Text
          style={{
            fontWeight: theme.typography.fontWeights.bold,
            fontSize: theme.typography.fontSizes.base,
            color: theme.colors.brand.primary,
            textAlign: isRTL ? "left" : "right",
            marginLeft: isRTL ? 0 : theme.spacing.sm,
            marginRight: isRTL ? theme.spacing.sm : 0,
          }}
        >
          ${booking.price}
        </Text>
      </View>

      {/* Date, Time, and Indoor/Outdoor */}
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: theme.spacing.md,
          flexWrap: "wrap",
          gap: theme.spacing.sm,
        }}
      >
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            gap: theme.spacing.md,
          }}
        >
          {/* NEW: Two-Line Date Format */}
          <View
            style={{
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Ionicons
              name="calendar-outline"
              size={14}
              color={theme.colors.text.tertiary}
            />
            <View
              style={{
                alignItems: isRTL ? "flex-end" : "flex-start",
              }}
            >
              <Text
                style={{
                  fontWeight: theme.typography.fontWeights.semiBold,
                  fontSize: theme.typography.fontSizes.sm,
                  color: theme.colors.text.primary,
                  textAlign: isRTL ? "right" : "left",
                  writingDirection: isRTL ? "rtl" : "ltr",
                }}
              >
                {isRTL
                  ? formatDateWithArabicMonths(new Date(booking.date))
                      .dateNumbers
                  : formatEnglishDate(new Date(booking.date)).dateNumbers}
              </Text>
              <Text
                style={{
                  fontWeight: theme.typography.fontWeights.medium,
                  fontSize: theme.typography.fontSizes.xs,
                  color: theme.colors.text.secondary,
                  textAlign: isRTL ? "right" : "left",
                  writingDirection: isRTL ? "rtl" : "ltr",
                  marginTop: 1,
                }}
              >
                {isRTL
                  ? formatDateWithArabicMonths(new Date(booking.date)).dateText
                  : formatEnglishDate(new Date(booking.date)).dateText}
              </Text>
            </View>
          </View>

          {/* Time */}
          <View
            style={{
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Ionicons
              name="time-outline"
              size={14}
              color={theme.colors.text.tertiary}
            />
            <Text
              style={{
                fontWeight: theme.typography.fontWeights.medium,
                fontSize: theme.typography.fontSizes.sm,
                color: theme.colors.text.secondary,
                textAlign: isRTL ? "right" : "left",
                writingDirection: isRTL ? "rtl" : "ltr",
              }}
            >
              {booking.time}
            </Text>
          </View>
        </View>

        {/* Indoor/Outdoor */}
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            gap: 4,
          }}
        >
          <Ionicons
            name={booking.isOutdoor ? "partly-sunny" : "business"}
            size={14}
            color={theme.colors.text.tertiary}
          />
          <Text
            style={{
              fontSize: theme.typography.fontSizes.sm,
              color: theme.colors.text.secondary,
              textAlign: getTextAlign(
                booking.isOutdoor
                  ? t("home.posts.venue.outdoor")
                  : t("home.posts.venue.indoor")
              ),
              writingDirection:
                getTextDirection(
                  booking.isOutdoor
                    ? t("home.posts.venue.outdoor")
                    : t("home.posts.venue.indoor")
                ) === "rtl"
                  ? "rtl"
                  : "ltr",
            }}
          >
            {booking.isOutdoor
              ? t("home.posts.venue.outdoor")
              : t("home.posts.venue.indoor")}
          </Text>
        </View>
      </View>

      {/* Weather Info */}
      {booking.weather && booking.isOutdoor && (
        <View
          style={{
            marginBottom: theme.spacing.md,
            padding: theme.spacing.md,
            borderRadius: theme.borderRadius.lg,
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: theme.colors.background.tertiary,
            flexWrap: "wrap",
            gap: theme.spacing.sm,
          }}
        >
          <View
            style={{
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
              gap: theme.spacing.sm,
            }}
          >
            <Ionicons
              name={weatherIcons[booking.weather.condition] || "sunny"}
              size={16}
              color={theme.colors.brand.primary}
            />
            <Text
              style={{
                fontSize: theme.typography.fontSizes.sm,
                fontWeight: theme.typography.fontWeights.semibold,
                color: theme.colors.text.primary,
                textAlign: isRTL ? "right" : "left",
                writingDirection: isRTL ? "rtl" : "ltr",
              }}
            >
              {booking.weather.temp}°C
            </Text>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.sm,
                textTransform: "capitalize",
                color: theme.colors.text.secondary,
                textAlign: getTextAlign(
                  getWeatherLabel(booking.weather.condition)
                ),
                writingDirection:
                  getTextDirection(
                    getWeatherLabel(booking.weather.condition)
                  ) === "rtl"
                    ? "rtl"
                    : "ltr",
              }}
            >
              {getWeatherLabel(booking.weather.condition)}
            </Text>
          </View>

          <View
            style={{
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
              gap: theme.spacing.md,
            }}
          >
            {booking.weather.humidity && (
              <View
                style={{
                  flexDirection: isRTL ? "row-reverse" : "row",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <Ionicons
                  name="water-outline"
                  size={14}
                  color={theme.colors.text.tertiary}
                />
                <Text
                  style={{
                    fontSize: 12,
                    color: theme.colors.text.secondary,
                    textAlign: isRTL ? "right" : "left",
                    writingDirection: isRTL ? "rtl" : "ltr",
                  }}
                >
                  {booking.weather.humidity}%
                </Text>
              </View>
            )}

            {booking.weather.windSpeed && (
              <View
                style={{
                  flexDirection: isRTL ? "row-reverse" : "row",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <Ionicons
                  name="speedometer-outline"
                  size={14}
                  color={theme.colors.text.tertiary}
                />
                <Text
                  style={{
                    fontSize: 12,
                    color: theme.colors.text.secondary,
                    textAlign: isRTL ? "right" : "left",
                    writingDirection: isRTL ? "rtl" : "ltr",
                  }}
                >
                  {booking.weather.windSpeed}km/h
                </Text>
              </View>
            )}
          </View>
        </View>
      )}
    </View>
  );
});

BookingInfo.displayName = "BookingInfo";
