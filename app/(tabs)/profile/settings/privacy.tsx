import { useLanguage } from "@/contexts/LanguageContext";
import { PrivacyService } from "@/firebase/privacyService";
import { useTheme } from "@/hooks/useTheme";
import { useAppSelector } from "@/store";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  Modal,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Legal Modal Component
const LegalModal = ({
  visible,
  onClose,
  title,
  content,
}: {
  visible: boolean;
  onClose: () => void;
  title: string;
  content: string;
}) => {
  const { colors } = useTheme();
  const { isRTL } = useLanguage();

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView
        style={{ flex: 1, backgroundColor: colors.background.primary }}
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
            onPress={onClose}
            style={{
              width: 40,
              height: 40,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 20,
              backgroundColor: colors.background.secondary,
            }}
          >
            <Ionicons name="close" size={22} color={colors.text.primary} />
          </TouchableOpacity>

          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              color: colors.text.primary,
              marginLeft: isRTL ? 0 : 16,
              marginRight: isRTL ? 16 : 0,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {title}
          </Text>
        </View>

        {/* Content */}
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
          <Text
            style={{
              fontSize: 14,
              lineHeight: 22,
              color: colors.text.secondary,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {content}
          </Text>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

// Privacy Setting Item Component
const PrivacyItem = ({
  title,
  description,
  value,
  onValueChange,
  icon,
  type = "toggle",
  onPress,
  loading = false,
}: {
  title: string;
  description: string;
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  icon: keyof typeof Ionicons.glyphMap;
  type?: "toggle" | "navigation";
  onPress?: () => void;
  loading?: boolean;
}) => {
  const { colors } = useTheme();
  const { isRTL } = useLanguage();

  return (
    <TouchableOpacity
      onPress={type === "navigation" ? onPress : undefined}
      disabled={type === "toggle" || loading}
      style={{
        backgroundColor: colors.background.secondary,
        borderRadius: 16,
        padding: 20,
        marginBottom: 12,
        flexDirection: isRTL ? "row-reverse" : "row",
        alignItems: "center",
        opacity: loading ? 0.7 : 1,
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
        <>
          {loading ? (
            <ActivityIndicator
              size="small"
              color={colors.brand.primary}
              style={{ marginRight: isRTL ? 8 : 0, marginLeft: isRTL ? 0 : 8 }}
            />
          ) : (
            <Switch
              value={value}
              onValueChange={onValueChange}
              trackColor={{
                false: colors.background.tertiary,
                true: colors.brand.primary + "40",
              }}
              thumbColor={value ? colors.brand.primary : colors.text.secondary}
              ios_backgroundColor={colors.background.tertiary}
              style={{ marginRight: isRTL ? 8 : 0, marginLeft: isRTL ? 0 : 8 }}
            />
          )}
        </>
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

// Section Header Component
const SectionHeader = ({ title }: { title: string }) => {
  const { colors } = useTheme();
  const { isRTL } = useLanguage();

  return (
    <Text
      style={{
        fontSize: 18,
        fontWeight: "700",
        color: colors.text.primary,
        marginBottom: 16,
        marginTop: 24,
        marginLeft: isRTL ? 4 : 4,
        marginRight: isRTL ? 4 : 0,
        textAlign: isRTL ? "right" : "left",
      }}
    >
      {title}
    </Text>
  );
};

export default function PrivacySettingsScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const user = useAppSelector((state) => state.auth.user);

  const [settings, setSettings] = useState({
    profileVisibility: "friends" as "public" | "friends" | "private",
    locationSharing: false,
    activityStatus: true,
    contactDiscovery: true,
  });

  const [updateLoading, setUpdateLoading] = useState<string | null>(null);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const updateSetting = async (key: keyof typeof settings, value: any) => {
    if (!user?.uid) return;

    try {
      setUpdateLoading(key);

      // Update local state immediately
      setSettings((prev) => ({ ...prev, [key]: value }));

      // Update in Firebase (async, don't wait)
      PrivacyService.updatePrivacySettings(user.uid, { [key]: value }).catch(
        (error) => {
          console.error("Background update failed:", error);
        }
      );

      // Handle specific settings
      if (key === "contactDiscovery") {
        if (value) {
          PrivacyService.enableContactDiscovery(user.uid);
        } else {
          PrivacyService.disableContactDiscovery(user.uid);
        }
      }

      if (key === "locationSharing") {
        if (value) {
          PrivacyService.startLocationSharing(user.uid);
        } else {
          PrivacyService.stopLocationSharing(user.uid);
        }
      }

      if (key === "activityStatus") {
        PrivacyService.updateActivityStatus(user.uid, value);
      }
    } catch (error) {
      console.error("Error updating setting:", error);
      // Revert local state
      setSettings((prev) => ({ ...prev, [key]: !value }));
      Alert.alert(
        t("settings.privacy.errors.updateFailed.title"),
        t("settings.privacy.errors.updateFailed.message")
      );
    } finally {
      setUpdateLoading(null);
    }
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
          {t("settings.privacy.title")}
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
        {/* Location & Activity */}
        <SectionHeader title={t("settings.privacy.location.title")} />

        <PrivacyItem
          title={t("settings.privacy.location.locationSharing.title")}
          description={t(
            "settings.privacy.location.locationSharing.description"
          )}
          icon="location-outline"
          value={settings.locationSharing}
          onValueChange={(value) => updateSetting("locationSharing", value)}
          loading={updateLoading === "locationSharing"}
        />

        <PrivacyItem
          title={t("settings.privacy.location.activityStatus.title")}
          description={t(
            "settings.privacy.location.activityStatus.description"
          )}
          icon="pulse-outline"
          value={settings.activityStatus}
          onValueChange={(value) => updateSetting("activityStatus", value)}
          loading={updateLoading === "activityStatus"}
        />

        {/* Contact & Discovery */}
        <SectionHeader title={t("settings.privacy.contact.title")} />

        <PrivacyItem
          title={t("settings.privacy.contact.contactDiscovery.title")}
          description={t(
            "settings.privacy.contact.contactDiscovery.description"
          )}
          icon="people-outline"
          value={settings.contactDiscovery}
          onValueChange={(value) => updateSetting("contactDiscovery", value)}
          loading={updateLoading === "contactDiscovery"}
        />

        {/* Legal */}
        <SectionHeader title={t("settings.privacy.legal.title")} />

        <PrivacyItem
          title={t("settings.privacy.legal.privacyPolicy.title")}
          description={t("settings.privacy.legal.privacyPolicy.description")}
          icon="document-text-outline"
          type="navigation"
          onPress={() => setShowPrivacyPolicy(true)}
        />

        <PrivacyItem
          title={t("settings.privacy.legal.termsOfService.title")}
          description={t("settings.privacy.legal.termsOfService.description")}
          icon="document"
          type="navigation"
          onPress={() => setShowTerms(true)}
        />
      </ScrollView>

      {/* Privacy Policy Modal */}
      <LegalModal
        visible={showPrivacyPolicy}
        onClose={() => setShowPrivacyPolicy(false)}
        title={t("settings.privacy.legal.privacyPolicy.title")}
        content={t("settings.privacy.legal.privacyPolicy.content")}
      />

      {/* Terms of Service Modal */}
      <LegalModal
        visible={showTerms}
        onClose={() => setShowTerms(false)}
        title={t("settings.privacy.legal.termsOfService.title")}
        content={t("settings.privacy.legal.termsOfService.content")}
      />
    </SafeAreaView>
  );
}
