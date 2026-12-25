// components/PostsList/PostsList.tsx - FIXED VERSION
import React, { useCallback, useEffect, useRef } from "react";
import { View } from "react-native";
import {
  usePostInteractions,
  usePostsAnimations,
  usePostsData,
} from "../../../hooks/home/postsList/index";
import { useTheme } from "../../../hooks/useTheme";
import PostCard from "../PostCard/PostCard";
import { EmptyState } from "./EmptyState";
import { LoadingState } from "./LoadingState";
import { PostsListProps } from "./types";

const PostsList: React.FC<PostsListProps> = ({ filter, sport, onRefresh }) => {
  const theme = useTheme();
  const { posts, loading, setPosts, loadPosts } = usePostsData();
  const { handleLike, handleInterested, handleShare } = usePostInteractions(
    posts,
    setPosts
  );
  const { getAnimatedValue } = usePostsAnimations(posts);

  // Store the previous values to prevent unnecessary re-renders
  const prevFilter = useRef(filter);
  const prevSport = useRef(sport);
  const isInitialLoad = useRef(true);

  useEffect(() => {
    // Only load posts if filter or sport actually changed, or on initial load
    if (
      isInitialLoad.current ||
      prevFilter.current !== filter ||
      prevSport.current !== sport
    ) {
      console.log("Loading posts due to filter/sport change:", {
        filter,
        sport,
      });
      loadPosts(filter, sport);

      prevFilter.current = filter;
      prevSport.current = sport;
      isInitialLoad.current = false;
    }
  }, [filter, sport]); // REMOVED loadPosts and onRefresh from dependencies

  // We don't need a separate handleRefresh since onRefresh is now properly memoized
  // The parent component's onRefresh will trigger a re-render which will cause useEffect to run

  const handleCreatePost = useCallback(() => {
    console.log("Create new post");
    // TODO: Navigate to create post or trigger create post modal
  }, []);

  if (loading) {
    return <LoadingState />;
  }

  if (posts.length === 0) {
    return <EmptyState onCreatePost={handleCreatePost} />;
  }

  return (
    <View style={{ paddingBottom: theme.spacing.xl }}>
      {posts.map((item, index) => (
        <PostCard
          key={item.id}
          post={item}
          index={index}
          animatedValue={getAnimatedValue(index)}
          onLike={handleLike}
          onInterested={handleInterested}
          onShare={handleShare}
        />
      ))}
    </View>
  );
};

export default PostsList;
