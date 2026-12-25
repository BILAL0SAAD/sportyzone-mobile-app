// components/common/Button.tsx - Updated with className support
// ============================================================================
import React from "react";
import {
  ActivityIndicator,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

export interface ButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  filled?: boolean;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";

  // Style props
  style?: ViewStyle;
  textStyle?: TextStyle;
  className?: string; // Add className support for NativeWind

  // Additional props
  testID?: string;
  accessibilityLabel?: string;

  // Icon support (optional)
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  filled = true,
  variant = "primary",
  size = "md",
  style,
  textStyle,
  className,
  testID,
  accessibilityLabel,
  leftIcon,
  rightIcon,
}) => {
  // Base styles
  const getButtonStyles = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: 8,
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "row",
    };

    // Size variants
    switch (size) {
      case "sm":
        baseStyle.paddingVertical = 8;
        baseStyle.paddingHorizontal = 16;
        baseStyle.minHeight = 36;
        break;
      case "lg":
        baseStyle.paddingVertical = 16;
        baseStyle.paddingHorizontal = 24;
        baseStyle.minHeight = 56;
        break;
      default: // 'md'
        baseStyle.paddingVertical = 12;
        baseStyle.paddingHorizontal = 20;
        baseStyle.minHeight = 48;
        break;
    }

    // Color variants
    if (disabled) {
      baseStyle.backgroundColor = "#E5E5E5";
      baseStyle.borderColor = "#E5E5E5";
      baseStyle.borderWidth = 1;
    } else {
      switch (variant) {
        case "primary":
          if (filled) {
            baseStyle.backgroundColor = "#10B981"; // Green
          } else {
            baseStyle.backgroundColor = "transparent";
            baseStyle.borderColor = "#10B981";
            baseStyle.borderWidth = 1;
          }
          break;
        case "secondary":
          if (filled) {
            baseStyle.backgroundColor = "#6B7280"; // Gray
          } else {
            baseStyle.backgroundColor = "transparent";
            baseStyle.borderColor = "#6B7280";
            baseStyle.borderWidth = 1;
          }
          break;
        case "outline":
          baseStyle.backgroundColor = "transparent";
          baseStyle.borderColor = "#D1D5DB";
          baseStyle.borderWidth = 1;
          break;
        case "ghost":
          baseStyle.backgroundColor = "transparent";
          break;
        case "danger":
          if (filled) {
            baseStyle.backgroundColor = "#EF4444"; // Red
          } else {
            baseStyle.backgroundColor = "transparent";
            baseStyle.borderColor = "#EF4444";
            baseStyle.borderWidth = 1;
          }
          break;
        default:
          if (filled) {
            baseStyle.backgroundColor = "#10B981";
          } else {
            baseStyle.backgroundColor = "transparent";
            baseStyle.borderColor = "#10B981";
            baseStyle.borderWidth = 1;
          }
          break;
      }
    }

    return baseStyle;
  };

  const getTextStyles = (): TextStyle => {
    const baseTextStyle: TextStyle = {
      fontWeight: "600",
      textAlign: "center",
    };

    // Size variants
    switch (size) {
      case "sm":
        baseTextStyle.fontSize = 14;
        break;
      case "lg":
        baseTextStyle.fontSize = 18;
        break;
      default: // 'md'
        baseTextStyle.fontSize = 16;
        break;
    }

    // Color variants
    if (disabled) {
      baseTextStyle.color = "#9CA3AF";
    } else {
      switch (variant) {
        case "primary":
          baseTextStyle.color = filled ? "#FFFFFF" : "#10B981";
          break;
        case "secondary":
          baseTextStyle.color = filled ? "#FFFFFF" : "#6B7280";
          break;
        case "outline":
          baseTextStyle.color = "#374151";
          break;
        case "ghost":
          baseTextStyle.color = "#374151";
          break;
        case "danger":
          baseTextStyle.color = filled ? "#FFFFFF" : "#EF4444";
          break;
        default:
          baseTextStyle.color = filled ? "#FFFFFF" : "#10B981";
          break;
      }
    }

    return baseTextStyle;
  };

  const buttonStyles = [
    getButtonStyles(),
    style, // Allow custom styles to override
  ];

  const textStyles = [
    getTextStyles(),
    textStyle, // Allow custom text styles to override
  ];

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={disabled || loading}
      testID={testID}
      accessibilityLabel={accessibilityLabel || title}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
      className={className} // NativeWind className support
    >
      {loading && (
        <ActivityIndicator
          size="small"
          color={getTextStyles().color}
          style={{ marginRight: 8 }}
        />
      )}

      {leftIcon && !loading && <>{leftIcon}</>}

      <Text style={textStyles} numberOfLines={1}>
        {loading ? "Loading..." : title}
      </Text>

      {rightIcon && !loading && <>{rightIcon}</>}
    </TouchableOpacity>
  );
};

export default Button;
