import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { useLanguage } from "../../../../contexts/LanguageContext";
import { useTheme } from "../../../../hooks/useTheme";
import { AppDispatch, RootState } from "../../../../store";
import { changeUserPassword } from "../../../../store/slices/profileSlice";

// Enhanced password strength component
const PasswordStrengthMeter = ({ password, theme, t }: any) => {
  const [animatedWidth] = useState(new Animated.Value(0));

  const getPasswordStrength = (password: string) => {
    let score = 0;

    if (password.length >= 8) score += 25;
    if (password.length >= 12) score += 10;
    if (/[A-Z]/.test(password)) score += 25;
    if (/[a-z]/.test(password)) score += 25;
    if (/[0-9]/.test(password)) score += 25;

    const uniqueChars = new Set(password.toLowerCase()).size;
    if (uniqueChars >= 8) score += 10;

    if (/(.)\1{2,}/.test(password)) score -= 15;
    if (/123|abc|qwerty|password/i.test(password)) score -= 20;

    let level, color, label;
    if (score < 50) {
      level = 1;
      color = theme.colors.status.error;
      label = t("settings.validation.passwordWeak");
    } else if (score < 75) {
      level = 2;
      color = theme.colors.status.warning;
      label = t("settings.validation.passwordMedium");
    } else if (score < 90) {
      level = 3;
      color = theme.colors.brand.primary;
      label = t("settings.validation.passwordGood");
    } else {
      level = 4;
      color = theme.colors.status.success;
      label = t("settings.validation.passwordStrong");
    }

    return { level, score, color, label };
  };

  const strengthData = getPasswordStrength(password);

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: strengthData.score,
      duration: 600,
      useNativeDriver: false,
    }).start();
  }, [password]);

  if (!password) return null;

  return (
    <View style={{ marginTop: 12 }}>
      <View
        style={{
          height: 6,
          backgroundColor: theme.colors.border.secondary,
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <Animated.View
          style={{
            height: "100%",
            backgroundColor: strengthData.color,
            borderRadius: 3,
            width: animatedWidth.interpolate({
              inputRange: [0, 100],
              outputRange: ["0%", "100%"],
              extrapolate: "clamp",
            }),
          }}
        />
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 8,
        }}
      >
        <Text
          style={{ fontSize: 13, color: strengthData.color, fontWeight: "600" }}
        >
          {strengthData.label}
        </Text>
        <Text
          style={{
            fontSize: 12,
            color: theme.colors.text.secondary,
            fontWeight: "500",
          }}
        >
          {Math.round(strengthData.score)}%
        </Text>
      </View>
    </View>
  );
};

// Simple input component
const PasswordInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  showPassword,
  onToggleShow,
  error,
  showStrengthIndicator = false,
  showForgotPassword = false,
  onForgotPassword,
  theme,
  isRTL,
  icon,
}: any) => {
  const [isFocused, setIsFocused] = useState(false);
  const { t } = useTranslation();

  return (
    <View style={{ marginBottom: 24 }}>
      {/* Label with optional forgot password link */}
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <Text
          style={{
            fontSize: 15,
            fontWeight: "600",
            color: theme.colors.text.primary,
          }}
        >
          {t(label)}
        </Text>

        {showForgotPassword && (
          <TouchableOpacity onPress={onForgotPassword}>
            <Text
              style={{
                fontSize: 14,
                color: theme.colors.brand.primary,
                fontWeight: "600",
              }}
            >
              {t("settings.account.password.forgotPassword")}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Input Container */}
      <View
        style={{
          backgroundColor: theme.colors.background.card,
          borderWidth: 2,
          borderColor: error
            ? theme.colors.status.error
            : isFocused
            ? theme.colors.brand.primary
            : theme.colors.border.primary,
          borderRadius: 16,
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          paddingHorizontal: 18,
          paddingVertical: 18,
          minHeight: 60,
        }}
      >
        {/* Icon */}
        <View
          style={{
            width: 28,
            height: 28,
            alignItems: "center",
            justifyContent: "center",
            marginRight: isRTL ? 0 : 14,
            marginLeft: isRTL ? 14 : 0,
            backgroundColor: isFocused
              ? theme.colors.brand.primary + "20"
              : theme.colors.interactive.buttonBg,
            borderRadius: 14,
          }}
        >
          <Ionicons
            name={icon}
            size={18}
            color={
              isFocused
                ? theme.colors.brand.primary
                : theme.colors.text.secondary
            }
          />
        </View>

        {/* Input */}
        <TextInput
          style={{
            flex: 1,
            fontSize: 16,
            color: theme.colors.text.primary,
            textAlign: isRTL ? "right" : "left",
            fontWeight: "500",
          }}
          value={value}
          onChangeText={onChangeText}
          placeholder={t(placeholder)}
          placeholderTextColor={theme.colors.text.placeholder}
          secureTextEntry={!showPassword}
          autoCapitalize="none"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />

        {/* Eye toggle */}
        <TouchableOpacity
          onPress={onToggleShow}
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: theme.colors.interactive.buttonBg,
            alignItems: "center",
            justifyContent: "center",
            marginLeft: isRTL ? 0 : 10,
            marginRight: isRTL ? 10 : 0,
          }}
        >
          <Ionicons
            name={showPassword ? "eye-off" : "eye"}
            size={20}
            color={theme.colors.text.secondary}
          />
        </TouchableOpacity>
      </View>

      {/* Password strength indicator */}
      {showStrengthIndicator && (
        <PasswordStrengthMeter password={value} theme={theme} t={t} />
      )}

      {/* Error message */}
      {error && (
        <View
          style={{
            marginTop: 10,
            padding: 14,
            backgroundColor: theme.colors.status.error + "12",
            borderRadius: 12,
            borderLeftWidth: 4,
            borderLeftColor: theme.colors.status.error,
          }}
        >
          <Text
            style={{
              color: theme.colors.status.error,
              fontSize: 14,
              fontWeight: "500",
            }}
          >
            {t(error)}
          </Text>
        </View>
      )}
    </View>
  );
};

export default function ChangePasswordScreen() {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const theme = useTheme();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const { isUpdating, error } = useSelector(
    (state: RootState) => state.profile
  );

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!passwords.currentPassword) {
      errors.currentPassword = "settings.validation.currentPasswordRequired";
    }

    if (!passwords.newPassword) {
      errors.newPassword = "settings.validation.newPasswordRequired";
    } else if (passwords.newPassword.length < 8) {
      errors.newPassword = "settings.validation.passwordMinLength";
    }

    if (!passwords.confirmPassword) {
      errors.confirmPassword = "settings.validation.confirmPasswordRequired";
    } else if (passwords.newPassword !== passwords.confirmPassword) {
      errors.confirmPassword = "settings.validation.passwordsDoNotMatch";
    }

    if (
      passwords.currentPassword === passwords.newPassword &&
      passwords.currentPassword
    ) {
      errors.newPassword = "settings.validation.newPasswordDifferent";
    }

    setLocalErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChangePassword = async () => {
    if (!validateForm()) return;

    try {
      await dispatch(
        changeUserPassword({
          currentPassword: passwords.currentPassword,
          newPassword: passwords.newPassword,
          confirmPassword: passwords.confirmPassword,
        })
      ).unwrap();

      Alert.alert(
        t("settings.account.password.successTitle"),
        t("settings.account.password.successMessage"),
        [{ text: t("settings.actions.ok"), onPress: () => router.back() }]
      );
    } catch (err) {
      // Error handled by Redux
    }
  };

  // Simple navigation to forgot password screen
  const handleForgotPassword = () => {
    router.push("/(tabs)/profile/settings/forgotpassword");
  };

  const requirements = [
    {
      key: "minLength",
      text: t("settings.account.password.requirements.minLength"),
      met: passwords.newPassword.length >= 8,
    },
    {
      key: "uppercase",
      text: t("settings.account.password.requirements.uppercase"),
      met: /[A-Z]/.test(passwords.newPassword),
    },
    {
      key: "lowercase",
      text: t("settings.account.password.requirements.lowercase"),
      met: /[a-z]/.test(passwords.newPassword),
    },
    {
      key: "number",
      text: t("settings.account.password.requirements.number"),
      met: /[0-9]/.test(passwords.newPassword),
    },
  ];

  return (
    <>
      <StatusBar
        barStyle={theme.isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.background.primary}
      />

      <SafeAreaView
        style={{ flex: 1, backgroundColor: theme.colors.background.primary }}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            paddingHorizontal: 20,
            paddingVertical: 18,
            backgroundColor: theme.colors.background.card,
            borderBottomWidth: 1,
            borderBottomColor: theme.colors.border.primary,
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: theme.colors.interactive.buttonBg,
              alignItems: "center",
              justifyContent: "center",
              marginRight: isRTL ? 0 : 16,
              marginLeft: isRTL ? 16 : 0,
            }}
          >
            <Ionicons
              name={isRTL ? "chevron-forward" : "chevron-back"}
              size={22}
              color={theme.colors.text.primary}
            />
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 22,
                fontWeight: "700",
                color: theme.colors.text.primary,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {t("settings.account.password.title")}
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: theme.colors.text.secondary,
                textAlign: isRTL ? "right" : "left",
                marginTop: 3,
              }}
            >
              {t("settings.account.password.description")}
            </Text>
          </View>
        </View>

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingTop: 28,
              paddingBottom: 40,
            }}
            showsVerticalScrollIndicator={false}
          >
            {/* Password Form */}
            <View style={{ marginBottom: 28 }}>
              <PasswordInput
                label="settings.account.password.currentLabel"
                value={passwords.currentPassword}
                onChangeText={(text: string) =>
                  setPasswords({ ...passwords, currentPassword: text })
                }
                placeholder="settings.account.password.currentPlaceholder"
                showPassword={showPasswords.current}
                onToggleShow={() =>
                  setShowPasswords({
                    ...showPasswords,
                    current: !showPasswords.current,
                  })
                }
                error={
                  localErrors.currentPassword ||
                  (error &&
                  (error.includes("current") ||
                    error.includes("incorrect") ||
                    error.includes("wrong") ||
                    error.includes("invalid"))
                    ? error
                    : undefined)
                }
                showForgotPassword={true}
                onForgotPassword={handleForgotPassword}
                theme={theme}
                isRTL={isRTL}
                icon="lock-closed"
              />

              <PasswordInput
                label="settings.account.password.newLabel"
                value={passwords.newPassword}
                onChangeText={(text: string) =>
                  setPasswords({ ...passwords, newPassword: text })
                }
                placeholder="settings.account.password.newPlaceholder"
                showPassword={showPasswords.new}
                onToggleShow={() =>
                  setShowPasswords({
                    ...showPasswords,
                    new: !showPasswords.new,
                  })
                }
                error={localErrors.newPassword}
                showStrengthIndicator
                theme={theme}
                isRTL={isRTL}
                icon="key"
              />

              <PasswordInput
                label="settings.account.password.confirmLabel"
                value={passwords.confirmPassword}
                onChangeText={(text: string) =>
                  setPasswords({ ...passwords, confirmPassword: text })
                }
                placeholder="settings.account.password.confirmPlaceholder"
                showPassword={showPasswords.confirm}
                onToggleShow={() =>
                  setShowPasswords({
                    ...showPasswords,
                    confirm: !showPasswords.confirm,
                  })
                }
                error={localErrors.confirmPassword}
                theme={theme}
                isRTL={isRTL}
                icon="checkmark-circle"
              />
            </View>

            {/* Requirements */}
            <View
              style={{
                backgroundColor: theme.colors.background.card,
                borderRadius: 20,
                padding: 22,
                marginBottom: 28,
                borderWidth: 1,
                borderColor: theme.colors.border.primary,
              }}
            >
              <Text
                style={{
                  fontSize: 17,
                  fontWeight: "700",
                  color: theme.colors.text.primary,
                  marginBottom: 18,
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {t("settings.account.password.requirements.title")}
              </Text>

              {requirements.map((req, index) => (
                <View
                  key={req.key}
                  style={{
                    flexDirection: isRTL ? "row-reverse" : "row",
                    alignItems: "center",
                    marginBottom: index === requirements.length - 1 ? 0 : 14,
                    padding: 14,
                    borderRadius: 14,
                    backgroundColor: req.met
                      ? theme.colors.status.success + "18"
                      : theme.colors.background.tertiary,
                    borderWidth: 1,
                    borderColor: req.met
                      ? theme.colors.status.success + "30"
                      : theme.colors.border.secondary,
                  }}
                >
                  <View
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 14,
                      backgroundColor: req.met
                        ? theme.colors.status.success
                        : theme.colors.border.primary,
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: isRTL ? 0 : 14,
                      marginLeft: isRTL ? 14 : 0,
                    }}
                  >
                    <Ionicons
                      name={req.met ? "checkmark" : "ellipse-outline"}
                      size={16}
                      color={req.met ? "white" : theme.colors.text.secondary}
                    />
                  </View>
                  <Text
                    style={{
                      fontSize: 15,
                      color: req.met
                        ? theme.colors.status.success
                        : theme.colors.text.secondary,
                      fontWeight: req.met ? "600" : "500",
                      flex: 1,
                    }}
                  >
                    {req.text}
                  </Text>
                </View>
              ))}
            </View>

            {/* Global Error */}
            {error &&
              !error.includes("current") &&
              !error.includes("incorrect") &&
              !error.includes("wrong") &&
              !error.includes("invalid") && (
                <View
                  style={{
                    backgroundColor: theme.colors.status.error + "15",
                    borderColor: theme.colors.status.error + "30",
                    borderWidth: 1,
                    padding: 18,
                    borderRadius: 16,
                    marginBottom: 28,
                    flexDirection: isRTL ? "row-reverse" : "row",
                    alignItems: "center",
                  }}
                >
                  <Ionicons
                    name="alert-circle"
                    size={22}
                    color={theme.colors.status.error}
                    style={{
                      marginRight: isRTL ? 0 : 14,
                      marginLeft: isRTL ? 14 : 0,
                    }}
                  />
                  <Text
                    style={{
                      fontSize: 15,
                      color: theme.colors.status.error,
                      textAlign: isRTL ? "right" : "left",
                      fontWeight: "600",
                      flex: 1,
                    }}
                  >
                    {t(error)}
                  </Text>
                </View>
              )}

            {/* Submit Button */}
            <TouchableOpacity
              onPress={handleChangePassword}
              disabled={isUpdating}
              style={{
                backgroundColor: theme.colors.brand.primary,
                borderRadius: 16,
                padding: 20,
                alignItems: "center",
                justifyContent: "center",
                minHeight: 64,
                opacity: isUpdating ? 0.7 : 1,
              }}
            >
              {isUpdating ? (
                <Text
                  style={{ color: "white", fontSize: 17, fontWeight: "700" }}
                >
                  {t("settings.account.password.changing")}
                </Text>
              ) : (
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Ionicons
                    name="shield-checkmark"
                    size={22}
                    color="white"
                    style={{ marginRight: 10 }}
                  />
                  <Text
                    style={{ color: "white", fontSize: 17, fontWeight: "700" }}
                  >
                    {t("settings.account.password.submit")}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}
