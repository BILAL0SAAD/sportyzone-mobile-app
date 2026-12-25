// components/common/LoadingSpinner.tsx
import React from "react";
import { ActivityIndicator, Text, View, ViewStyle } from "react-native";
import { useTheme } from "../../hooks/useTheme";

interface LoadingSpinnerProps {
  size?: "small" | "large";
  text?: string;
  style?: ViewStyle;
  color?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = "large",
  text,
  style,
  color,
}) => {
  const theme = useTheme();

  return (
    <View
      style={[
        {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 20,
        },
        style,
      ]}
    >
      <ActivityIndicator
        size={size}
        color={color || theme.colors.brand.primary}
      />
      {text && (
        <Text
          style={{
            marginTop: 12,
            fontSize: theme.typography.fontSizes.base,
            color: theme.colors.text.secondary,
            textAlign: "center",
          }}
        >
          {text}
        </Text>
      )}
    </View>
  );
};
