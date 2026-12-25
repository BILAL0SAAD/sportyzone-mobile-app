import { useTheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Animated,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";

interface PrivacyInputProps extends Omit<TextInputProps, "onChangeText"> {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  isPrivate: boolean;
  onPrivacyChange: (isPrivate: boolean) => void;
  required?: boolean;
  error?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  keyboardType?: TextInputProps["keyboardType"];
  autoCapitalize?: TextInputProps["autoCapitalize"];
  placeholder?: string;
  onErrorChange?: (error: string | undefined) => void;
}

export const PrivacyInput: React.FC<PrivacyInputProps> = ({
  label,
  value,
  onChangeText,
  isPrivate,
  onPrivacyChange,
  required = false,
  error: externalError,
  icon,
  keyboardType = "default",
  autoCapitalize = "sentences",
  placeholder,
  onErrorChange,
  ...props
}) => {
  const { t } = useTranslation();
  const { colors, isDark } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [focusAnim] = useState(new Animated.Value(0));
  const [privacyAnim] = useState(new Animated.Value(isPrivate ? 1 : 0));
  const [localError, setLocalError] = useState<string | undefined>(undefined);

  const isPhoneNumber = keyboardType === "phone-pad";
  const countryCode = "+963";
  const flag = "🇸🇾";

  // Map autoCapitalize to valid autoComplete values
  const getAutoComplete = () => {
    if (isPhoneNumber) return "tel";
    switch (autoCapitalize) {
      case "none":
      case "sentences":
      case "words":
      case "characters":
        return "off";
      default:
        return "off";
    }
  };

  const validatePhoneNumber = (phone: string) => {
    const cleaned = phone.replace(countryCode + "9", "");
    if (!phone || !cleaned) return undefined;
    if (cleaned.length !== 8 || !/^\d+$/.test(cleaned)) {
      return t(
        "profile.validation.invalidPhone",
        "Phone number must be exactly 8 digits, e.g., 12345678"
      );
    }
    return undefined;
  };

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(focusAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    Animated.timing(focusAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
    if (isPhoneNumber) {
      const error = validatePhoneNumber(value);
      setLocalError(error);
      onErrorChange?.(error);
    }
  };

  const handlePrivacyToggle = () => {
    const newPrivateState = !isPrivate;
    onPrivacyChange(newPrivateState);
    Animated.timing(privacyAnim, {
      toValue: newPrivateState ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const handlePhoneChange = (text: string) => {
    // Remove all non-numeric characters
    const cleaned = text.replace(/[^0-9]/g, "");

    // Limit to exactly 8 digits
    const limitedCleaned = cleaned.slice(0, 8);

    // Create full phone number: +9639 + 8 digits
    const phoneNumber = limitedCleaned
      ? `${countryCode}9${limitedCleaned}`
      : "";
    onChangeText(phoneNumber);

    const error = validatePhoneNumber(phoneNumber);
    setLocalError(error);
    onErrorChange?.(error);
  };

  const borderColor =
    externalError || localError
      ? colors.status.error
      : isFocused
      ? colors.border.focus
      : colors.border.primary;

  const animatedBorderColor = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.border.primary, colors.border.focus],
  });

  const privacyBackgroundColor = privacyAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.background.tertiary, colors.brand.primaryLight],
  });

  // Display value: remove +9639 prefix to show only the 7 digits
  const displayValue = isPhoneNumber
    ? value.replace(countryCode + "9", "")
    : value;

  return (
    <View style={{ marginBottom: 20 }}>
      {/* Label */}
      <View
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}
      >
        {icon && (
          <View
            style={{
              width: 24,
              height: 24,
              alignItems: "center",
              justifyContent: "center",
              marginRight: 10,
              borderRadius: 6,
              backgroundColor: colors.background.secondary,
            }}
          >
            <Ionicons
              name={icon}
              size={16}
              color={
                externalError || localError
                  ? colors.status.error
                  : colors.brand.primary
              }
            />
          </View>
        )}
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            flex: 1,
            color: colors.text.primary,
          }}
        >
          {label}
          {required && <Text style={{ color: colors.status.error }}> *</Text>}
        </Text>
        {!required && (
          <View
            style={{
              paddingHorizontal: 8,
              paddingVertical: 2,
              borderRadius: 6,
              backgroundColor: colors.background.tertiary,
            }}
          >
            <Text
              style={{
                fontSize: 11,
                color: colors.text.tertiary,
                fontWeight: "500",
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              {t("profile.form.optional")}
            </Text>
          </View>
        )}
      </View>

      {/* Description for Phone Number */}
      {isPhoneNumber && (
        <Text
          style={{
            fontSize: 14,
            marginBottom: 10,
            color: colors.text.secondary,
            lineHeight: 20,
            paddingLeft: icon ? 34 : 0,
          }}
        >
          {t(
            "profile.form.phoneFormat",
            "Enter exactly 8 digits, e.g., 12345678"
          )}
        </Text>
      )}

      {/* Input Container */}
      <Animated.View
        style={{
          borderWidth: 2,
          borderColor:
            externalError || localError
              ? colors.status.error
              : animatedBorderColor,
          borderRadius: 16,
          backgroundColor: colors.background.secondary,
          shadowColor: colors.text.primary,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: isFocused ? 0.15 : 0.05,
          shadowRadius: 12,
          elevation: isFocused ? 8 : 1,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        {isPhoneNumber && (
          <View
            style={{
              paddingHorizontal: 12,
              paddingVertical: 16,
              backgroundColor: colors.background.secondary,
              borderRightWidth: 1,
              borderRightColor: colors.border.secondary,
            }}
          >
            <Text
              style={{
                fontSize: 16,
                color: colors.text.primary,
                fontWeight: "500",
              }}
            >
              {flag} {countryCode} 9
            </Text>
          </View>
        )}
        <TextInput
          value={displayValue}
          onChangeText={isPhoneNumber ? handlePhoneChange : onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={isPhoneNumber ? "12345678" : placeholder}
          placeholderTextColor={colors.text.placeholder}
          keyboardType={keyboardType}
          autoComplete={getAutoComplete()}
          keyboardAppearance={isDark ? "dark" : "light"}
          style={{
            paddingHorizontal: 18,
            paddingVertical: 16,
            color: colors.text.primary,
            fontSize: 16,
            fontWeight: "500",
            minHeight: 56,
            flex: 1,
          }}
          maxLength={isPhoneNumber ? 8 : undefined}
          {...props}
        />
      </Animated.View>

      {/* Privacy Toggle */}
      <TouchableOpacity
        onPress={handlePrivacyToggle}
        activeOpacity={0.8}
        style={{ marginTop: 6 }}
      >
        <Animated.View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderRadius: 12,
            backgroundColor: privacyBackgroundColor,
            borderWidth: 1,
            borderColor: isPrivate
              ? colors.brand.primary
              : colors.border.secondary,
          }}
        >
          <View
            style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              backgroundColor: isPrivate
                ? colors.brand.primary
                : colors.text.tertiary,
              alignItems: "center",
              justifyContent: "center",
              marginRight: 12,
            }}
          >
            <Ionicons
              name={isPrivate ? "eye-off" : "eye"}
              size={16}
              color={colors.text.inverse}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 14,
                color: isPrivate ? colors.brand.primary : colors.text.secondary,
                fontWeight: "600",
              }}
            >
              {isPrivate
                ? t("profile.form.hiddenFromOthers", "Hidden from others")
                : t("profile.form.visibleToOthers", "Visible to others")}
            </Text>
            <Text
              style={{
                fontSize: 12,
                color: colors.text.tertiary,
                marginTop: 2,
              }}
            >
              {isPrivate
                ? t(
                    "profile.form.hiddenFromOthersDesc",
                    "Only you can see this information"
                  )
                : t(
                    "profile.form.visibleToOthersDesc",
                    "This will be visible to other users"
                  )}
            </Text>
          </View>
          {isPrivate && (
            <View
              style={{
                paddingHorizontal: 8,
                paddingVertical: 4,
                backgroundColor: colors.brand.primary,
                borderRadius: 6,
              }}
            >
              <Text
                style={{
                  fontSize: 10,
                  color: colors.text.inverse,
                  fontWeight: "700",
                  letterSpacing: 0.5,
                }}
              >
                PRIVATE
              </Text>
            </View>
          )}
        </Animated.View>
      </TouchableOpacity>

      {/* Error Message */}
      {(externalError || localError) && (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginTop: 8,
            backgroundColor: colors.background.tertiary,
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: 10,
          }}
        >
          <Ionicons
            name="alert-circle"
            size={16}
            color={colors.status.error}
            style={{ marginRight: 8 }}
          />
          <Text
            style={{
              fontSize: 13,
              flex: 1,
              color: colors.status.error,
              fontWeight: "500",
            }}
          >
            {externalError || localError}
          </Text>
        </View>
      )}
    </View>
  );
};
