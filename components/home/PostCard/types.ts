// components/PostCard/types.ts - UPDATED WITH SHORTLABEL
import { Animated } from "react-native";
import { Post } from "../../../types/posts/index";

export interface PostCardProps {
  post: Post;
  index: number;
  animatedValue: Animated.Value;
  onLike: (postId: string) => void;
  onInterested: (postId: string) => void;
  onShare: (post: Post) => Promise<void>;
}

export interface PostHeaderProps {
  post: Post;
  onUserPress: (userId: string) => void;
}

export interface PostTypesBadgeProps {
  type: string;
  label: string;
  shortLabel: string; // ADDED: shortLabel prop
  color: string;
  icon: string;
}

export interface PostMetaInfoProps {
  sport: string;
  level: string;
  sportIcon: string;
  levelIcon: string;
  levelColor: string;
}

export interface PostContentProps {
  content: string;
  tags?: string[];
}

export interface BookingInfoProps {
  booking: Post["booking"];
}

export interface PostActionsProps {
  post: Post;
  onLike: (postId: string) => void;
  onInterested: (postId: string) => void;
  onShare: () => void;
  onContact: () => void;
}
