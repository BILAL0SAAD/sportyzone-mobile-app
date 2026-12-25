import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../contexts/LanguageContext";
import { useTheme } from "../../hooks/useTheme";

interface Booking {
  id: string;
  sport: string;
  sportIcon: string;
  venueName: string;
  fieldName: string;
  date: string;
  startTime: string;
  endTime: string;
  status: "confirmed" | "pending" | "cancelled";
  price: number;
  currency: string;
}

interface UpcomingBookingsProps {
  bookings?: Booking[];
  onViewAll?: () => void;
  onBookingPress?: (booking: Booking) => void;
  onCancelBooking?: (bookingId: string) => void;
}

const mockBookings: Booking[] = [
  {
    id: "1",
    sport: "Football",
    sportIcon: "football",
    venueName: "Al Wasl Sports Club",
    fieldName: "Field A",
    date: "2024-12-15",
    startTime: "18:00",
    endTime: "20:00",
    status: "confirmed",
    price: 250,
    currency: "AED",
  },
  {
    id: "2",
    sport: "Basketball",
    sportIcon: "basketball",
    venueName: "Dubai Sports City",
    fieldName: "Court 2",
    date: "2024-12-16",
    startTime: "19:30",
    endTime: "21:00",
    status: "confirmed",
    price: 180,
    currency: "AED",
  },
];

export const UpcomingBookings: React.FC<UpcomingBookingsProps> = ({
  bookings = mockBookings,
  onViewAll,
  onBookingPress,
  onCancelBooking,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { isRTL } = useLanguage();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return theme.colors.status.success;
      case "pending":
        return theme.colors.status.warning;
      case "cancelled":
        return theme.colors.status.error;
      default:
        return theme.colors.text.secondary;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return t("common.today");
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return t("common.tomorrow");
    } else {
      return date.toLocaleDateString(isRTL ? "ar-SA" : "en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
    }
  };

  const formatTime = (time: string) => {
    return new Date(`2024-01-01T${time}`).toLocaleTimeString(
      isRTL ? "ar-SA" : "en-US",
      {
        hour: "2-digit",
        minute: "2-digit",
        hour12: !isRTL,
      }
    );
  };

  if (!bookings || bookings.length === 0) {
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
              name="calendar-outline"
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
            {t("profile.upcomingBookings.title")}
          </Text>
        </View>

        <View
          style={{ alignItems: "center", paddingVertical: theme.spacing.xl }}
        >
          <Ionicons
            name="calendar-outline"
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
            {t("profile.upcomingBookings.noBookings")}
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
              {t("profile.upcomingBookings.bookNow")}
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
              backgroundColor: theme.colors.brand.primaryLight,
              borderRadius: theme.borderRadius.lg,
              padding: theme.spacing.sm,
              marginRight: isRTL ? 0 : theme.spacing.md,
              marginLeft: isRTL ? theme.spacing.md : 0,
            }}
          >
            <Ionicons
              name="calendar"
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
            {t("profile.upcomingBookings.title")}
          </Text>
        </View>

        {bookings.length > 2 && (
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

      {/* Bookings List */}
      <View style={{ paddingHorizontal: theme.spacing.lg }}>
        {bookings.slice(0, 2).map((booking, index) => (
          <TouchableOpacity
            key={booking.id}
            style={{
              backgroundColor: theme.colors.background.secondary,
              borderRadius: theme.borderRadius.lg,
              padding: theme.spacing.md,
              marginBottom:
                index === bookings.slice(0, 2).length - 1
                  ? theme.spacing.lg
                  : theme.spacing.sm,
              borderWidth: 1,
              borderColor: theme.colors.border.secondary,
            }}
            onPress={() => onBookingPress?.(booking)}
            activeOpacity={0.7}
          >
            <View
              style={{
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center",
                marginBottom: theme.spacing.sm,
              }}
            >
              {/* Sport Icon */}
              <View
                style={{
                  backgroundColor: theme.colors.brand.primary,
                  borderRadius: theme.borderRadius.md,
                  padding: theme.spacing.xs,
                  marginRight: isRTL ? 0 : theme.spacing.md,
                  marginLeft: isRTL ? theme.spacing.md : 0,
                }}
              >
                <Ionicons
                  name={booking.sportIcon as any}
                  size={20}
                  color="white"
                />
              </View>

              {/* Booking Info */}
              <View style={{ flex: 1 }}>
                <View
                  style={{
                    flexDirection: isRTL ? "row-reverse" : "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Text
                    style={{
                      fontSize: theme.typography.fontSizes.base,
                      fontWeight: theme.typography.fontWeights.semibold,
                      color: theme.colors.text.primary,
                      textAlign: isRTL ? "right" : "left",
                    }}
                  >
                    {booking.sport} - {booking.fieldName}
                  </Text>
                  <View
                    style={{
                      backgroundColor: getStatusColor(booking.status),
                      borderRadius: theme.borderRadius.sm,
                      paddingHorizontal: theme.spacing.xs,
                      paddingVertical: 2,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: theme.typography.fontSizes.xs,
                        color: "white",
                        fontWeight: theme.typography.fontWeights.medium,
                      }}
                    >
                      {t(`profile.booking.status.${booking.status}`)}
                    </Text>
                  </View>
                </View>

                <Text
                  style={{
                    fontSize: theme.typography.fontSizes.sm,
                    color: theme.colors.text.secondary,
                    marginTop: theme.spacing.xs,
                    textAlign: isRTL ? "right" : "left",
                  }}
                >
                  {booking.venueName}
                </Text>
              </View>
            </View>

            {/* Date, Time, and Price */}
            <View
              style={{
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: theme.spacing.sm,
              }}
            >
              <View
                style={{
                  flexDirection: isRTL ? "row-reverse" : "row",
                  alignItems: "center",
                }}
              >
                <Ionicons
                  name="time-outline"
                  size={16}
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
                  }}
                >
                  {formatDate(booking.date)} • {formatTime(booking.startTime)} -{" "}
                  {formatTime(booking.endTime)}
                </Text>
              </View>

              <Text
                style={{
                  fontSize: theme.typography.fontSizes.base,
                  fontWeight: theme.typography.fontWeights.semibold,
                  color: theme.colors.brand.primary,
                }}
              >
                {booking.price} {booking.currency}
              </Text>
            </View>

            {/* Action Buttons */}
            {booking.status === "confirmed" && (
              <View
                style={{
                  flexDirection: isRTL ? "row-reverse" : "row",
                  justifyContent: "space-between",
                  marginTop: theme.spacing.md,
                }}
              >
                <TouchableOpacity
                  style={{
                    flex: 1,
                    backgroundColor: theme.colors.background.primary,
                    borderRadius: theme.borderRadius.md,
                    paddingVertical: theme.spacing.sm,
                    marginRight: isRTL ? 0 : theme.spacing.xs,
                    marginLeft: isRTL ? theme.spacing.xs : 0,
                    borderWidth: 1,
                    borderColor: theme.colors.border.primary,
                  }}
                  activeOpacity={0.7}
                >
                  <Text
                    style={{
                      fontSize: theme.typography.fontSizes.sm,
                      color: theme.colors.text.primary,
                      textAlign: "center",
                      fontWeight: theme.typography.fontWeights.medium,
                    }}
                  >
                    {t("profile.booking.actions.viewDetails")}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{
                    flex: 1,
                    backgroundColor: theme.colors.status.error + "20",
                    borderRadius: theme.borderRadius.md,
                    paddingVertical: theme.spacing.sm,
                    marginLeft: isRTL ? 0 : theme.spacing.xs,
                    marginRight: isRTL ? theme.spacing.xs : 0,
                    borderWidth: 1,
                    borderColor: theme.colors.status.error + "40",
                  }}
                  onPress={() => onCancelBooking?.(booking.id)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={{
                      fontSize: theme.typography.fontSizes.sm,
                      color: theme.colors.status.error,
                      textAlign: "center",
                      fontWeight: theme.typography.fontWeights.medium,
                    }}
                  >
                    {t("profile.booking.actions.cancel")}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
