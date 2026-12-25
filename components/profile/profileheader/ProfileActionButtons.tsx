// Fixed ProfileActionButtons.tsx
import { useTheme } from "@/hooks/useTheme"; // ✅ Use your theme hook
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";

interface ProfileActionButtonsProps {
  onEditPress?: () => void;
  onSettingsPress?: () => void;
  onSharePress?: () => void;
}

export const ProfileActionButtons: React.FC<ProfileActionButtonsProps> = ({
  onEditPress,
  onSettingsPress,
  onSharePress,
}) => {
  const { t } = useTranslation();
  const { colors } = useTheme(); // ✅ Use your theme hook

  const handleEditPress = () => {
    if (onEditPress) {
      onEditPress();
    } else {
      // Navigate to Edit Profile Screen using Expo Router
      router.push("/profile/edit-profile");
    }
  };

  const handleSettingsPress = () => {
    if (onSettingsPress) {
      onSettingsPress();
    } else {
      // ✅ FIXED: Navigate to correct settings path
      router.push("/(tabs)/profile/settings");
    }
  };

  const ActionButton = ({
    title,
    icon,
    onPress,
    variant = "secondary",
  }: {
    title: string;
    icon: string;
    onPress?: () => void;
    variant?: "primary" | "secondary";
  }) => (
    <TouchableOpacity
      className={`flex-1 flex-row items-center justify-center py-2.5 px-4 rounded-lg ${
        variant === "primary" ? "mr-2" : "ml-2"
      }`}
      style={{
        backgroundColor:
          variant === "primary"
            ? colors.brand.primary
            : colors.background.secondary,
        borderWidth: variant === "secondary" ? 1 : 0,
        borderColor:
          variant === "secondary" ? colors.border.primary : "transparent",
      }}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Ionicons
        name={icon as any}
        size={16}
        color={variant === "primary" ? "white" : colors.text.secondary}
      />
      <Text
        className={`ml-2 font-medium text-sm ${
          variant === "primary" ? "text-white" : ""
        }`}
        style={{
          color: variant === "primary" ? "white" : colors.text.primary,
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View className="px-4 pb-4">
      {/* Main Action Buttons */}
      <View className="flex-row mb-3">
        <ActionButton
          title={t("profile.actions.edit")}
          icon="pencil-outline"
          onPress={handleEditPress}
          variant="primary"
        />

        <ActionButton
          title={t("profile.settings.title")}
          icon="settings-outline"
          onPress={handleSettingsPress}
          variant="secondary"
        />
      </View>

      {/* Share Button */}
      <TouchableOpacity
        className="flex-row items-center justify-center py-2.5 px-4 rounded-lg border"
        style={{
          backgroundColor: colors.background.primary,
          borderColor: colors.border.primary,
        }}
        onPress={onSharePress}
        activeOpacity={0.8}
      >
        <Ionicons
          name="share-outline"
          size={16}
          color={colors.text.secondary}
        />
        <Text
          className="ml-2 font-medium text-sm"
          style={{ color: colors.text.primary }}
        >
          {t("profile.actions.share")}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
