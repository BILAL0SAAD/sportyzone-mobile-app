import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  Linking,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Notification preferences interface
interface NotificationSettings {
  bookingReminders: boolean;
  bookingReminderTime: number;
  bookingConfirmations: boolean;
  bookingCancellations: boolean;
  bookingUpdates: boolean;
  friendRequests: boolean;
  friendActivity: boolean;
  gameInvitations: boolean;
  teamInvitations: boolean;
  directMessages: boolean;
  groupMessages: boolean;
  emailNotifications: boolean;
  appUpdates: boolean;
  securityAlerts: boolean;
}

// Notification Item Component
const NotificationItem = ({
  title,
  description,
  value,
  onValueChange,
  icon,
  type = "toggle",
  onPress,
  disabled = false,
}: {
  title: string;
  description: string;
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  icon: keyof typeof Ionicons.glyphMap;
  type?: "toggle" | "navigation";
  onPress?: () => void;
  disabled?: boolean;
}) => {
  const { colors } = useTheme();
  const { isRTL } = useLanguage();

  return (
    <TouchableOpacity
      onPress={type === "navigation" ? onPress : undefined}
      disabled={type === "toggle" || disabled}
      style={{
        backgroundColor: colors.background.secondary,
        borderRadius: 16,
        padding: 20,
        marginBottom: 12,
        flexDirection: isRTL ? "row-reverse" : "row",
        alignItems: "center",
        opacity: disabled ? 0.5 : 1,
      }}
      activeOpacity={type === "navigation" ? 0.7 : 1}
    >
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          backgroundColor: colors.brand.primary + "15",
          alignItems: "center",
          justifyContent: "center",
          marginRight: isRTL ? 0 : 16,
          marginLeft: isRTL ? 16 : 0,
        }}
      >
        <Ionicons name={icon} size={20} color={colors.brand.primary} />
      </View>

      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: colors.text.primary,
            marginBottom: 4,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: colors.text.secondary,
            lineHeight: 18,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {description}
        </Text>
      </View>

      {type === "toggle" && (
        <Switch
          value={value}
          onValueChange={onValueChange}
          disabled={disabled}
          trackColor={{
            false: colors.background.tertiary,
            true: colors.brand.primary + "40",
          }}
          thumbColor={value ? colors.brand.primary : colors.text.secondary}
          ios_backgroundColor={colors.background.tertiary}
          style={{ marginRight: isRTL ? 8 : 0, marginLeft: isRTL ? 0 : 8 }}
        />
      )}

      {type === "navigation" && (
        <Ionicons
          name={isRTL ? "chevron-back" : "chevron-forward"}
          size={20}
          color={colors.text.tertiary}
        />
      )}
    </TouchableOpacity>
  );
};

// Reminder Time Selector
const ReminderTimeSelector = ({
  value,
  onValueChange,
  disabled,
}: {
  value: number;
  onValueChange: (value: number) => void;
  disabled: boolean;
}) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  const timeOptions = [
    { value: 15, key: "15" },
    { value: 30, key: "30" },
    { value: 60, key: "60" },
    { value: 120, key: "120" },
    { value: 1440, key: "1440" },
  ];

  return (
    <View
      style={{
        backgroundColor: colors.background.secondary,
        borderRadius: 16,
        padding: 20,
        marginBottom: 12,
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            backgroundColor: colors.brand.primary + "15",
            alignItems: "center",
            justifyContent: "center",
            marginRight: isRTL ? 0 : 16,
            marginLeft: isRTL ? 16 : 0,
          }}
        >
          <Ionicons
            name="alarm-outline"
            size={20}
            color={colors.brand.primary}
          />
        </View>
        <View>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: colors.text.primary,
              marginBottom: 4,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {t("settings.notifications.booking.reminderTime.title")}
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: colors.text.secondary,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {t("settings.notifications.booking.reminderTime.description")}
          </Text>
        </View>
      </View>

      {timeOptions.map((option) => (
        <TouchableOpacity
          key={option.value}
          onPress={() => !disabled && onValueChange(option.value)}
          disabled={disabled}
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            paddingVertical: 12,
            paddingHorizontal: 16,
            borderRadius: 12,
            backgroundColor:
              value === option.value
                ? colors.brand.primary + "10"
                : "transparent",
            marginBottom: 8,
          }}
        >
          <View
            style={{
              width: 20,
              height: 20,
              borderRadius: 10,
              borderWidth: 2,
              borderColor:
                value === option.value
                  ? colors.brand.primary
                  : colors.border.primary,
              backgroundColor:
                value === option.value ? colors.brand.primary : "transparent",
              alignItems: "center",
              justifyContent: "center",
              marginRight: isRTL ? 0 : 12,
              marginLeft: isRTL ? 12 : 0,
            }}
          >
            {value === option.value && (
              <Ionicons name="checkmark" size={12} color="white" />
            )}
          </View>
          <Text
            style={{
              fontSize: 14,
              fontWeight: value === option.value ? "600" : "400",
              color:
                value === option.value
                  ? colors.brand.primary
                  : colors.text.primary,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {t(
              `settings.notifications.booking.reminderTime.options.${option.key}`
            )}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

// Section Header Component
const SectionHeader = ({
  title,
  description,
}: {
  title: string;
  description?: string;
}) => {
  const { colors } = useTheme();
  const { isRTL } = useLanguage();

  return (
    <View
      style={{
        marginBottom: 16,
        marginTop: 24,
        marginLeft: isRTL ? 4 : 4,
        marginRight: isRTL ? 4 : 0,
      }}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          color: colors.text.primary,
          marginBottom: description ? 4 : 0,
          textAlign: isRTL ? "right" : "left",
        }}
      >
        {title}
      </Text>
      {description && (
        <Text
          style={{
            fontSize: 14,
            color: colors.text.secondary,
            lineHeight: 18,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {description}
        </Text>
      )}
    </View>
  );
};

export default function NotificationSettingsScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  const [masterNotifications, setMasterNotifications] = useState(true);
  const [settings, setSettings] = useState<NotificationSettings>({
    bookingReminders: true,
    bookingReminderTime: 60,
    bookingConfirmations: true,
    bookingCancellations: true,
    bookingUpdates: true,
    friendRequests: true,
    friendActivity: false,
    gameInvitations: true,
    teamInvitations: true,
    directMessages: true,
    groupMessages: true,
    emailNotifications: false,
    appUpdates: true,
    securityAlerts: true,
  });

  const updateSetting = (key: keyof NotificationSettings, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    console.log(`Updated ${key} to ${value}`);
  };

  const handleMasterToggle = (value: boolean) => {
    setMasterNotifications(value);
    if (!value) {
      Alert.alert(
        t("settings.notifications.alerts.disableNotifications.title"),
        t("settings.notifications.alerts.disableNotifications.message")
      );
    } else {
      Alert.alert(
        t("settings.notifications.alerts.enableNotifications.title"),
        t("settings.notifications.alerts.enableNotifications.message"),
        [
          {
            text: t("settings.notifications.alerts.enableNotifications.cancel"),
            style: "cancel",
          },
          {
            text: t(
              "settings.notifications.alerts.enableNotifications.openSettings"
            ),
            onPress: () => {
              Linking.openSettings().catch(() => {
                Alert.alert(
                  t("settings.notifications.alerts.settingsError.title"),
                  t("settings.notifications.alerts.settingsError.message")
                );
              });
            },
          },
        ]
      );
    }
  };

  const handleTestNotification = () => {
    if (!masterNotifications) {
      Alert.alert(
        t("settings.notifications.testNotification.alertTitle"),
        t("settings.notifications.testNotification.disabledMessage")
      );
      return;
    }

    Alert.alert(
      t("settings.notifications.testNotification.alertTitle"),
      t("settings.notifications.testNotification.alertMessage"),
      [
        { text: t("settings.notifications.testNotification.alertDismiss") },
        {
          text: t("settings.notifications.testNotification.alertViewBooking"),
          onPress: () => console.log("Navigate to booking"),
        },
      ]
    );
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.background.primary,
      }}
      edges={["top"]}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          paddingHorizontal: 20,
          paddingVertical: 16,
          borderBottomWidth: 1,
          borderBottomColor: colors.border.secondary,
        }}
      >
        <TouchableOpacity
          onPress={handleBack}
          style={{
            width: 40,
            height: 40,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 20,
            backgroundColor: colors.background.secondary,
          }}
          activeOpacity={0.7}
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
          }}
        >
          {t("settings.notifications.title")}
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Master Toggle */}
        <NotificationItem
          title={t("settings.notifications.masterNotifications.title")}
          description={t(
            "settings.notifications.masterNotifications.description"
          )}
          icon="notifications"
          value={masterNotifications}
          onValueChange={handleMasterToggle}
        />

        {/* Test Notification */}
        <NotificationItem
          title={t("settings.notifications.testNotification.title")}
          description={t("settings.notifications.testNotification.description")}
          icon="flash"
          type="navigation"
          onPress={handleTestNotification}
          disabled={!masterNotifications}
        />

        {/* Booking Notifications */}
        <SectionHeader
          title={t("settings.notifications.booking.title")}
          description={t("settings.notifications.booking.description")}
        />

        <NotificationItem
          title={t("settings.notifications.booking.reminders.title")}
          description={t(
            "settings.notifications.booking.reminders.description"
          )}
          icon="alarm"
          value={settings.bookingReminders}
          onValueChange={(value) => updateSetting("bookingReminders", value)}
          disabled={!masterNotifications}
        />

        {settings.bookingReminders && (
          <ReminderTimeSelector
            value={settings.bookingReminderTime}
            onValueChange={(value) =>
              updateSetting("bookingReminderTime", value)
            }
            disabled={!masterNotifications}
          />
        )}

        <NotificationItem
          title={t("settings.notifications.booking.confirmations.title")}
          description={t(
            "settings.notifications.booking.confirmations.description"
          )}
          icon="checkmark-circle"
          value={settings.bookingConfirmations}
          onValueChange={(value) =>
            updateSetting("bookingConfirmations", value)
          }
          disabled={!masterNotifications}
        />

        <NotificationItem
          title={t("settings.notifications.booking.updates.title")}
          description={t("settings.notifications.booking.updates.description")}
          icon="information-circle"
          value={settings.bookingUpdates}
          onValueChange={(value) => updateSetting("bookingUpdates", value)}
          disabled={!masterNotifications}
        />

        <NotificationItem
          title={t("settings.notifications.booking.cancellations.title")}
          description={t(
            "settings.notifications.booking.cancellations.description"
          )}
          icon="close-circle"
          value={settings.bookingCancellations}
          onValueChange={(value) =>
            updateSetting("bookingCancellations", value)
          }
          disabled={!masterNotifications}
        />

        {/* Social Notifications */}
        <SectionHeader
          title={t("settings.notifications.social.title")}
          description={t("settings.notifications.social.description")}
        />

        <NotificationItem
          title={t("settings.notifications.social.friendRequests.title")}
          description={t(
            "settings.notifications.social.friendRequests.description"
          )}
          icon="people"
          value={settings.friendRequests}
          onValueChange={(value) => updateSetting("friendRequests", value)}
          disabled={!masterNotifications}
        />

        <NotificationItem
          title={t("settings.notifications.social.gameInvitations.title")}
          description={t(
            "settings.notifications.social.gameInvitations.description"
          )}
          icon="football"
          value={settings.gameInvitations}
          onValueChange={(value) => updateSetting("gameInvitations", value)}
          disabled={!masterNotifications}
        />

        <NotificationItem
          title={t("settings.notifications.social.teamInvitations.title")}
          description={t(
            "settings.notifications.social.teamInvitations.description"
          )}
          icon="shield"
          value={settings.teamInvitations}
          onValueChange={(value) => updateSetting("teamInvitations", value)}
          disabled={!masterNotifications}
        />

        <NotificationItem
          title={t("settings.notifications.social.friendActivity.title")}
          description={t(
            "settings.notifications.social.friendActivity.description"
          )}
          icon="pulse"
          value={settings.friendActivity}
          onValueChange={(value) => updateSetting("friendActivity", value)}
          disabled={!masterNotifications}
        />

        {/* Communication */}
        <SectionHeader
          title={t("settings.notifications.messages.title")}
          description={t("settings.notifications.messages.description")}
        />

        <NotificationItem
          title={t("settings.notifications.messages.directMessages.title")}
          description={t(
            "settings.notifications.messages.directMessages.description"
          )}
          icon="chatbubble"
          value={settings.directMessages}
          onValueChange={(value) => updateSetting("directMessages", value)}
          disabled={!masterNotifications}
        />

        <NotificationItem
          title={t("settings.notifications.messages.groupMessages.title")}
          description={t(
            "settings.notifications.messages.groupMessages.description"
          )}
          icon="chatbubbles"
          value={settings.groupMessages}
          onValueChange={(value) => updateSetting("groupMessages", value)}
          disabled={!masterNotifications}
        />

        <NotificationItem
          title={t("settings.notifications.messages.emailNotifications.title")}
          description={t(
            "settings.notifications.messages.emailNotifications.description"
          )}
          icon="mail"
          value={settings.emailNotifications}
          onValueChange={(value) => updateSetting("emailNotifications", value)}
        />

        {/* System */}
        <SectionHeader
          title={t("settings.notifications.system.title")}
          description={t("settings.notifications.system.description")}
        />

        <NotificationItem
          title={t("settings.notifications.system.securityAlerts.title")}
          description={t(
            "settings.notifications.system.securityAlerts.description"
          )}
          icon="shield-checkmark"
          value={settings.securityAlerts}
          onValueChange={(value) => updateSetting("securityAlerts", value)}
          disabled={!masterNotifications}
        />

        <NotificationItem
          title={t("settings.notifications.system.appUpdates.title")}
          description={t(
            "settings.notifications.system.appUpdates.description"
          )}
          icon="download"
          value={settings.appUpdates}
          onValueChange={(value) => updateSetting("appUpdates", value)}
          disabled={!masterNotifications}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
