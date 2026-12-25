// Fixed ProfileBioSection.tsx
import { useTheme } from "@/hooks/useTheme"; // ✅ Use your theme hook
import { UserProfile } from "@/types/profile";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";

interface ExtendedUserProfile extends UserProfile {
  favoriteSport?: string;
  skillLevel?: string;
}

interface ProfileBioSectionProps {
  user?: ExtendedUserProfile | null;
}

const mockUser = {
  bio: "🏈 Football enthusiast | 🏃‍♂️ Weekend warrior | 🎯 Always up for a game!",
  favoriteSport: "Football",
  skillLevel: "Intermediate",
  location: "Dubai, UAE",
};

export const ProfileBioSection: React.FC<ProfileBioSectionProps> = ({
  user,
}) => {
  const { t } = useTranslation();
  const { colors } = useTheme(); // ✅ Use your theme hook

  const getBio = () => user?.bio || mockUser.bio;
  const getFavoriteSport = () => user?.favoriteSport || mockUser.favoriteSport;
  const getSkillLevel = () => user?.skillLevel || mockUser.skillLevel;
  const getLocation = () => user?.location || mockUser.location;

  if (!getBio() && !getFavoriteSport() && !getLocation()) {
    return null;
  }

  return (
    <View className="px-4 pb-4">
      {/* Bio Text */}
      {getBio() && (
        <Text
          className="text-sm leading-5 mb-2"
          style={{ color: colors.text.primary }}
        >
          {getBio()}
        </Text>
      )}

      {/* Sports Info */}
      {(getFavoriteSport() || getSkillLevel()) && (
        <View className="flex-row items-center mb-1">
          <Text
            className="text-xs font-medium"
            style={{ color: colors.text.secondary }}
          >
            🏆 {getFavoriteSport()}
            {getSkillLevel() && ` • ${getSkillLevel()}`}
          </Text>
        </View>
      )}

      {/* Location */}
      {getLocation() && (
        <View className="flex-row items-center">
          <Text className="text-xs" style={{ color: colors.text.secondary }}>
            📍 {getLocation()}
          </Text>
        </View>
      )}
    </View>
  );
};
