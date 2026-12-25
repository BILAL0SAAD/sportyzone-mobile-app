import { AuthUser, LoginFormData, RegisterFormData } from "../auth";
import { PostType, SkillLevel } from "../types";
import { UserPreferences } from "../user";
// types/api/index.ts - API RELATED TYPES
export interface ApiResponse<T = any> {
  data: T;
  status: number;
  message: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  code: string;
  status: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// API Request types
export interface CreatePostRequest {
  type: PostType;
  content: string;
  sport: string;
  skillLevel: SkillLevel;
  bookingId: string;
  tags?: string[];
}

export interface UpdateProfileRequest {
  name?: string;
  bio?: string;
  location?: string;
  preferences?: Partial<UserPreferences>;
}

export interface BookingRequest {
  venue: string;
  date: string;
  time: string;
  sport: string;
  duration: number;
  maxPlayers: number;
}
// ADD these auth-related API types:
export interface LoginRequest extends LoginFormData {}

export interface RegisterRequest extends RegisterFormData {}

export interface AuthApiResponse extends ApiResponse<AuthUser> {
  token?: string;
  refreshToken?: string;
}

export interface VerifyEmailRequest {
  uid: string;
  email: string;
  phone: string;
  tempUid?: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  code: string;
  newPassword: string;
}
