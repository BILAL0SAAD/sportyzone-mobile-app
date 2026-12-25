// components/PostCard/PostCard.tsx - FINAL FIXED VERSION
import React from "react";
import { Animated, View } from "react-native";
import {
  usePostConfig,
  usePostNavigation,
} from "../../../hooks/home/postCard/index";
import { useTheme } from "../../../hooks/useTheme";
import { BookingInfo } from "./BookingInfo";
import { PostActions } from "./PostActions";
import { PostContent } from "./PostContent";
import { PostHeader } from "./PostHeader";
import { PostMetaInfo } from "./PostMetaInfo";
import { PostCardProps } from "./types";

const PostCard: React.FC<PostCardProps> = ({
  post,
  index,
  animatedValue,
  onLike,
  onInterested,
  onShare,
}) => {
  const theme = useTheme();
  const { navigateToProfile, navigateToChat, navigateToClub } =
    usePostNavigation();
  const { getPostTypeConfig, getLevelConfig, getSportIcons } = usePostConfig();

  const postTypeConfig = getPostTypeConfig();
  const levelConfig = getLevelConfig();
  const sportIcons = getSportIcons();

  // FIXED: Safe type access
  const typeConfig =
    postTypeConfig[post.type as keyof typeof postTypeConfig] ||
    postTypeConfig.player;
  const level =
    levelConfig[post.level as keyof typeof levelConfig] || levelConfig.any;

  const handleShare = async () => {
    try {
      await onShare(post);
    } catch (error) {
      console.error("Share failed:", error);
    }
  };

  const handleContact = () => {
    navigateToChat(post.user.id);
  };

  const handleUserPress = (userId: string) => {
    navigateToProfile(userId);
  };

  return (
    <Animated.View
      style={{
        opacity: animatedValue,
        transform: [
          {
            translateY: animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [50, 0],
            }),
          },
        ],
      }}
    >
      <View
        style={{
          borderRadius: theme.borderRadius.xl,
          marginBottom: theme.spacing.lg,
          overflow: "hidden",
          backgroundColor: theme.colors.background.card,
          shadowColor: theme.colors.text.primary,
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.08,
          shadowRadius: 8,
          elevation: 4,
          borderWidth: 1,
          borderColor: theme.colors.border.primary,
        }}
      >
        {/* Header Section */}
        <View
          style={{
            padding: theme.spacing.lg,
            paddingBottom: theme.spacing.md,
          }}
        >
          {/* PostHeader now contains the PostTypeBadge */}
          <PostHeader post={post} onUserPress={handleUserPress} />

          <PostMetaInfo
            sport={post.booking.sport}
            level={level.label}
            sportIcon={sportIcons[post.booking.sport] || "fitness-outline"}
            levelIcon={level.icon}
            levelColor={level.color}
          />
        </View>

        {/* Content Section */}
        <View style={{ paddingBottom: theme.spacing.md }}>
          <PostContent content={post.content} tags={post.tags} />
        </View>

        {/* Booking Section */}
        <BookingInfo booking={post.booking} />

        {/* Actions Section */}
        <PostActions
          post={post}
          onLike={onLike}
          onInterested={onInterested}
          onShare={handleShare}
          onContact={handleContact}
        />
      </View>
    </Animated.View>
  );
};

export default PostCard;
