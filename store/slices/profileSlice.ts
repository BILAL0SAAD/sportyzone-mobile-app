// src/store/slices/profileSlice.ts - ENHANCED WITH BETTER ERROR HANDLING
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProfileService } from "../../firebase/profileService";
import {
  PasswordChangeData,
  ProfileUpdateData,
  UserProfile,
} from "../../types/profile";
import { getDetailedFirebaseErrorMessage } from "../../utils/firebaseErrorMap";

interface ProfileState {
  profile: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  isUpdating: boolean;
  passwordChangeSuccess: boolean;
  lastPasswordChange: string | null;
}

const initialState: ProfileState = {
  profile: null,
  isLoading: false,
  error: null,
  isUpdating: false,
  passwordChangeSuccess: false,
  lastPasswordChange: null,
};

// Enhanced async thunks
export const fetchUserProfile = createAsyncThunk(
  "profile/fetchUserProfile",
  async (uid: string, { rejectWithValue }) => {
    try {
      console.log("🔍 Fetching user profile for UID:", uid);
      const profile = await ProfileService.getUserProfile(uid);
      return profile;
    } catch (error) {
      console.error("❌ Error fetching profile:", error);
      return rejectWithValue(
        error instanceof Error ? error.message : "Failed to fetch profile"
      );
    }
  }
);

export const updateUserProfile = createAsyncThunk(
  "profile/updateUserProfile",
  async (
    { uid, updates }: { uid: string; updates: ProfileUpdateData },
    { rejectWithValue }
  ) => {
    try {
      console.log("📝 Updating user profile for UID:", uid);
      await ProfileService.updateUserProfile(uid, updates);
      const updatedProfile = await ProfileService.getUserProfile(uid);
      return updatedProfile;
    } catch (error) {
      console.error("❌ Error updating profile:", error);
      const errorMessage = getDetailedFirebaseErrorMessage(error);
      return rejectWithValue(errorMessage);
    }
  }
);

export const updateProfilePhoto = createAsyncThunk(
  "profile/updateProfilePhoto",
  async (
    { uid, photoURL }: { uid: string; photoURL: string | null },
    { rejectWithValue }
  ) => {
    try {
      console.log("📷 Updating profile photo for UID:", uid);
      if (photoURL) {
        await ProfileService.updateProfilePhoto(uid, photoURL);
      } else {
        await ProfileService.deleteProfilePhoto(uid);
      }
      const updatedProfile = await ProfileService.getUserProfile(uid);
      return updatedProfile;
    } catch (error) {
      console.error("❌ Error updating photo:", error);
      const errorMessage = getDetailedFirebaseErrorMessage(error);
      return rejectWithValue(errorMessage);
    }
  }
);

// Enhanced password change thunk with improved error handling
export const changeUserPassword = createAsyncThunk(
  "profile/changeUserPassword",
  async (passwordData: PasswordChangeData, { rejectWithValue }) => {
    try {
      console.log("🔐 Starting password change process...");

      // Validate passwords match
      if (passwordData.newPassword !== passwordData.confirmPassword) {
        throw new Error("New password and confirmation password do not match");
      }

      // Validate password strength before attempting change
      const strengthResult = await ProfileService.getPasswordStrength(
        passwordData.newPassword
      );
      if (!strengthResult.isValid) {
        throw new Error(
          `Password requirements not met: ${strengthResult.errors.join(", ")}`
        );
      }

      // Call Firebase service
      await ProfileService.changePassword(passwordData);

      console.log("✅ Password changed successfully");
      return {
        success: true,
        timestamp: new Date().toISOString(),
      };
    } catch (error: any) {
      console.error("❌ Password change error:", error);

      let errorMessage = "Failed to change password";

      // Enhanced error handling for password change
      if (error.message) {
        // Use the message from our ProfileService which has better error handling
        errorMessage = error.message;
      } else if (error.code) {
        // Fallback for any Firebase errors that might slip through
        switch (error.code) {
          case "auth/wrong-password":
          case "auth/invalid-credential":
            errorMessage =
              "Current password is incorrect. Please check and try again.";
            break;
          case "auth/weak-password":
            errorMessage =
              "The new password is too weak. Please choose a stronger password.";
            break;
          case "auth/too-many-requests":
            errorMessage =
              "Too many failed attempts. Please wait a few minutes before trying again.";
            break;
          case "auth/user-not-found":
            errorMessage = "User account not found. Please contact support.";
            break;
          case "auth/user-disabled":
            errorMessage =
              "Your account has been disabled. Please contact support.";
            break;
          case "auth/requires-recent-login":
            errorMessage =
              "For security reasons, please log out and log in again before changing your password.";
            break;
          case "auth/network-request-failed":
            errorMessage =
              "Network error. Please check your internet connection and try again.";
            break;
          case "auth/invalid-email":
            errorMessage = "Invalid email format. Please contact support.";
            break;
          default:
            errorMessage = getDetailedFirebaseErrorMessage(error);
        }
      }

      return rejectWithValue(errorMessage);
    }
  }
);

// Enhanced profile creation thunk
export const createUserProfile = createAsyncThunk(
  "profile/createUserProfile",
  async (
    { uid, profileData }: { uid: string; profileData: Partial<UserProfile> },
    { rejectWithValue }
  ) => {
    try {
      console.log("👤 Creating user profile for UID:", uid);
      await ProfileService.createUserProfile(uid, profileData);
      const createdProfile = await ProfileService.getUserProfile(uid);
      return createdProfile;
    } catch (error) {
      console.error("❌ Error creating profile:", error);
      const errorMessage = getDetailedFirebaseErrorMessage(error);
      return rejectWithValue(errorMessage);
    }
  }
);

// Profile validation thunk
export const validateProfileData = createAsyncThunk(
  "profile/validateProfileData",
  async (profileData: ProfileUpdateData, { rejectWithValue }) => {
    try {
      const errors = ProfileService.validateProfileData(profileData);
      if (errors.length > 0) {
        return rejectWithValue(errors.join(", "));
      }
      return { isValid: true };
    } catch (error) {
      return rejectWithValue("Validation failed");
    }
  }
);

// Password strength validation thunk
export const validatePasswordStrength = createAsyncThunk(
  "profile/validatePasswordStrength",
  async (password: string, { rejectWithValue }) => {
    try {
      const result = await ProfileService.getPasswordStrength(password);
      return result;
    } catch (error) {
      return rejectWithValue("Password validation failed");
    }
  }
);

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    clearProfileError: (state) => {
      state.error = null;
    },
    setProfile: (state, action: PayloadAction<UserProfile | null>) => {
      state.profile = action.payload;
    },
    resetProfile: (state) => {
      state.profile = null;
      state.error = null;
      state.isLoading = false;
      state.isUpdating = false;
      state.passwordChangeSuccess = false;
      state.lastPasswordChange = null;
    },
    clearPasswordChangeSuccess: (state) => {
      state.passwordChangeSuccess = false;
    },
    setPasswordChangeSuccess: (state, action: PayloadAction<boolean>) => {
      state.passwordChangeSuccess = action.payload;
    },
    updateProfileField: (
      state,
      action: PayloadAction<{ field: keyof UserProfile; value: any }>
    ) => {
      if (state.profile) {
        const { field, value } = action.payload;
        (state.profile as any)[field] = value;
      }
    },
    // New reducer to handle clearing errors when user starts typing
    clearPasswordError: (state) => {
      if (
        state.error &&
        (state.error.includes("password") ||
          state.error.includes("incorrect") ||
          state.error.includes("invalid") ||
          state.error.includes("wrong"))
      ) {
        state.error = null;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch profile
      .addCase(fetchUserProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profile = action.payload;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      // Update profile
      .addCase(updateUserProfile.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.profile = action.payload;
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      })

      // Update photo
      .addCase(updateProfilePhoto.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(updateProfilePhoto.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.profile = action.payload;
      })
      .addCase(updateProfilePhoto.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      })

      // Change password
      .addCase(changeUserPassword.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
        state.passwordChangeSuccess = false;
      })
      .addCase(changeUserPassword.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.passwordChangeSuccess = true;
        state.lastPasswordChange = action.payload.timestamp;
        state.error = null;
      })
      .addCase(changeUserPassword.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
        state.passwordChangeSuccess = false;
      })

      // Create profile
      .addCase(createUserProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createUserProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profile = action.payload;
      })
      .addCase(createUserProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      // Validate profile data
      .addCase(validateProfileData.pending, (state) => {
        state.error = null;
      })
      .addCase(validateProfileData.fulfilled, (state) => {
        state.error = null;
      })
      .addCase(validateProfileData.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // Validate password strength
      .addCase(validatePasswordStrength.pending, (state) => {
        // Don't clear errors here as it's used for real-time validation
      })
      .addCase(validatePasswordStrength.fulfilled, (state) => {
        // Password strength is handled in component, not state
      })
      .addCase(validatePasswordStrength.rejected, (state, action) => {
        // Only set error if it's a critical validation error
        if (action.payload && typeof action.payload === "string") {
          state.error = action.payload;
        }
      });
  },
});

export const {
  clearProfileError,
  setProfile,
  resetProfile,
  clearPasswordChangeSuccess,
  setPasswordChangeSuccess,
  updateProfileField,
  clearPasswordError,
} = profileSlice.actions;

export default profileSlice.reducer;

// Selectors for enhanced state management
export const selectProfile = (state: { profile: ProfileState }) =>
  state.profile.profile;
export const selectIsProfileLoading = (state: { profile: ProfileState }) =>
  state.profile.isLoading;
export const selectIsProfileUpdating = (state: { profile: ProfileState }) =>
  state.profile.isUpdating;
export const selectProfileError = (state: { profile: ProfileState }) =>
  state.profile.error;
export const selectPasswordChangeSuccess = (state: { profile: ProfileState }) =>
  state.profile.passwordChangeSuccess;
export const selectLastPasswordChange = (state: { profile: ProfileState }) =>
  state.profile.lastPasswordChange;
