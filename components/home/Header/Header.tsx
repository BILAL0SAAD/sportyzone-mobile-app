// components/home/Header/Header.tsx - RTL-AWARE VERSION
import { router } from "expo-router";
import React from "react";
import { TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useHeaderAnimations } from "../../../hooks/home/header/index";
import { useTheme } from "../../../hooks/useTheme";
import { HeaderActions } from "./HeaderActions";
import { OnlineIndicator } from "./OnlineIndicator";
import { HeaderProps } from "./types";
import { UserAvatar } from "./UserAvatar";
import { UserInfo } from "./UserInfo";

const Header: React.FC<HeaderProps> = ({ user }) => {
  const theme = useTheme();
  const { isRTL } = useLanguage();
  const { pulseAnim } = useHeaderAnimations();

  const navigateToProfile = () => router.push("/profile");
  const navigateToSearch = () => router.push("/home/search");
  const navigateToNotifications = () => router.push("/home/notifications");

  return (
    <View
      style={{
        flexDirection: isRTL ? "row-reverse" : "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.md,
        backgroundColor: theme.colors.background.card,
        shadowColor: theme.colors.border.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
      }}
    >
      {/* User Section */}
      <TouchableOpacity
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          flex: 1,
        }}
        onPress={navigateToProfile}
        activeOpacity={0.8}
      >
        <View style={{ position: "relative" }}>
          <UserAvatar user={user} onPress={navigateToProfile} />
          <OnlineIndicator pulseAnim={pulseAnim} />
        </View>
        <UserInfo user={user} />
      </TouchableOpacity>

      {/* Actions Section */}
      <HeaderActions
        onSearchPress={navigateToSearch}
        onNotificationsPress={navigateToNotifications}
        notificationCount={3}
      />
    </View>
  );
};

export default Header;
