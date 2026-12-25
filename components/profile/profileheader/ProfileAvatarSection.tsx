// Clean ProfileAvatarSection.tsx
import { useTheme } from "@/hooks/useTheme";
import { UserProfile } from "@/types/profile";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Image, Text, TouchableOpacity, View } from "react-native";

interface ExtendedUserProfile extends UserProfile {
  username?: string;
  name?: string;
  friendsCount?: number;
  bookingsCount?: number;
}

interface ProfileAvatarSectionProps {
  user?: ExtendedUserProfile | null;
  onAvatarPress?: () => void;
  onFriendsPress?: () => void;
  onBookingsPress?: () => void;
}

const mockUser = {
  name: "John Doe",
  username: "johndoe",
  avatar:
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  friendsCount: 127,
  bookingsCount: 23,
};

export const ProfileAvatarSection: React.FC<ProfileAvatarSectionProps> = ({
  user,
  onAvatarPress,
  onFriendsPress,
  onBookingsPress,
}) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const getDisplayName = () => {
    return (
      user?.displayName ||
      user?.username ||
      user?.name ||
      mockUser.name ||
      "Unknown User"
    );
  };

  const getUsername = () => {
    return user?.username || mockUser.username || "unknown";
  };

  const getUserAvatar = () => user?.photoURL || mockUser.avatar;

  const getUserInitials = () => {
    const name = getDisplayName();
    return name
      ? name
          .split(" ")
          .map((word) => word[0])
          .join("")
          .toUpperCase()
          .slice(0, 2)
      : "UN";
  };

  const formatNumber = (num: number | undefined) => {
    if (num === undefined || num === null) return "0";
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return num.toString();
  };

  return (
    <View className="px-4 pt-6 pb-4">
      <View className="flex-row items-start">
        <TouchableOpacity onPress={onAvatarPress} activeOpacity={0.8}>
          <View className="relative">
            {getUserAvatar() ? (
              <Image
                source={{ uri: getUserAvatar() }}
                className="w-24 h-24 rounded-full"
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 48,
                }}
              />
            ) : (
              <View
                className="w-24 h-24 rounded-full items-center justify-center"
                style={{
                  backgroundColor: colors.brand.primary,
                  width: 96,
                  height: 96,
                  borderRadius: 48,
                }}
              >
                <Text className="text-white font-bold text-xl">
                  {getUserInitials()}
                </Text>
              </View>
            )}

            {!getUserAvatar() && (
              <View
                className="absolute -bottom-1 -right-1 rounded-full p-1.5"
                style={{ backgroundColor: colors.background.primary }}
              >
                <Ionicons name="add" size={18} color={colors.brand.primary} />
              </View>
            )}
          </View>
        </TouchableOpacity>

        <View className="flex-1 ml-8">
          <View className="flex-row items-center mb-4">
            <Text
              className="font-bold text-2xl"
              style={{ color: colors.text.primary }}
            >
              {getDisplayName()}
            </Text>
            <View
              className="ml-1 rounded-full"
              style={{
                backgroundColor: colors.brand.primary,
                padding: 2,
                marginLeft: 12,
                marginTop: 10,
              }}
            >
              <Ionicons name="checkmark" size={12} color="white" />
            </View>
          </View>

          <View className="flex-row justify-start ml-9">
            <TouchableOpacity
              className="items-center"
              onPress={onFriendsPress}
              activeOpacity={0.7}
            >
              <Text
                className="font-bold text-xl"
                style={{ color: colors.text.primary }}
              >
                {formatNumber(user?.friendsCount || mockUser.friendsCount)}
              </Text>
              <Text
                className="text-sm mt-1"
                style={{ color: colors.brand.primary }}
              >
                {t("profile.stats.friends")}
              </Text>
            </TouchableOpacity>

            <View className="w-16" />

            <TouchableOpacity
              className="items-center"
              onPress={onBookingsPress}
              activeOpacity={0.7}
            >
              <Text
                className="font-bold text-xl"
                style={{ color: colors.text.primary }}
              >
                {formatNumber(user?.bookingsCount || mockUser.bookingsCount)}
              </Text>
              <Text
                className="text-sm mt-1"
                style={{ color: colors.brand.primary }}
              >
                {t("profile.stats.bookings")}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View className="mt-4">
        <View className="flex-row items-center">
          <Text className="text-base" style={{ color: colors.text.secondary }}>
            @{getUsername()}
          </Text>
        </View>
      </View>
    </View>
  );
};
