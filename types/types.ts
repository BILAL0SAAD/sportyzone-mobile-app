// types.ts

import { Animated } from "react-native";

// Common Types
export type Sport =
  | "football"
  | "basketball"
  | "volleyball"
  | "tennis"
  | "cricket";
export type PostType = "player" | "team" | "match";
export type UrgencyLevel = "low" | "medium" | "high";
export type SkillLevel = "beginner" | "intermediate" | "advanced" | "any";

// User Interface (shared across Post, Header, etc.)
export interface User {
  id: string;
  name: string;
  photo: string;
  rating?: number;
  verified?: boolean;
  position?: string;
  teamName?: string;
  location?: string; // Added for Header
  photoURL?: string; // Added for Header (same as photo, for consistency)
}

// Weather Interface (used in Post and Booking)
export interface Weather {
  temp: number;
  condition: string;
  humidity?: number;
  windSpeed?: number;
}

// Booking Interface (shared across Post and CreatePost)
export interface Booking {
  id: string;
  venue: string;
  date: string;
  time: string;
  sport: Sport;
  isOutdoor?: boolean; // Optional boolean
  price: number;
  weather?: Weather;
  facilities?: string[];
  duration?: string;
  venueName?: string;
}

// Interactions Interface (used in Post and PostsList)
export interface Interactions {
  likes: number;
  shares: number;
  interested: number;
  comments?: number; // Used in PostsList
}

// Post Interface (used in Post and PostsList)
export interface Post {
  id: string;
  type: PostType;
  content: string;
  user: User;
  booking: Booking;
  interactions: Interactions;
  timestamp: string;
  urgency?: UrgencyLevel;
  tags?: string[];
  isLiked?: boolean;
  isInterested?: boolean;
  level: SkillLevel;
}

// PostsList Props
export interface PostsListProps {
  filter: string;
  sport: string;
  onRefresh?: () => void;
}

// PostsFilter Props
export interface PostsFilterProps {
  activeFilter: string;
  activeSport: string;
  activeLocation: string;
  onFilterChange: (filter: string) => void;
  onSportChange: (sport: string) => void;
  onLocationChange: (location: string) => void;
}

// Header Props
export interface HeaderProps {
  user: User | null;
  isDarkMode?: boolean;
}

// CreatePost Types
export interface PostTypeConfig {
  id: PostType;
  label: string;
  description: string;
  icon: string;
  gradient: string[];
}

export interface SportConfig {
  id: Sport;
  label: string;
  icon: string;
  color: string;
}

export interface SkillLevelConfig {
  id: SkillLevel;
  label: string;
  description: string;
  icon: string;
}

// AdsCarousel Types
export interface Ad {
  id: string;
  image: string;
}

export interface AdsCarouselProps {
  onAdPress: (ad: Ad) => void;
}

// Post Props
export interface PostProps {
  post: Post;
  index: number;
  animatedValue: Animated.Value;
  onLike: (postId: string) => void;
  onInterested: (postId: string) => void;
  onShare: (post: Post) => Promise<void>; // Updated to reflect async nature
}
