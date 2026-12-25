// types/profile/index.ts - CORRECTED AND CLEAN VERSION
export interface UserProfile {
  uid: string;
  displayName: string;
  email?: string;
  phoneNumber?: string;
  photoURL?: string | null;
  bio?: string;
  location?: string;
  dateOfBirth?: string;
  preferredSport?: string;
  emailPrivate?: boolean;
  phonePrivate?: boolean;
  createdAt: string;
  updatedAt: string;
  lastPasswordChange?: string;
}

export interface ProfileUpdateData {
  lastName: undefined;
  firstName: undefined;
  displayName?: string;
  email?: string;
  phoneNumber?: string;
  photoURL?: string | null;
  bio?: string;
  location?: string;
  dateOfBirth?: string;
  preferredSport?: string;
  emailPrivate?: boolean;
  phonePrivate?: boolean;
}

export interface ProfileFormData extends ProfileUpdateData {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}

export interface PasswordChangeData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

// Form state types for the UI
export interface PasswordFormState {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface PasswordVisibilityState {
  current: boolean;
  new: boolean;
  confirm: boolean;
}

export interface ValidationErrors {
  [key: string]: string;
}

// Password requirements for UI display
export interface PasswordRequirement {
  key: string;
  text: string;
  met: boolean;
  icon: string;
}

// Sport categories for the sport selector
export const SPORTS_CATEGORIES = [
  "Football",
  "Basketball",
  "Tennis",
  "Swimming",
  "Running",
  "Cycling",
  "Volleyball",
  "Baseball",
  "Soccer",
  "Golf",
  "Boxing",
  "Martial Arts",
  "Yoga",
  "Gym/Fitness",
  "Rock Climbing",
  "Hiking",
  "Skiing",
  "Snowboarding",
  "Surfing",
  "Cricket",
  "Rugby",
  "Hockey",
  "Table Tennis",
  "Badminton",
  "Wrestling",
  "Gymnastics",
  "Dancing",
  "Other",
] as const;

export type SportType = (typeof SPORTS_CATEGORIES)[number];

// Privacy settings interface
export interface PrivacySettings {
  emailVisible: boolean;
  phoneVisible: boolean;
  locationVisible: boolean;
  ageVisible: boolean;
}

// Enhanced privacy settings that match your existing data structure
export interface UserPrivacySettings {
  emailPrivate: boolean;
  phonePrivate: boolean;
}

// Password strength validation result
export interface PasswordValidationResult {
  isValid: boolean;
  errors: string[];
  score: number;
  level: "weak" | "medium" | "good" | "strong";
}

// Firebase specific types (for internal service use)
export interface FirebaseProfileData {
  uid: string;
  displayName: string;
  email?: string;
  phoneNumber?: string;
  photoURL?: string | null;
  bio?: string;
  location?: string;
  dateOfBirth?: string;
  preferredSport?: string;
  emailPrivate?: boolean;
  phonePrivate?: boolean;
  lastPasswordChange?: any; // Firebase Timestamp
  createdAt: any; // Firebase Timestamp
  updatedAt: any; // Firebase Timestamp
}

// Redux state interface
export interface ProfileState {
  profile: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  isUpdating: boolean;
  passwordChangeSuccess: boolean;
  lastPasswordChange: string | null;
}

// API Response types
export interface ProfileApiResponse {
  success: boolean;
  data?: UserProfile;
  error?: string;
}

export interface PasswordChangeResponse {
  success: boolean;
  timestamp: string;
  error?: string;
}

// Theme interface to match your color scheme
export interface ColorScheme {
  background: {
    primary: string;
    secondary: string;
    tertiary: string;
    card: string;
    overlay: string;
    disabled: string;
  };
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
    inverse: string;
    placeholder: string;
    disabled: string;
  };
  brand: {
    primary: string;
    primaryLight: string;
    primaryDark: string;
    secondary: string;
    accent: string;
  };
  status: {
    success: string;
    warning: string;
    error: string;
    info: string;
  };
  border: {
    primary: string;
    secondary: string;
    focus: string;
  };
  interactive: {
    buttonBg: string;
    hover: string;
    pressed: string;
  };
  isDark?: boolean;
}

// Utility type for form validation
export type FormValidationErrors<T> = {
  [K in keyof T]?: string;
};

// Helper type for optional profile fields
export type OptionalProfileFields = Omit<
  UserProfile,
  "uid" | "displayName" | "createdAt" | "updatedAt"
>;

// Type guards for runtime checks
export const isValidProfile = (profile: any): profile is UserProfile => {
  return (
    typeof profile === "object" &&
    typeof profile.uid === "string" &&
    typeof profile.displayName === "string" &&
    typeof profile.createdAt === "string" &&
    typeof profile.updatedAt === "string"
  );
};

export const isValidPasswordChangeData = (
  data: any
): data is PasswordChangeData => {
  return (
    typeof data === "object" &&
    typeof data.currentPassword === "string" &&
    typeof data.newPassword === "string" &&
    typeof data.confirmPassword === "string" &&
    data.currentPassword.length > 0 &&
    data.newPassword.length > 0 &&
    data.confirmPassword.length > 0
  );
};
