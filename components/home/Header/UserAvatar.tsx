// components/home/Header/UserAvatar.tsx
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useTheme } from "../../../hooks/useTheme";
import { getUserInitials } from "../../../utils/home/header/userUtils";
import { UserAvatarProps } from "./types";

export const UserAvatar = React.memo<UserAvatarProps>(({ user, onPress }) => {
  const theme = useTheme();
  const { isRTL } = useLanguage();

  return (
    <TouchableOpacity
      style={{ position: "relative" }}
      activeOpacity={0.7}
      onPress={onPress}
    >
      <View
        style={{
          width: 75,
          height: 75,
          borderRadius: 45,
          overflow: "hidden",
          borderWidth: 3,
          borderColor: theme.colors.brand.primary,
          shadowColor: theme.colors.brand.primary,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.3,
          shadowRadius: 6,
          elevation: 4,
        }}
      >
        {user?.photoURL ? (
          <Image
            source={{ uri: user.photoURL }}
            style={{ width: "100%", height: "100%" }}
            resizeMode="cover"
          />
        ) : (
          <View
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: theme.colors.brand.primary,
            }}
          >
            <Text
              style={{
                color: theme.colors.text.inverse,
                fontSize: theme.typography.fontSizes.lg,
                fontWeight: theme.typography.fontWeights.bold,
              }}
            >
              {getUserInitials(user?.name)}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
});

UserAvatar.displayName = "UserAvatar";
