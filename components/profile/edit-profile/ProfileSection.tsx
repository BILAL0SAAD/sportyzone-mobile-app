// Step 4: Updated ProfileSection.tsx
import { Ionicons } from "@expo/vector-icons";
import React, { ReactNode } from "react";
import { Text, View } from "react-native";
import { useTheme } from "../../../hooks/useTheme"; // Updated import

interface ProfileSectionProps {
  title: string;
  description?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  children: ReactNode;
  spacing?: "normal" | "compact" | "loose";
}

export const ProfileSection: React.FC<ProfileSectionProps> = ({
  title,
  description,
  icon,
  children,
  spacing = "normal",
}) => {
  const { colors } = useTheme(); // Updated to use theme hook

  const spacingValues = {
    compact: 16,
    normal: 24,
    loose: 32,
  };

  return (
    <View style={{ marginBottom: spacingValues[spacing] }}>
      {/* Section Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 20,
          paddingHorizontal: 4,
        }}
      >
        {icon && (
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              alignItems: "center",
              justifyContent: "center",
              marginRight: 16,
              backgroundColor: colors.brand.primaryLight,
              shadowColor: colors.brand.primary,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.2,
              shadowRadius: 4,
              elevation: 2,
            }}
          >
            <Ionicons name={icon} size={20} color={colors.brand.primary} />
          </View>
        )}
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "700",
              color: colors.text.primary,
              marginBottom: 2,
              letterSpacing: 0.3,
            }}
          >
            {title}
          </Text>
          {description && (
            <Text
              style={{
                fontSize: 14,
                color: colors.text.secondary,
                lineHeight: 20,
              }}
            >
              {description}
            </Text>
          )}
        </View>
      </View>

      {/* Section Content */}
      <View
        style={{
          borderRadius: 20,
          padding: 24,
          backgroundColor: colors.background.card,
          borderWidth: 1,
          borderColor: colors.border.secondary,
          shadowColor: colors.text.primary,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
          elevation: 3,
        }}
      >
        {children}
      </View>
    </View>
  );
};
