// types/auth/index.ts - NEW FILE FOR AUTH TYPES
export interface AuthUser {
  email: string | null;
  uid: string;
  emailVerified: boolean;
  displayName?: string | null;
  photoURL?: string | null;
  username?: string;
  name?: string;
  location?: string;
  teamName?: string;
  position?: string;
}

export interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

// Auth form data types
export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  username: string;
  email: string;
  password: string;
  phone: string;
}

export interface ForgotPasswordFormData {
  email: string;
}

export interface ResetPasswordFormData {
  code: string;
  newPassword: string;
  confirmPassword: string;
}

// Auth API response types
export interface AuthResponse {
  user: AuthUser;
  token?: string;
  refreshToken?: string;
}

export interface RegisterResponse {
  email: string | null;
  uid: string;
  emailVerified: boolean;
  tempUid: string;
}

// Auth validation types
export interface AuthValidationErrors {
  username?: string;
  email?: string;
  password?: string;
  phone?: string;
  general?: string;
}
