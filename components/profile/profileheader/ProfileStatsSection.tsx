import React from "react";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View, useColorScheme } from "react-native";

import { darkColors, lightColors } from "@/theme/colors";
import { UserProfile } from "@/types/profile";

interface ExtendedUserProfile extends UserProfile {
  friendsCount?: number;
  bookingsCount?: number;
  favoriteSportsCount?: number;
}

interface ProfileStatsSectionProps {
  user?: ExtendedUserProfile | null;
  onFriendsPress?: () => void;
  onBookingsPress?: () => void;
  onSportsPress?: () => void;
}

const mockUser = {
  friendsCount: 127,
  bookingsCount: 23,
  favoriteSportsCount: 5,
};

export const ProfileStatsSection: React.FC<ProfileStatsSectionProps> = ({
  user,
  onFriendsPress,
  onBookingsPress,
  onSportsPress,
}) => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = isDark ? darkColors : lightColors;

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return num.toString();
  };

  const StatItem = ({
    count,
    label,
    onPress,
  }: {
    count: number;
    label: string;
    onPress?: () => void;
  }) => (
    <TouchableOpacity
      className="items-center flex-1"
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress}
    >
      <Text
        className="font-bold text-lg"
        style={{ color: colors.text.primary }}
      >
        {formatNumber(count)}
      </Text>
      <Text className="text-sm mt-0.5" style={{ color: colors.text.secondary }}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-row justify-around px-4 py-4">
      <StatItem
        count={user?.friendsCount || mockUser.friendsCount}
        label={t("profile.stats.friends")}
        onPress={onFriendsPress}
      />

      <StatItem
        count={user?.bookingsCount || mockUser.bookingsCount}
        label={t("profile.stats.bookings")}
        onPress={onBookingsPress}
      />

      <StatItem
        count={user?.favoriteSportsCount || mockUser.favoriteSportsCount}
        label={t("profile.stats.sports")}
        onPress={onSportsPress}
      />
    </View>
  );
};
