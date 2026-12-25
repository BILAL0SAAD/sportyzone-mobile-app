// components/CreatePost/CreatePostTrigger.tsx - RTL-AWARE VERSION
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useTheme } from "../../../hooks/useTheme";

interface CreatePostTriggerProps {
  onPress: () => void;
}

export const CreatePostTrigger = React.memo<CreatePostTriggerProps>(
  ({ onPress }) => {
    const { t } = useTranslation();
    const { isRTL } = useLanguage();
    const theme = useTheme();

    return (
      <View
        style={{
          marginHorizontal: theme.spacing.lg,
          marginVertical: theme.spacing.sm, // Fixed: ss -> sm
          backgroundColor: theme.colors.background.card,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing.lg,
          shadowColor: theme.colors.border.primary,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 12,
          elevation: 5,
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Main Input Area */}
        <TouchableOpacity
          style={{
            flex: 1,
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            paddingVertical: theme.spacing.md,
            paddingHorizontal: theme.spacing.lg,
            backgroundColor: theme.colors.background.secondary,
            borderRadius: theme.borderRadius.md,
            marginRight: isRTL ? 0 : theme.spacing.md,
            marginLeft: isRTL ? theme.spacing.md : 0,
          }}
          onPress={onPress}
          activeOpacity={0.8}
        >
          <View
            style={{
              width: 32,
              height: 32,
              borderRadius: theme.borderRadius.md,
              backgroundColor: theme.colors.brand.primaryLight,
              alignItems: "center",
              justifyContent: "center",
              marginRight: isRTL ? 0 : theme.spacing.md,
              marginLeft: isRTL ? theme.spacing.md : 0,
            }}
          >
            <Ionicons name="add" size={20} color={theme.colors.brand.primary} />
          </View>
          <Text
            style={{
              flex: 1,
              color: theme.colors.text.secondary,
              fontSize: theme.typography.fontSizes.base,
              fontWeight: theme.typography.fontWeights.medium,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {t("home.createPost.placeholder")}
          </Text>
        </TouchableOpacity>

        {/* Quick Action Button */}
        <TouchableOpacity
          style={{
            width: 48,
            height: 48,
            borderRadius: theme.borderRadius.md,
            backgroundColor: theme.colors.brand.primaryLight,
            justifyContent: "center",
            alignItems: "center",
            shadowColor: theme.colors.brand.primary,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}
          onPress={onPress} // You might want a different action here
          activeOpacity={0.8}
        >
          <Ionicons
            name="person-add"
            size={24}
            color={theme.colors.brand.primary}
          />
        </TouchableOpacity>
      </View>
    );
  }
);

CreatePostTrigger.displayName = "CreatePostTrigger";

// Alternative enhanced version with better visual hierarchy
export const CreatePostTriggerEnhanced = React.memo<CreatePostTriggerProps>(
  ({ onPress }) => {
    const { t } = useTranslation();
    const { isRTL } = useLanguage();
    const theme = useTheme();

    return (
      <View
        style={{
          marginHorizontal: theme.spacing.lg,
          marginVertical: theme.spacing.sm,
          backgroundColor: theme.colors.background.card,
          borderRadius: theme.borderRadius.xl,
          padding: theme.spacing.lg,
          shadowColor: theme.colors.border.primary,
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.15,
          shadowRadius: 16,
          elevation: 8,
        }}
      >
        {/* Header Row */}
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            marginBottom: theme.spacing.md,
          }}
        >
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: theme.borderRadius.full,
              backgroundColor: theme.colors.brand.primary,
              alignItems: "center",
              justifyContent: "center",
              marginRight: isRTL ? 0 : theme.spacing.md,
              marginLeft: isRTL ? theme.spacing.md : 0,
            }}
          >
            <Ionicons name="add" size={24} color={theme.colors.text.inverse} />
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.lg,
                fontWeight: theme.typography.fontWeights.bold,
                color: theme.colors.text.primary,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {t("home.createPost.placeholder")}
            </Text>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.sm,
                color: theme.colors.text.secondary,
                marginTop: theme.spacing.xs,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {t("home.createPost.choosePostType")}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            gap: theme.spacing.md,
          }}
        >
          <TouchableOpacity
            style={{
              flex: 1,
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
              justifyContent: "center",
              paddingVertical: theme.spacing.md,
              paddingHorizontal: theme.spacing.lg,
              backgroundColor: theme.colors.brand.primary,
              borderRadius: theme.borderRadius.md,
              shadowColor: theme.colors.brand.primary,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 6,
            }}
            onPress={onPress}
            activeOpacity={0.9}
          >
            <Ionicons
              name="create"
              size={20}
              color={theme.colors.text.inverse}
            />
            <Text
              style={{
                marginLeft: isRTL ? 0 : theme.spacing.sm,
                marginRight: isRTL ? theme.spacing.sm : 0,
                color: theme.colors.text.inverse,
                fontSize: theme.typography.fontSizes.base,
                fontWeight: theme.typography.fontWeights.semibold,
              }}
            >
              {t("home.createPost.actions.createPost")}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              paddingVertical: theme.spacing.md,
              paddingHorizontal: theme.spacing.lg,
              backgroundColor: theme.colors.background.tertiary,
              borderRadius: theme.borderRadius.md,
              borderWidth: 1,
              borderColor: theme.colors.border.secondary,
            }}
            onPress={() => {
              // Handle quick player search or other action
              console.log("Quick action pressed");
            }}
            activeOpacity={0.8}
          >
            <Ionicons
              name="person-add"
              size={20}
              color={theme.colors.text.secondary}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  }
);

CreatePostTriggerEnhanced.displayName = "CreatePostTriggerEnhanced";
