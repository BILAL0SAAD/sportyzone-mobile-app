// components/common/Input.tsx
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { useLanguage } from "../../contexts/LanguageContext";
import { useTheme } from "../../hooks/useTheme";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  required?: boolean;
  helperText?: string;
  leftIcon?: string;
  rightIcon?: string;
  onRightIconPress?: () => void;
  containerStyle?: ViewStyle;
  showPasswordToggle?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  required = false,
  helperText,
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  showPasswordToggle = false,
  secureTextEntry,
  ...textInputProps
}) => {
  const theme = useTheme();
  const { isRTL } = useLanguage();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const actuallySecure = showPasswordToggle
    ? !isPasswordVisible
    : secureTextEntry;

  return (
    <View style={[{ marginBottom: 16 }, containerStyle]}>
      {/* Label */}
      {label && (
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <Text
            style={{
              fontSize: theme.typography.fontSizes.base,
              fontWeight: theme.typography.fontWeights.medium,
              color: theme.colors.text.primary,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {label}
          </Text>
          {required && (
            <Text
              style={{
                color: theme.colors.status.error,
                marginLeft: isRTL ? 0 : 4,
                marginRight: isRTL ? 4 : 0,
              }}
            >
              *
            </Text>
          )}
        </View>
      )}

      {/* Input Container */}
      <View style={{ position: "relative" }}>
        <TextInput
          {...textInputProps}
          secureTextEntry={actuallySecure}
          style={[
            {
              backgroundColor: theme.colors.background.card,
              borderWidth: 1,
              borderColor: error
                ? theme.colors.status.error
                : theme.colors.border.primary,
              borderRadius: theme.borderRadius.lg,
              padding: 16,
              paddingLeft: leftIcon ? 50 : 16,
              paddingRight: rightIcon || showPasswordToggle ? 50 : 16,
              fontSize: theme.typography.fontSizes.base,
              color: theme.colors.text.primary,
              textAlign: isRTL ? "right" : "left",
              minHeight: 50,
            },
            textInputProps.style,
          ]}
          placeholderTextColor={theme.colors.text.placeholder}
        />

        {/* Left Icon */}
        {leftIcon && (
          <View
            style={{
              position: "absolute",
              left: isRTL ? undefined : 16,
              right: isRTL ? 16 : undefined,
              top: "50%",
              transform: [{ translateY: -12 }],
            }}
          >
            <Ionicons
              name={leftIcon as any}
              size={24}
              color={theme.colors.text.secondary}
            />
          </View>
        )}

        {/* Right Icon */}
        {(rightIcon || showPasswordToggle) && (
          <TouchableOpacity
            onPress={
              showPasswordToggle
                ? () => setIsPasswordVisible(!isPasswordVisible)
                : onRightIconPress
            }
            style={{
              position: "absolute",
              right: isRTL ? undefined : 16,
              left: isRTL ? 16 : undefined,
              top: "50%",
              transform: [{ translateY: -12 }],
            }}
          >
            <Ionicons
              name={
                showPasswordToggle
                  ? isPasswordVisible
                    ? "eye-off"
                    : "eye"
                  : (rightIcon as any)
              }
              size={24}
              color={theme.colors.text.secondary}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Error or Helper Text */}
      {(error || helperText) && (
        <Text
          style={{
            fontSize: theme.typography.fontSizes.sm,
            color: error
              ? theme.colors.status.error
              : theme.colors.text.secondary,
            marginTop: 4,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {error || helperText}
        </Text>
      )}
    </View>
  );
};
