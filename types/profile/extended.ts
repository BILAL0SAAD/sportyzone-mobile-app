// types/profile/extended.ts

import { UserProfile } from "./index";

// Skill levels for sports
export type SkillLevel =
  | "Beginner"
  | "Intermediate"
  | "Advanced"
  | "Professional";

// Member tiers
export type MemberLevel = "Basic" | "Pro" | "Premium";

// Sports categories
export type SportCategory =
  | "Football"
  | "Basketball"
  | "Tennis"
  | "Swimming"
  | "Running"
  | "Cycling"
  | "Volleyball"
  | "Badminton"
  | "Table Tennis"
  | "Golf"
  | "Soccer"
  | "Baseball"
  | "Other";

// Extended user profile for UI components
export interface ExtendedUserProfile extends UserProfile {
  // Social/Display fields
  username?: string;
  name?: string;

  // Account status
  emailVerified?: boolean;
  isOnline?: boolean;
  lastSeen?: Date;

  // Sports preferences
  skillLevel?: SkillLevel;
  favoriteSport?: SportCategory;
  sportsInterests?: SportCategory[];

  // Profile metrics
  profileCompletion?: number;
  memberLevel?: MemberLevel;

  // Social features
  followersCount?: number;
  followingCount?: number;
  gamesPlayed?: number;

  // Privacy settings
  isProfilePublic?: boolean;
  showEmail?: boolean;
  showPhone?: boolean;
  showLocation?: boolean;
}

// Profile stats for display
export interface ProfileStats {
  completion: number;
  gamesPlayed: number;
  followers: number;
  following: number;
  achievements: number;
}

// Profile action callbacks
export interface ProfileActions {
  onAvatarPress?: () => void;
  onEditPress?: () => void;
  onSharePress?: () => void;
  onQRPress?: () => void;
  onFollowPress?: () => void;
  onMessagePress?: () => void;
  onGameInvitePress?: () => void;
}

// Profile customization options
export interface ProfileCustomization {
  theme: "light" | "dark" | "system";
  language: "en" | "ar";
  showOnlineStatus: boolean;
  allowDirectMessages: boolean;
  allowGameInvites: boolean;
  profileVisibility: "public" | "friends" | "private";
}

// Profile validation rules
export interface ProfileValidation {
  displayName: {
    minLength: number;
    maxLength: number;
    required: boolean;
  };
  bio: {
    maxLength: number;
    required: boolean;
  };
  website: {
    pattern: RegExp;
    required: boolean;
  };
  location: {
    maxLength: number;
    required: boolean;
  };
}

// Default validation rules
export const defaultProfileValidation: ProfileValidation = {
  displayName: {
    minLength: 2,
    maxLength: 30,
    required: true,
  },
  bio: {
    maxLength: 160,
    required: false,
  },
  website: {
    pattern: /^https?:\/\/.+\..+/,
    required: false,
  },
  location: {
    maxLength: 50,
    required: false,
  },
};

// Profile completion calculation
export const calculateProfileCompletion = (
  profile: ExtendedUserProfile
): number => {
  const fields = [
    profile.displayName,
    profile.email,
    profile.photoURL,
    profile.bio,
    profile.location,
    profile.phoneNumber,
    profile.favoriteSport,
    profile.skillLevel,
  ];

  const filledFields = fields.filter(
    (field) => field && field.toString().trim().length > 0
  );
  return Math.round((filledFields.length / fields.length) * 100);
};

// Member level benefits
export interface MemberLevelBenefits {
  maxGamesPerMonth: number;
  prioritySupport: boolean;
  customProfile: boolean;
  advancedStats: boolean;
  tournamentAccess: boolean;
}

export const memberLevelBenefits: Record<MemberLevel, MemberLevelBenefits> = {
  Basic: {
    maxGamesPerMonth: 10,
    prioritySupport: false,
    customProfile: false,
    advancedStats: false,
    tournamentAccess: false,
  },
  Pro: {
    maxGamesPerMonth: 50,
    prioritySupport: true,
    customProfile: true,
    advancedStats: true,
    tournamentAccess: true,
  },
  Premium: {
    maxGamesPerMonth: -1, // Unlimited
    prioritySupport: true,
    customProfile: true,
    advancedStats: true,
    tournamentAccess: true,
  },
};
