// Clean UserProfileHeader.tsx
import { useTheme } from "@/hooks/useTheme";
import { UserProfile } from "@/types/profile";
import { router } from "expo-router";
import React from "react";
import { View } from "react-native";

import { ProfileActionButtons } from "./ProfileActionButtons";
import { ProfileAvatarSection } from "./ProfileAvatarSection";
import { ProfileBioSection } from "./ProfileBioSection";

interface ExtendedUserProfile extends UserProfile {
  username?: string;
  name?: string;
  friendsCount?: number;
  bookingsCount?: number;
  favoriteSportsCount?: number;
  favoriteSport?: string;
  skillLevel?: string;
}

interface UserProfileHeaderProps {
  user?: ExtendedUserProfile | null;
  onAvatarPress?: () => void;
  onEditPress?: () => void;
  onSettingsPress?: () => void;
  onSharePress?: () => void;
}

export const UserProfileHeader: React.FC<UserProfileHeaderProps> = ({
  user,
  onAvatarPress,
  onEditPress,
  onSettingsPress,
  onSharePress,
}) => {
  const { colors } = useTheme();

  const handleFriendsPress = () => {
    router.push("/(tabs)/profile/friends");
  };

  const handleBookingsPress = () => {
    // Add bookings navigation when ready
  };

  return (
    <View style={{ backgroundColor: colors.background.primary }}>
      <ProfileAvatarSection
        user={user}
        onAvatarPress={onAvatarPress}
        onFriendsPress={handleFriendsPress}
        onBookingsPress={handleBookingsPress}
      />

      <ProfileBioSection user={user} />

      <ProfileActionButtons
        onEditPress={onEditPress}
        onSettingsPress={onSettingsPress}
        onSharePress={onSharePress}
      />
    </View>
  );
};
