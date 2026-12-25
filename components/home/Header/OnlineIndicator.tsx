// components/home/Header/OnlineIndicator.tsx
import React from "react";
import { Animated } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useTheme } from "../../../hooks/useTheme";

interface OnlineIndicatorProps {
  pulseAnim: Animated.Value;
}

export const OnlineIndicator = React.memo<OnlineIndicatorProps>(
  ({ pulseAnim }) => {
    const theme = useTheme();
    const { isRTL } = useLanguage();

    return (
      <Animated.View
        style={{
          position: "absolute",
          bottom: -2,
          [isRTL ? "left" : "right"]: -2,
          width: 16,
          height: 16,
          borderRadius: 8,
          backgroundColor: theme.colors.brand.primary,
          borderWidth: 3,
          borderColor: theme.colors.background.primary,
          transform: [{ scale: pulseAnim }],
          shadowColor: theme.colors.brand.primary,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.6,
          shadowRadius: 4,
          elevation: 4,
        }}
      />
    );
  }
);

OnlineIndicator.displayName = "OnlineIndicator";
