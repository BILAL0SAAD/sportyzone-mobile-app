// src/store/slices/authSlice.ts - UPDATED WITH BETTER ERROR HANDLING
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../../firebase/config";
import { getDetailedFirebaseErrorMessage } from "../../utils/firebaseErrorMap"; // Updated import

// ------------------ Types ------------------

type AuthUser = {
  email: string | null;
  uid: string;
  emailVerified: boolean;
  displayName?: string | null;
  photoURL?: string | null;
  username?: string; // Added username
  name?: string;
  location?: string;
  teamName?: string;
  position?: string;
};

type AuthState = {
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
};

// ------------------ Initial State ------------------

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
};

// ------------------ Async Thunks ------------------

// Login - Enhanced error handling
export const login = createAsyncThunk(
  "auth/login",
  async (
    { email, password }: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      console.log("🔐 Starting login process...");
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      if (!user.emailVerified) {
        console.log("🚨 Email not verified for user:", user.email);
        return rejectWithValue("auth/email-not-verified");
      }

      console.log("✅ Login successful, AuthProvider will handle navigation");
      return {
        email: user.email || null,
        uid: user.uid,
        emailVerified: user.emailVerified,
        displayName: user.displayName,
        photoURL: user.photoURL,
      };
    } catch (error: any) {
      console.error("❌ Login error:", error);
      // Use enhanced error handling for login
      const errorMessage = getDetailedFirebaseErrorMessage(error, "login");
      return rejectWithValue(errorMessage);
    }
  }
);

// Register - Enhanced with username and better error handling
export const register = createAsyncThunk<
  {
    email: string | null;
    uid: string;
    emailVerified: boolean;
    tempUid: string;
  },
  { username: string; email: string; password: string; phone: string },
  { rejectValue: string }
>(
  "auth/register",
  async ({ username, email, password, phone }, { rejectWithValue }) => {
    try {
      console.log(
        "🔐 Attempting register with username:",
        username,
        "email:",
        email
      );

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // Update user profile with username
      await updateProfile(user, {
        displayName: username,
      });

      console.log("✅ Registration successful, user:", user.uid);

      await sendEmailVerification(user);
      console.log("📧 Verification email sent to:", email);

      // Store additional user data in Firestore
      await setDoc(doc(db, "users", user.uid), {
        username: username.toLowerCase(),
        displayName: username,
        email,
        phone,
        emailVerified: user.emailVerified,
        createdAt: serverTimestamp(),
      });

      return {
        email: user.email || null,
        uid: user.uid,
        emailVerified: user.emailVerified,
        tempUid: user.uid,
      };
    } catch (error: any) {
      console.error("❌ Register error:", error);
      // Use enhanced error handling for registration
      const errorMessage = getDetailedFirebaseErrorMessage(error, "register");
      return rejectWithValue(errorMessage);
    }
  }
);

// Confirm Verification - Keep your existing logic
export const confirmVerification = createAsyncThunk(
  "auth/confirmVerification",
  async (
    {
      email,
      phone,
      uid,
      tempUid,
    }: { email: string; phone: string; uid: string; tempUid?: string },
    { rejectWithValue }
  ) => {
    try {
      console.log(
        "Writing user data to Firestore for UID:",
        uid,
        "Temp UID:",
        tempUid
      );
      await setDoc(doc(db, "users", uid), {
        email,
        phone,
        emailVerified: true,
        createdAt: serverTimestamp(),
      });
      console.log("User data written to Firestore");

      return {
        email,
        uid,
        emailVerified: true,
      };
    } catch (error: any) {
      console.error("Confirm verification error:", error);
      const errorMessage = getDetailedFirebaseErrorMessage(error);
      return rejectWithValue(errorMessage);
    }
  }
);

// Forgot Password - Enhanced error handling
export const sendPasswordReset = createAsyncThunk(
  "auth/sendPasswordReset",
  async (email: string, { rejectWithValue }) => {
    try {
      console.log("📧 Sending password reset email to:", email);
      await sendPasswordResetEmail(auth, email);
      console.log("✅ Password reset email sent");
      return true;
    } catch (error: any) {
      console.error("❌ Password reset error:", error);
      const errorMessage = getDetailedFirebaseErrorMessage(
        error,
        "resetPassword"
      );
      return rejectWithValue(errorMessage);
    }
  }
);

// Logout - Enhanced error handling
export const logout = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      console.log("🔐 Attempting logout");
      await signOut(auth);
      console.log("✅ Logout successful");
      return null;
    } catch (error: any) {
      console.error("❌ Logout error:", error);
      const errorMessage = getDetailedFirebaseErrorMessage(error);
      return rejectWithValue(errorMessage);
    }
  }
);

// ------------------ Slice ------------------

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthUser: (state, action: PayloadAction<AuthUser | null>) => {
      state.user = action.payload;
      state.loading = false;
      state.error = null;
    },
    clearAuthUser: (state) => {
      state.user = null;
      state.loading = false;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login cases
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Register cases
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.user = null; // User needs to verify email first
        state.error = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Confirm verification cases
      .addCase(confirmVerification.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(confirmVerification.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(confirmVerification.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Send password reset cases
      .addCase(sendPasswordReset.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendPasswordReset.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(sendPasswordReset.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Logout cases - Enhanced with proper error handling
      .addCase(logout.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.error = null;
        state.loading = false;
      })
      .addCase(logout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setAuthUser, clearAuthUser, clearError } = authSlice.actions;
export default authSlice.reducer;
