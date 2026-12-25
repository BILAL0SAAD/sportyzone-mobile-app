// components/home/PostCard/PostHeader.tsx - Simple RTL-AWARE (Facebook-style)
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { usePostConfig } from "../../../hooks/home/postCard";
import { useTheme } from "../../../hooks/useTheme";
import { PostTypeBadge } from "./PostTypeBadge";

interface PostHeaderProps {
  post: any;
  onUserPress: (userId: string) => void;
}

export const PostHeader = React.memo<PostHeaderProps>(
  ({ post, onUserPress }) => {
    const { t, i18n } = useTranslation();
    const theme = useTheme();
    const { isRTL } = useLanguage();
    const { getPostTypeConfig } = usePostConfig();

    const postTypeConfig = getPostTypeConfig();
    const typeConfig =
      postTypeConfig[post.type as keyof typeof postTypeConfig] ||
      postTypeConfig.player;

    // Enhanced helper function to detect text direction
    const containsArabic = (text: string) => {
      return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(
        text
      );
    };

    const containsLatin = (text: string) => {
      return /[A-Za-z]/.test(text);
    };

    const getTextDirection = (text: string) => {
      const hasArabic = containsArabic(text);
      const hasLatin = containsLatin(text);

      if (hasArabic && !hasLatin) return "rtl";
      if (hasLatin && !hasArabic) return "ltr";
      if (hasArabic && hasLatin) {
        // Mixed content - check which comes first
        const arabicIndex = text.search(
          /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/
        );
        const latinIndex = text.search(/[A-Za-z]/);
        return arabicIndex < latinIndex ? "rtl" : "ltr";
      }
      // Default to neutral
      return "neutral";
    };

    // Smart timestamp function that handles language switching
    const getDisplayTimestamp = () => {
      // Check if timestamp matches current language
      const isTimestampInArabic = containsArabic(post.timestamp || "");
      const needsArabic = isRTL;
      const needsEnglish = !isRTL;

      // If timestamp language doesn't match app language, recalculate
      if (
        (needsArabic && !isTimestampInArabic) ||
        (needsEnglish && isTimestampInArabic)
      ) {
        if (post.timestampDate) {
          const now = new Date();
          const diffInMs = now.getTime() - post.timestampDate.getTime();
          const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
          const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

          if (diffInHours < 24) {
            if (diffInHours === 0) {
              return isRTL ? "الآن" : "Now";
            } else if (diffInHours === 1) {
              return isRTL ? "منذ ساعة واحدة" : "1 hour ago";
            } else if (diffInHours === 2) {
              return isRTL ? "منذ ساعتين" : "2 hours ago";
            } else if (diffInHours < 11) {
              return isRTL
                ? `منذ ${diffInHours} ساعات`
                : `${diffInHours} hours ago`;
            } else {
              return isRTL
                ? `منذ ${diffInHours} ساعة`
                : `${diffInHours} hours ago`;
            }
          } else if (diffInDays === 1) {
            return isRTL ? "منذ يوم واحد" : "1 day ago";
          } else if (diffInDays === 2) {
            return isRTL ? "منذ يومين" : "2 days ago";
          } else if (diffInDays < 11) {
            return isRTL ? `منذ ${diffInDays} أيام` : `${diffInDays} days ago`;
          } else {
            return isRTL ? `منذ ${diffInDays} يوماً` : `${diffInDays} days ago`;
          }
        }
      }

      return post.timestamp || (isRTL ? "الآن" : "Now");
    };

    // Enhanced text direction detection for names
    const userNameDirection = getTextDirection(post.user.name);

    // Smart alignment for user names - LAYOUT follows app language, TEXT follows content
    const getUserNameAlignment = () => {
      // Text alignment follows content direction
      if (userNameDirection === "rtl") return "right";
      if (userNameDirection === "ltr") return "left";
      // Neutral content follows app direction
      return isRTL ? "right" : "left";
    };

    // Container alignment ALWAYS follows app language (for layout)
    const getUserNameContainerAlignment = () => {
      // Container always follows app direction for consistent layout
      return isRTL ? "flex-end" : "flex-start";
    };

    // Get smart text alignment that keeps name close to avatar
    const getSmartNameAlignment = () => {
      // Always align towards the avatar side, regardless of content direction
      return isRTL ? "right" : "left";
    };

    // Timestamp always follows app language direction
    const getTimestampAlignment = () => {
      return isRTL ? "right" : "left";
    };

    const getTimestampContainerAlignment = () => {
      return isRTL ? "flex-end" : "flex-start";
    };

    return (
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: theme.spacing.lg,
          paddingHorizontal: theme.spacing.sm,
        }}
      >
        {/* User Info Section */}
        <TouchableOpacity
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            flex: 1,
            marginRight: isRTL ? 0 : theme.spacing.md,
            marginLeft: isRTL ? theme.spacing.md : 0,
          }}
          onPress={() => onUserPress(post.user.id)}
          activeOpacity={0.7}
        >
          {/* User Avatar */}
          <View
            style={{
              shadowColor: theme.colors.text.primary,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <Image
              source={{ uri: post.user.photo }}
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                borderWidth: 1.5,
                borderColor: theme.colors.background.secondary,
              }}
              resizeMode="cover"
            />
          </View>

          {/* User Info Text */}
          <View
            style={{
              marginLeft: isRTL ? 0 : theme.spacing.sm, // Closer to photo
              marginRight: isRTL ? theme.spacing.sm : 0, // Closer to photo
              flex: 1,
              // Container follows app direction for layout consistency
              alignItems: isRTL ? "flex-end" : "flex-start",
            }}
          >
            {/* User Name */}
            <View
              style={{
                width: "100%",
                // Keep container aligned to app direction for consistent spacing
                alignItems: isRTL ? "flex-start" : "flex-start", // Always start aligned
              }}
            >
              <Text
                style={{
                  fontWeight: theme.typography.fontWeights.bold,
                  fontSize: theme.typography.fontSizes.lg,
                  color: theme.colors.text.primary,
                  // Smart alignment that keeps name close to avatar
                  textAlign: getSmartNameAlignment(),
                  letterSpacing: userNameDirection === "ltr" ? 0.3 : 0,
                  lineHeight: 20,
                  marginBottom: 2,
                  // Text direction follows content
                  writingDirection: userNameDirection === "rtl" ? "rtl" : "ltr",
                  // Full width but content direction for text flow
                  width: "100%",
                }}
                numberOfLines={1}
              >
                {post.user.name}
              </Text>
            </View>

            {/* Timestamp and Privacy */}
            <View
              style={{
                width: "100%",
                flexDirection: isRTL ? "row" : "row",
                alignItems: "center",
                // Container follows app direction
                justifyContent: isRTL ? "flex-end" : "flex-start",
              }}
            >
              <Text
                style={{
                  fontSize: theme.typography.fontSizes.sm,
                  color: theme.colors.text.secondary,
                  fontWeight: theme.typography.fontWeights.medium,
                  letterSpacing: isRTL ? 0 : 0.1,
                  // Timestamp ALWAYS follows app direction
                  textAlign: isRTL ? "right" : "left",
                  // Timestamp direction follows app language
                  writingDirection: isRTL ? "rtl" : "ltr",
                  // Make sure text starts from correct side
                  alignSelf: isRTL ? "flex-end" : "flex-start",
                }}
              >
                {getDisplayTimestamp()}
              </Text>

              {/* Privacy/Audience Indicator */}
              {post.privacy && (
                <>
                  <Text
                    style={{
                      color: theme.colors.text.secondary,
                      marginHorizontal: 4,
                      fontSize: theme.typography.fontSizes.sm,
                    }}
                  >
                    •
                  </Text>
                  <Ionicons
                    name={
                      post.privacy === "public"
                        ? "earth"
                        : post.privacy === "friends"
                        ? "people"
                        : "lock-closed"
                    }
                    size={12}
                    color={theme.colors.text.secondary}
                  />
                </>
              )}
            </View>
          </View>
        </TouchableOpacity>

        {/* Right Section */}
        <View
          style={{
            alignItems: isRTL ? "flex-start" : "flex-end",
            justifyContent: "flex-start",
          }}
        >
          {/* Post Type Badge */}
          <PostTypeBadge
            type={post.type}
            label={typeConfig.label}
            shortLabel={typeConfig.shortLabel}
            color={typeConfig.color}
            icon={typeConfig.icon}
          />
        </View>
      </View>
    );
  }
);

PostHeader.displayName = "PostHeader";
