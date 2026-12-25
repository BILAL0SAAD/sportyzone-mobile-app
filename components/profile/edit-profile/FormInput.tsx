import { useTheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Animated, Text, TextInput, TextInputProps, View } from "react-native";

interface FormInputProps extends Omit<TextInputProps, "onChangeText"> {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  required?: boolean;
  error?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  multiline?: boolean;
  maxLength?: number;
  keyboardType?: TextInputProps["keyboardType"];
  autoCapitalize?: TextInputProps["autoCapitalize"];
  placeholder?: string;
  description?: string;
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  value,
  onChangeText,
  required = false,
  error,
  icon,
  multiline = false,
  maxLength,
  keyboardType = "default",
  autoCapitalize = "sentences",
  placeholder,
  description,
  ...props
}) => {
  const { t } = useTranslation();
  const { colors, isDark } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [focusAnim] = useState(new Animated.Value(0));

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
  };

  const borderColor = error
    ? colors.status.error
    : isFocused
    ? colors.border.focus
    : colors.border.primary;

  const animatedBorderColor = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.border.primary, colors.border.focus],
  });

  return (
    <View style={{ marginBottom: 20 }}>
      {/* Label */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 12,
        }}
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
              color={error ? colors.status.error : colors.brand.primary}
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
              borderRadius: 12,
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

      {/* Description */}
      {description && (
        <Text
          style={{
            fontSize: 14,
            marginBottom: 10,
            color: colors.text.secondary,
            lineHeight: 20,
            paddingLeft: icon ? 34 : 0,
          }}
        >
          {description}
        </Text>
      )}

      {/* Input Container */}
      <Animated.View
        style={{
          borderWidth: 2,
          borderColor: error ? colors.status.error : animatedBorderColor,
          borderRadius: 16,
          backgroundColor: colors.background.secondary,
          shadowColor: colors.text.primary,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: isFocused ? 0.15 : 0.05,
          shadowRadius: 12,
          elevation: isFocused ? 8 : 2,
        }}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          placeholderTextColor={colors.text.placeholder}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          multiline={multiline}
          numberOfLines={multiline ? 4 : 1}
          textAlignVertical={multiline ? "top" : "center"}
          maxLength={maxLength}
          keyboardAppearance={isDark ? "dark" : "light"}
          style={{
            paddingHorizontal: 18,
            paddingVertical: multiline ? 18 : 16,
            color: colors.text.primary,
            fontSize: 16,
            fontWeight: "500",
            minHeight: multiline ? 120 : 56,
          }}
          {...props}
        />
      </Animated.View>

      {/* Character Count & Error */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginTop: 8,
          paddingHorizontal: 4,
        }}
      >
        {/* Error Message */}
        {error ? (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              flex: 1,
              backgroundColor: colors.background.tertiary,
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderRadius: 10,
              marginRight: maxLength ? 12 : 0,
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
                color: colors.status.error,
                fontWeight: "500",
                flex: 1,
              }}
            >
              {error}
            </Text>
          </View>
        ) : (
          <View style={{ flex: 1 }} />
        )}

        {/* Character Count */}
        {maxLength && (
          <View
            style={{
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 8,
              backgroundColor:
                value.length > maxLength * 0.9
                  ? colors.background.tertiary
                  : colors.background.secondary,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                fontWeight: "600",
                color:
                  value.length > maxLength * 0.9
                    ? colors.status.warning
                    : colors.text.tertiary,
              }}
            >
              {value.length}/{maxLength}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};
