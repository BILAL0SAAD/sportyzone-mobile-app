// hooks/home/postsList/usePostInteractions.ts
import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Share } from "react-native";
import { Post } from "../../../components/home/PostsList/types";
import { useLanguage } from "../../../contexts/LanguageContext";

export const usePostInteractions = (
  posts: Post[],
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>
) => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  const handleLike = useCallback(
    async (postId: string) => {
      try {
        setPosts((prevPosts) =>
          prevPosts.map((post) => {
            if (post.id === postId) {
              const isLiked = !post.isLiked;
              return {
                ...post,
                isLiked,
                interactions: {
                  ...post.interactions,
                  likes: isLiked
                    ? post.interactions.likes + 1
                    : post.interactions.likes - 1,
                },
              };
            }
            return post;
          })
        );
      } catch (error) {
        console.error("Error toggling like:", error);
      }
    },
    [setPosts]
  );

  const handleInterested = useCallback(
    async (postId: string) => {
      try {
        setPosts((prevPosts) =>
          prevPosts.map((post) => {
            if (post.id === postId) {
              const isInterested = !post.isInterested;
              return {
                ...post,
                isInterested,
                interactions: {
                  ...post.interactions,
                  interested: isInterested
                    ? post.interactions.interested + 1
                    : post.interactions.interested - 1,
                },
              };
            }
            return post;
          })
        );
      } catch (error) {
        console.error("Error toggling interested:", error);
      }
    },
    [setPosts]
  );

  const handleShare = useCallback(
    async (post: Post) => {
      try {
        const getPostTypeLabel = (type: string) => {
          switch (type) {
            case "player":
              return t("home.postTypes.needPlayer.label");
            case "team":
              return t("home.postTypes.teamChallenge.label");
            case "match":
              return t("home.postTypes.openMatch.label");
            default:
              return type;
          }
        };

        const message = isRTL
          ? `${t("home.posts.shareMessage.checkOut")} ${getPostTypeLabel(
              post.type
            )} ${t("home.posts.shareMessage.from")} ${post.user.name}:\n\n${
              post.content
            }\n\n${t("home.posts.shareMessage.venue")}: ${
              post.booking.venue
            }\n${t("home.posts.shareMessage.date")}: ${post.booking.date} ${t(
              "home.posts.shareMessage.at"
            )} ${post.booking.time}`
          : `Check out this ${getPostTypeLabel(
              post.type
            ).toLowerCase()} post from ${post.user.name}:\n\n${
              post.content
            }\n\nVenue: ${post.booking.venue}\nDate: ${post.booking.date} at ${
              post.booking.time
            }`;

        await Share.share({
          message,
          title: `${getPostTypeLabel(post.type)} ${t(
            "home.posts.shareMessage.post"
          )}`,
        });

        setPosts((prevPosts) =>
          prevPosts.map((p) =>
            p.id === post.id
              ? {
                  ...p,
                  interactions: {
                    ...p.interactions,
                    shares: p.interactions.shares + 1,
                  },
                }
              : p
          )
        );
      } catch (error) {
        console.error("Error sharing post:", error);
      }
    },
    [t, isRTL, setPosts]
  );

  return {
    handleLike,
    handleInterested,
    handleShare,
  };
};
