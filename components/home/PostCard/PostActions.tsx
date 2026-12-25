// components/home/PostCard/PostActions.tsx - RTL-AWARE
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useTheme } from "../../../hooks/useTheme";
import { PostActionsProps } from "./types";

export const PostActions = React.memo<PostActionsProps>(
  ({ post, onLike, onInterested, onShare, onContact }) => {
    const { t } = useTranslation();
    const theme = useTheme();
    const { isRTL } = useLanguage();

    const containsArabic = (text: string) => {
      return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(
        text
      );
    };

    const contactText = t("home.posts.interactions.contact");
    const contactIsArabic = containsArabic(contactText);

    return (
      <View
        style={{
          paddingHorizontal: theme.spacing.lg,
          paddingBottom: theme.spacing.lg,
        }}
      >
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: theme.spacing.md,
            borderTopWidth: 1,
            borderTopColor: theme.colors.border.primary,
            gap: theme.spacing.sm,
          }}
        >
          {/* Left side - Like and Share buttons */}
          <View
            style={{
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
              gap: theme.spacing.sm,
            }}
          >
            <TouchableOpacity
              style={{
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center",
                paddingHorizontal: theme.spacing.md,
                paddingVertical: theme.spacing.sm,
                borderRadius: theme.borderRadius.full,
                backgroundColor: post.isLiked
                  ? theme.colors.status.error + "15"
                  : "transparent",
                minWidth: 60,
                justifyContent: "center",
                gap: theme.spacing.xs,
              }}
              onPress={() => onLike(post.id)}
              activeOpacity={0.7}
              accessibilityLabel={t("home.posts.interactions.like")}
            >
              <Ionicons
                name={post.isLiked ? "heart" : "heart-outline"}
                size={18}
                color={
                  post.isLiked
                    ? theme.colors.status.error
                    : theme.colors.text.secondary
                }
              />
              <Text
                style={{
                  fontSize: theme.typography.fontSizes.sm,
                  fontWeight: theme.typography.fontWeights.medium,
                  color: post.isLiked
                    ? theme.colors.status.error
                    : theme.colors.text.secondary,
                }}
              >
                {post.interactions.likes}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                flexDirection: isRTL ? "row-reverse" : "row",
                alignItems: "center",
                paddingHorizontal: theme.spacing.md,
                paddingVertical: theme.spacing.sm,
                borderRadius: theme.borderRadius.full,
                backgroundColor: "transparent",
                minWidth: 60,
                justifyContent: "center",
                gap: theme.spacing.xs,
              }}
              onPress={onShare}
              activeOpacity={0.7}
              accessibilityLabel={t("home.posts.interactions.share")}
            >
              <Ionicons
                name="share-outline"
                size={18}
                color={theme.colors.text.secondary}
              />
              <Text
                style={{
                  fontSize: theme.typography.fontSizes.sm,
                  fontWeight: theme.typography.fontWeights.medium,
                  color: theme.colors.text.secondary,
                }}
              >
                {post.interactions.shares}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Right side - Contact button */}
          <TouchableOpacity
            style={{
              borderRadius: theme.borderRadius.full,
              paddingHorizontal: theme.spacing.lg,
              paddingVertical: theme.spacing.sm + 2,
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
              backgroundColor: theme.colors.brand.primary,
              shadowColor: theme.colors.brand.primary,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.3,
              shadowRadius: 4,
              elevation: 3,
              gap: theme.spacing.xs,
            }}
            onPress={onContact}
            activeOpacity={0.8}
            accessibilityLabel={contactText}
          >
            <Ionicons
              name="chatbubbles"
              size={16}
              color={theme.colors.text.inverse}
            />
            <Text
              style={{
                color: theme.colors.text.inverse,
                fontSize: theme.typography.fontSizes.sm,
                fontWeight: theme.typography.fontWeights.semibold,
                textAlign: contactIsArabic ? "right" : "left",
              }}
            >
              {contactText}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
);

PostActions.displayName = "PostActions";
