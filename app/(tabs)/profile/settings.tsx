import { LanguageSelector } from "@/components/profile/LanguageSelector";
import { ThemeSelector } from "@/components/profile/ThemeSelector";
import { useTheme } from "@/hooks/useTheme";
import { logout } from "@/store/slices/authSlice";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  I18nManager,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppDispatch, useAppSelector } from "../../../store/index";

// Enable gesture navigation
export const unstable_settings = {
  gestureEnabled: true,
  gestureDirection: "horizontal",
  animation: "slide_from_right",
};

// Settings Header Component
const SettingsHeader = ({ onBack }: { onBack: () => void }) => {
  const { colors } = useTheme();
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar" || I18nManager.isRTL;

  return (
    <View
      style={{
        flexDirection: isRTL ? "row-reverse" : "row",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: colors.background.primary,
        borderBottomWidth: 1,
        borderBottomColor: colors.border.secondary,
      }}
    >
      <TouchableOpacity
        onPress={onBack}
        style={{
          width: 40,
          height: 40,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 20,
          backgroundColor: colors.background.secondary,
        }}
        activeOpacity={0.7}
        hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
      >
        <Ionicons
          name={isRTL ? "arrow-forward" : "arrow-back"}
          size={22}
          color={colors.text.primary}
        />
      </TouchableOpacity>

      <Text
        style={{
          fontSize: 20,
          fontWeight: "700",
          color: colors.text.primary,
          marginLeft: isRTL ? 0 : 16,
          marginRight: isRTL ? 16 : 0,
          textAlign: isRTL ? "right" : "left",
          writingDirection: isRTL ? "rtl" : "ltr",
        }}
      >
        {t("settings.title")}
      </Text>
    </View>
  );
};

// Setting Card Component
const SettingCard = ({
  title,
  icon,
  onPress,
  rightElement,
  showChevron = true,
  danger = false,
}: {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  showChevron?: boolean;
  danger?: boolean;
}) => {
  const { colors } = useTheme();
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar" || I18nManager.isRTL;

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        flexDirection: isRTL ? "row-reverse" : "row",
        alignItems: "center",
        paddingVertical: 18,
        paddingHorizontal: 20,
        backgroundColor: danger
          ? colors.status.error + "08"
          : colors.background.secondary,
        marginHorizontal: 20,
        marginVertical: 4,
        borderRadius: 18,
        borderWidth: danger ? 1 : 0,
        borderColor: danger ? colors.status.error + "20" : "transparent",
        shadowColor: colors.text.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 2,
      }}
      activeOpacity={0.7}
      disabled={!onPress && !rightElement}
    >
      <View
        style={{
          width: 46,
          height: 46,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 14,
          backgroundColor: danger ? colors.status.error : colors.brand.primary,
        }}
      >
        <Ionicons name={icon} size={22} color={colors.text.inverse} />
      </View>

      <Text
        style={{
          flex: 1,
          fontSize: 17,
          fontWeight: "600",
          color: danger ? colors.status.error : colors.text.primary,
          marginLeft: isRTL ? 0 : 16,
          marginRight: isRTL ? 16 : 0,
          textAlign: isRTL ? "right" : "left",
          writingDirection: isRTL ? "rtl" : "ltr",
        }}
      >
        {title}
      </Text>

      <View
        style={{
          marginLeft: isRTL ? 0 : 8,
          marginRight: isRTL ? 8 : 0,
        }}
      >
        {rightElement ||
          (showChevron && (
            <Ionicons
              name={isRTL ? "chevron-back" : "chevron-forward"}
              size={20}
              color={colors.text.tertiary}
            />
          ))}
      </View>
    </TouchableOpacity>
  );
};

// About Modal Component
const AboutModal = ({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) => {
  const { colors } = useTheme();
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar" || I18nManager.isRTL;

  if (!visible) return null;

  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <View
        style={{
          margin: 20,
          backgroundColor: colors.background.primary,
          borderRadius: 24,
          padding: 24,
          maxHeight: "70%",
          width: "90%",
        }}
      >
        <View style={{ alignItems: "center", marginBottom: 20 }}>
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 20,
              backgroundColor: colors.brand.primary,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 16,
            }}
          >
            <Ionicons
              name="information"
              size={40}
              color={colors.text.inverse}
            />
          </View>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "bold",
              color: colors.text.primary,
              textAlign: "center",
              writingDirection: isRTL ? "rtl" : "ltr",
            }}
          >
            {t("settings.about.title")}
          </Text>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <Text
            style={{
              fontSize: 16,
              lineHeight: 24,
              color: colors.text.secondary,
              textAlign: "center",
              marginBottom: 20,
              writingDirection: isRTL ? "rtl" : "ltr",
            }}
          >
            {t("settings.about.description")}
          </Text>

          <View style={{ alignItems: "center" }}>
            <Text
              style={{
                fontSize: 14,
                color: colors.text.tertiary,
                marginBottom: 4,
                textAlign: "center",
                writingDirection: isRTL ? "rtl" : "ltr",
              }}
            >
              {t("settings.about.version", { version: "1.0.0" })}
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: colors.text.tertiary,
                textAlign: "center",
                writingDirection: isRTL ? "rtl" : "ltr",
              }}
            >
              {t("settings.about.copyright")}
            </Text>
          </View>
        </ScrollView>

        <TouchableOpacity
          onPress={onClose}
          style={{
            marginTop: 20,
            paddingVertical: 16,
            borderRadius: 16,
            backgroundColor: colors.brand.primary,
            alignItems: "center",
          }}
          activeOpacity={0.8}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: colors.text.inverse,
              writingDirection: isRTL ? "rtl" : "ltr",
            }}
          >
            {t("settings.actions.close")}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Main Settings Screen
export default function SettingsScreen() {
  const { colors } = useTheme();
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const isAuthenticated = !!user;
  const isRTL = i18n.language === "ar" || I18nManager.isRTL;

  const [showAbout, setShowAbout] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const handleBack = () => {
    router.replace("/(tabs)/profile");
  };

  const handleLogout = () => {
    Alert.alert(t("settings.logout.title"), t("settings.logout.confirm"), [
      { text: t("settings.actions.cancel"), style: "cancel" },
      {
        text: t("settings.logout.button"),
        style: "destructive",
        onPress: async () => {
          try {
            dispatch(logout());
            router.replace("/auth/welcome");
          } catch (error) {
            console.error("Logout error:", error);
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.background.primary,
      }}
      edges={["top"]}
    >
      <SettingsHeader onBack={handleBack} />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingVertical: 20,
          paddingBottom: Platform.OS === "ios" ? 100 : 80,
        }}
        showsVerticalScrollIndicator={false}
        bounces={true}
        scrollsToTop={false}
      >
        {/* Theme & Language */}
        <View style={{ marginHorizontal: 20, marginBottom: 12 }}>
          <ThemeSelector />
        </View>

        <View style={{ marginHorizontal: 20, marginBottom: 20 }}>
          <LanguageSelector />
        </View>

        {/* Account & Security */}
        <SettingCard
          title={t("settings.account.password.title")}
          icon="lock-closed"
          onPress={() => router.push("/profile/settings/change-password")}
        />

        <SettingCard
          title={t("settings.privacy.title")}
          icon="shield-checkmark"
          onPress={() => router.push("/profile/settings/privacy")}
        />

        <SettingCard
          title={t("settings.payment.title")}
          icon="card"
          onPress={() => router.push("/profile/settings/payments")}
        />

        {/* Preferences - Updated Notifications */}
        <SettingCard
          title={t("settings.notifications.title")}
          icon="notifications"
          onPress={() => router.push("/profile/settings/notifications")}
        />

        {/* Support */}
        <SettingCard
          title={t("settings.help.title")}
          icon="help-circle"
          onPress={() => router.push("/profile/settings/support")}
        />

        <SettingCard
          title={t("settings.help.about.title")}
          icon="information-circle"
          onPress={() => setShowAbout(true)}
        />

        {/* Logout */}
        {isAuthenticated && (
          <SettingCard
            title={t("settings.logout.button")}
            icon="log-out"
            onPress={handleLogout}
            danger={true}
            showChevron={false}
          />
        )}

        {/* Copyright Footer */}
        <View
          style={{
            alignItems: "center",
            paddingVertical: 30,
            paddingHorizontal: 20,
          }}
        >
          <View
            style={{
              width: 60,
              height: 60,
              borderRadius: 16,
              backgroundColor: colors.brand.primary + "15",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: -5,
            }}
          >
            <Ionicons name="fitness" size={28} color={colors.brand.primary} />
          </View>

          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: colors.text.primary,
              marginBottom: 6,
              writingDirection: "ltr",
            }}
          >
            SportyZone
          </Text>

          <Text
            style={{
              fontSize: 13,
              color: colors.text.tertiary,
              textAlign: "center",
              lineHeight: 18,
              writingDirection: "ltr",
            }}
          >
            Version 1.0.0
          </Text>

          <Text
            style={{
              fontSize: 13,
              color: colors.text.tertiary,
              textAlign: "center",
              marginTop: 8,
              fontWeight: "500",
              writingDirection: "ltr",
            }}
          >
            © 2024 Your App Name. All rights reserved.
          </Text>
        </View>
      </ScrollView>

      <AboutModal visible={showAbout} onClose={() => setShowAbout(false)} />
    </SafeAreaView>
  );
}
