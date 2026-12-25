import { SkillLevel, User } from "../types";
import { AuthUser } from "../auth";

// types/user/index.ts - USER RELATED TYPES
export interface UserProfile extends User {
  email?: string;
  phone?: string;
  location?: string;
  bio?: string;
  stats?: UserStats;
  preferences?: UserPreferences;
}

export interface UserStats {
  matchesPlayed: number;
  matchesWon: number;
  averageRating: number;
  sportsPlayed: string[];
}

export interface UserPreferences {
  preferredSports: string[];
  preferredLocations: string[];
  skillLevels: SkillLevel[];
  notifications: NotificationPreferences;
}

export interface NotificationPreferences {
  newMatches: boolean;
  messages: boolean;
  bookingReminders: boolean;
  weeklyDigest: boolean;
}
