// components/profile/edit-profile/EditProfileHeader.tsx - IMPROVED UX
import { useTheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  Animated,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface EditProfileHeaderProps {
  hasChanges: boolean;
  isUpdating: boolean;
  onSave: () => void;
  onCancel: () => void;
  hasErrors?: boolean;
  errorCount?: number; // Optional: show specific error count
  validationStatus?: "valid" | "invalid" | "pending"; // Better status tracking
}

export const EditProfileHeader: React.FC<EditProfileHeaderProps> = ({
  hasChanges,
  isUpdating,
  onSave,
  onCancel,
  hasErrors = false,
  errorCount = 0,
  validationStatus = "valid",
}) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  // Enhanced animations
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.9));
  const [pulseAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    // Smooth entrance
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Subtle pulse animation for save button when ready
  useEffect(() => {
    if (hasChanges && !hasErrors && !isUpdating) {
      const pulse = Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]);

      Animated.loop(pulse, { iterations: 3 }).start();
    }
  }, [hasChanges, hasErrors, isUpdating]);

  const handleCancel = () => {
    if (hasChanges) {
      Alert.alert(
        t("profile.form.cancel", "Discard Changes?"),
        t(
          "profile.form.cancelMessage",
          "You have unsaved changes. Are you sure you want to go back?"
        ),
        [
          {
            text: t("profile.form.keepEditing", "Keep Editing"),
            style: "cancel",
          },
          {
            text: t("profile.form.discard", "Discard"),
            style: "destructive",
            onPress: () => router.push("/(tabs)/profile"),
          },
        ]
      );
    } else {
      router.push("/(tabs)/profile");
    }
  };

  // Enhanced save button logic
  const getSaveButtonConfig = () => {
    if (isUpdating) {
      return {
        text: t("profile.form.saving", "Saving..."),
        disabled: true,
        backgroundColor: colors.brand.primary,
        textColor: colors.text.inverse,
        borderColor: "transparent",
        showSpinner: true,
      };
    }

    if (!hasChanges) {
      return {
        text: t("profile.form.save", "Save"),
        disabled: true,
        backgroundColor: colors.background.secondary,
        textColor: colors.text.secondary,
        borderColor: colors.border.primary,
        showSpinner: false,
      };
    }

    if (hasErrors) {
      return {
        text: t("profile.form.saveWhenReady", "Save"),
        disabled: true,
        backgroundColor: colors.background.secondary,
        textColor: colors.text.secondary,
        borderColor: colors.border.primary,
        showSpinner: false,
      };
    }

    return {
      text: t("profile.form.save", "Save"),
      disabled: false,
      backgroundColor: colors.brand.primary,
      textColor: colors.text.inverse,
      borderColor: "transparent",
      showSpinner: false,
    };
  };

  const saveConfig = getSaveButtonConfig();

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ scale: scaleAnim }],
        backgroundColor: colors.background.primary,
        borderBottomWidth: 1,
        borderBottomColor: colors.border.secondary,
        shadowColor: colors.text.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 20,
          paddingVertical: 16,
          paddingTop: Math.max(insets.top + 16, 20),
        }}
      >
        {/* Back Button */}
        <TouchableOpacity
          onPress={handleCancel}
          style={{
            width: 44,
            height: 44,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 22,
            backgroundColor: colors.background.secondary,
            borderWidth: 1,
            borderColor: colors.border.primary,
          }}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={20} color={colors.text.primary} />
        </TouchableOpacity>

        {/* Title & Status */}
        <View style={{ flex: 1, alignItems: "center", marginHorizontal: 16 }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: colors.text.primary,
              letterSpacing: 0.5,
            }}
          >
            {t("profile.settings.editProfile.title", "Edit Profile")}
          </Text>

          {/* Improved Status Indicators */}
          {hasChanges && !isUpdating && (
            <View style={{ marginTop: 6, alignItems: "center" }}>
              {!hasErrors ? (
                // Positive indicator when changes are ready to save
                <View
                  style={{
                    paddingHorizontal: 10,
                    paddingVertical: 3,
                    backgroundColor: colors.status.success + "15",
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: colors.status.success + "30",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <Ionicons
                    name="checkmark-circle"
                    size={12}
                    color={colors.status.success}
                  />
                  <Text
                    style={{
                      fontSize: 11,
                      color: colors.status.success,
                      fontWeight: "600",
                      letterSpacing: 0.3,
                    }}
                  >
                    {t("profile.form.readyToSave", "Ready to save")}
                  </Text>
                </View>
              ) : (
                // Gentle indicator when there are validation issues
                <View
                  style={{
                    paddingHorizontal: 10,
                    paddingVertical: 3,
                    backgroundColor: colors.status.warning + "15",
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: colors.status.warning + "30",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <Ionicons
                    name="information-circle"
                    size={12}
                    color={colors.status.warning}
                  />
                  <Text
                    style={{
                      fontSize: 11,
                      color: colors.status.warning,
                      fontWeight: "600",
                      letterSpacing: 0.3,
                    }}
                  >
                    {errorCount > 1
                      ? t("profile.form.checkFields", "Check a few fields")
                      : t("profile.form.checkField", "Check one field")}
                  </Text>
                </View>
              )}
            </View>
          )}
        </View>

        {/* Enhanced Save Button */}
        <Animated.View
          style={{
            transform: [{ scale: pulseAnim }],
          }}
        >
          <TouchableOpacity
            onPress={onSave}
            disabled={saveConfig.disabled}
            style={{
              paddingHorizontal: 20,
              paddingVertical: 12,
              borderRadius: 22,
              minWidth: 80,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: saveConfig.backgroundColor,
              borderWidth: saveConfig.borderColor === "transparent" ? 0 : 1,
              borderColor: saveConfig.borderColor,
              shadowColor: saveConfig.backgroundColor,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: saveConfig.disabled ? 0 : 0.3,
              shadowRadius: 8,
              elevation: saveConfig.disabled ? 2 : 4,
              opacity: saveConfig.disabled ? 0.6 : 1,
            }}
            activeOpacity={0.8}
          >
            {saveConfig.showSpinner ? (
              <ActivityIndicator size="small" color={saveConfig.textColor} />
            ) : (
              <Text
                style={{
                  fontWeight: "700",
                  fontSize: 14,
                  letterSpacing: 0.5,
                  color: saveConfig.textColor,
                }}
              >
                {saveConfig.text}
              </Text>
            )}
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* Enhanced Progress Bar */}
      {isUpdating && (
        <View
          style={{
            height: 3,
            backgroundColor: colors.border.secondary,
            overflow: "hidden",
          }}
        >
          <Animated.View
            style={{
              height: "100%",
              backgroundColor: colors.brand.primary,
              width: "100%",
            }}
          />
        </View>
      )}
    </Animated.View>
  );
};
