export interface User {
  id: string;
  name: string;
  photo: string;
  rating: number;
  verified?: boolean;
  position?: string;
  teamName?: string;
}

export interface Weather {
  temp: number;
  condition: string;
  humidity?: number;
  windSpeed?: number;
}

export interface Booking {
  id: string;
  venue: string;
  date: string;
  time: string;
  sport: string;
  isOutdoor: boolean;
  price: number;
  weather?: Weather;
  facilities?: string[];
}

export interface Interactions {
  likes: number;
  comments: number;
  shares: number;
  interested: number;
}

export type PostType = "player" | "team" | "match";
export type UrgencyLevel = "low" | "medium" | "high";
export type SkillLevel = "beginner" | "intermediate" | "advanced" | "any";

export interface PostTypeConfig {
  player: { icon: string; label: string; color: string };
  team: { icon: string; label: string; color: string };
  match: { icon: string; label: string; color: string };
}

export interface SkillLevelConfig {
  beginner: { icon: string; label: string; color: string };
  intermediate: { icon: string; label: string; color: string };
  advanced: { icon: string; label: string; color: string };
  any: { icon: string; label: string; color: string };
}

export interface SportIcons {
  [key: string]: string;
}

export interface Post {
  id: string;
  type: PostType;
  content: string;
  user: User;
  booking: Booking;
  interactions: Interactions;
  timestamp: string;
  timestampDate?: Date;
  urgency?: UrgencyLevel;
  tags?: string[];
  isLiked?: boolean;
  isInterested?: boolean;
  level: SkillLevel;
}

// Utility types for posts
export interface PostFilters {
  type: PostType | "all";
  sport: string;
  location: string;
}

export interface PostFormData {
  type: PostType;
  sport: string;
  content: string;
  skillLevel: SkillLevel;
  playersNeeded?: string;
  selectedBooking?: string;
}
