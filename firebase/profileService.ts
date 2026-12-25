// firebase/profileService.ts - ENHANCED WITH FORGOT PASSWORD FUNCTIONALITY
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  sendPasswordResetEmail,
  signOut,
  updatePassword,
  updateProfile,
} from "firebase/auth";
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  Unsubscribe,
  updateDoc,
} from "firebase/firestore";
import {
  FirebaseProfileData,
  PasswordChangeData,
  PasswordValidationResult,
  ProfileUpdateData,
  UserProfile,
} from "../types/profile";
import { auth, db } from "./config";

export class ProfileService {
  private static COLLECTION = "userProfiles";
  private static PASSWORD_HISTORY_COLLECTION = "passwordHistory";

  // Helper function to remove undefined values from object
  private static removeUndefinedValues(obj: any): any {
    const cleanObj: any = {};
    Object.keys(obj).forEach((key) => {
      if (obj[key] !== undefined) {
        cleanObj[key] = obj[key];
      }
    });
    return cleanObj;
  }

  // Improved password strength validation (without special characters requirement)
  private static validatePasswordStrength(
    password: string
  ): PasswordValidationResult {
    const errors: string[] = [];
    let score = 0;

    // Length validation
    if (password.length >= 8) {
      score += 25;
    } else {
      errors.push("Password must be at least 8 characters long");
    }

    // Character type validations
    if (/[A-Z]/.test(password)) {
      score += 25;
    } else {
      errors.push("Password must contain at least one uppercase letter");
    }

    if (/[a-z]/.test(password)) {
      score += 25;
    } else {
      errors.push("Password must contain at least one lowercase letter");
    }

    if (/[0-9]/.test(password)) {
      score += 25;
    } else {
      errors.push("Password must contain at least one number");
    }

    // Bonus points for longer passwords
    if (password.length >= 12) score += 10;
    if (password.length >= 16) score += 5;

    // Check for common patterns and reduce score
    if (/(.)\1{2,}/.test(password)) {
      errors.push("Password cannot contain repeated characters");
      score -= 10;
    }

    if (/123|abc|qwerty|password/i.test(password)) {
      errors.push("Password cannot contain common patterns");
      score -= 15;
    }

    // Determine level based on score
    let level: "weak" | "medium" | "good" | "strong";
    if (score < 50) level = "weak";
    else if (score < 75) level = "medium";
    else if (score < 90) level = "good";
    else level = "strong";

    return {
      isValid: errors.length === 0,
      errors,
      score: Math.max(0, score),
      level,
    };
  }

  // NEW: Send password reset email
  static async sendPasswordResetEmail(email?: string): Promise<void> {
    try {
      console.log("📧 Sending password reset email...");

      const user = auth.currentUser;
      const userEmail = email || user?.email;

      if (!userEmail) {
        throw new Error("No email address found");
      }

      await sendPasswordResetEmail(auth, userEmail, {
        // Optional: Customize the email
        url: "your-app-deep-link://reset-complete", // Your app's deep link
        handleCodeInApp: true,
      });

      console.log("✅ Password reset email sent successfully");
    } catch (error: any) {
      console.error("❌ Error sending password reset email:", error);

      switch (error.code) {
        case "auth/user-not-found":
          throw new Error("No account found with this email address");
        case "auth/invalid-email":
          throw new Error("Invalid email address format");
        case "auth/too-many-requests":
          throw new Error(
            "Too many reset attempts. Please wait before trying again"
          );
        case "auth/network-request-failed":
          throw new Error(
            "Network error. Please check your connection and try again"
          );
        default:
          throw new Error("Failed to send reset email. Please try again");
      }
    }
  }

  // NEW: Reset password using forgot password flow
  static async handleForgotPassword(): Promise<{
    emailSent: boolean;
    email: string;
  }> {
    try {
      console.log("🔄 Handling forgot password flow...");

      const user = auth.currentUser;
      if (!user || !user.email) {
        throw new Error("No authenticated user found");
      }

      const userEmail = user.email;

      // Send password reset email
      await this.sendPasswordResetEmail(userEmail);

      // Sign out the user since they'll need to log in again with new password
      await signOut(auth);

      return {
        emailSent: true,
        email: userEmail,
      };
    } catch (error: any) {
      console.error("❌ Error in forgot password flow:", error);
      throw error;
    }
  }

  // Create profile document if it doesn't exist
  static async ensureProfileExists(uid: string): Promise<void> {
    try {
      const docRef = doc(db, this.COLLECTION, uid);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        console.log("📝 Creating new profile document for:", uid);

        const user = auth.currentUser;
        const profileData: Partial<FirebaseProfileData> = {
          uid,
          displayName: user?.displayName || "",
          email: user?.email || "",
          photoURL: user?.photoURL || null,
          bio: "",
          location: "",
          phoneNumber: "",
          dateOfBirth: "",
          preferredSport: "",
          emailPrivate: false,
          phonePrivate: false,
          lastPasswordChange: serverTimestamp(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };

        await setDoc(docRef, profileData);
        console.log("✅ Profile document created successfully");
      }
    } catch (error) {
      console.error("❌ Error ensuring profile exists:", error);
      throw error;
    }
  }

  static async getUserProfile(uid: string): Promise<UserProfile | null> {
    try {
      await this.ensureProfileExists(uid);

      const docRef = doc(db, this.COLLECTION, uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data() as FirebaseProfileData;

        const profile: UserProfile = {
          uid: docSnap.id,
          displayName: data.displayName || "",
          email: data.email || "",
          phoneNumber: data.phoneNumber || "",
          photoURL: data.photoURL,
          bio: data.bio || "",
          location: data.location || "",
          dateOfBirth: data.dateOfBirth || "",
          preferredSport: data.preferredSport || "",
          emailPrivate: data.emailPrivate || false,
          phonePrivate: data.phonePrivate || false,
          lastPasswordChange:
            data.lastPasswordChange?.toDate().toISOString() || undefined,
          createdAt:
            data.createdAt?.toDate().toISOString() || new Date().toISOString(),
          updatedAt:
            data.updatedAt?.toDate().toISOString() || new Date().toISOString(),
        };

        return profile;
      }
      return null;
    } catch (error) {
      console.error("❌ Error getting user profile:", error);
      throw error;
    }
  }

  static async createUserProfile(
    uid: string,
    profileData: Partial<UserProfile>
  ): Promise<void> {
    try {
      const docRef = doc(db, this.COLLECTION, uid);
      const cleanData = this.removeUndefinedValues({
        ...profileData,
        uid,
        lastPasswordChange: serverTimestamp(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      await setDoc(docRef, cleanData);
      console.log("✅ User profile created successfully");
    } catch (error) {
      console.error("❌ Error creating user profile:", error);
      throw error;
    }
  }

  static async updateUserProfile(
    uid: string,
    updates: ProfileUpdateData
  ): Promise<void> {
    try {
      await this.ensureProfileExists(uid);

      const cleanUpdates = this.removeUndefinedValues({
        ...updates,
        updatedAt: serverTimestamp(),
      });

      console.log("📝 Updating profile with:", cleanUpdates);

      const docRef = doc(db, this.COLLECTION, uid);
      await updateDoc(docRef, cleanUpdates);

      if (updates.displayName !== undefined || updates.photoURL !== undefined) {
        const user = auth.currentUser;
        if (user) {
          const profileUpdates: {
            displayName?: string | null;
            photoURL?: string | null;
          } = {};

          if (updates.displayName !== undefined) {
            profileUpdates.displayName = updates.displayName;
          }

          if (updates.photoURL !== undefined) {
            profileUpdates.photoURL = updates.photoURL;
          }

          await updateProfile(user, profileUpdates);
        }
      }

      console.log("✅ Profile updated successfully");
    } catch (error) {
      console.error("❌ Error updating user profile:", error);
      throw error;
    }
  }

  static async updateProfilePhoto(
    uid: string,
    photoURL: string
  ): Promise<void> {
    try {
      console.log("📷 Updating profile photo for UID:", uid);

      await this.ensureProfileExists(uid);

      const docRef = doc(db, this.COLLECTION, uid);
      await updateDoc(docRef, {
        photoURL,
        updatedAt: serverTimestamp(),
      });

      const user = auth.currentUser;
      if (user) {
        await updateProfile(user, { photoURL });
      }

      console.log("✅ Profile photo updated successfully");
    } catch (error) {
      console.error("❌ Error updating profile photo:", error);
      throw error;
    }
  }

  static async deleteProfilePhoto(uid: string): Promise<void> {
    try {
      console.log("🗑️ Deleting profile photo for UID:", uid);

      await this.ensureProfileExists(uid);

      const docRef = doc(db, this.COLLECTION, uid);
      await updateDoc(docRef, {
        photoURL: null,
        updatedAt: serverTimestamp(),
      });

      const user = auth.currentUser;
      if (user) {
        await updateProfile(user, { photoURL: null });
      }

      console.log("✅ Profile photo deleted successfully");
    } catch (error) {
      console.error("❌ Error deleting profile photo:", error);
      throw error;
    }
  }

  // Enhanced password change with better error handling
  static async changePassword(passwordData: PasswordChangeData): Promise<void> {
    try {
      console.log("🔐 Starting enhanced password change process...");

      const user = auth.currentUser;
      if (!user || !user.email) {
        throw new Error("No authenticated user found");
      }

      // Validate new password strength
      const strengthValidation = this.validatePasswordStrength(
        passwordData.newPassword
      );
      if (!strengthValidation.isValid) {
        throw new Error(
          `Password requirements not met: ${strengthValidation.errors.join(
            ", "
          )}`
        );
      }

      // Check if new password is different from current
      if (passwordData.currentPassword === passwordData.newPassword) {
        throw new Error("New password must be different from current password");
      }

      console.log("🔒 Re-authenticating user for password change...");

      const credential = EmailAuthProvider.credential(
        user.email,
        passwordData.currentPassword
      );

      try {
        await reauthenticateWithCredential(user, credential);
        console.log("✅ Re-authentication successful");
      } catch (authError: any) {
        console.error("❌ Re-authentication failed:", authError);

        switch (authError.code) {
          case "auth/wrong-password":
          case "auth/invalid-credential":
            throw new Error(
              "Current password is incorrect. Please check and try again."
            );
          case "auth/too-many-requests":
            throw new Error(
              "Too many failed attempts. Please wait a few minutes before trying again."
            );
          case "auth/user-not-found":
            throw new Error("User account not found. Please contact support.");
          case "auth/user-disabled":
            throw new Error(
              "Your account has been disabled. Please contact support."
            );
          case "auth/requires-recent-login":
            throw new Error(
              "For security reasons, please log out and log in again before changing your password."
            );
          case "auth/network-request-failed":
            throw new Error(
              "Network error. Please check your internet connection and try again."
            );
          case "auth/invalid-email":
            throw new Error("Invalid email format. Please contact support.");
          default:
            console.error("Unhandled auth error:", authError);
            throw new Error(
              "Authentication failed. Please try again or contact support if the problem persists."
            );
        }
      }

      console.log("🔄 Updating password...");

      try {
        await updatePassword(user, passwordData.newPassword);
        console.log("✅ Password updated successfully");
      } catch (updateError: any) {
        console.error("❌ Password update failed:", updateError);

        switch (updateError.code) {
          case "auth/weak-password":
            throw new Error(
              "The new password is too weak. Please choose a stronger password."
            );
          case "auth/requires-recent-login":
            throw new Error(
              "For security reasons, please log out and log in again before changing your password."
            );
          case "auth/network-request-failed":
            throw new Error(
              "Network error. Please check your internet connection and try again."
            );
          default:
            throw new Error("Failed to update password. Please try again.");
        }
      }

      console.log("📝 Updating profile password change timestamp...");

      try {
        await this.ensureProfileExists(user.uid);

        const docRef = doc(db, this.COLLECTION, user.uid);
        await updateDoc(docRef, {
          lastPasswordChange: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        const historyRef = doc(
          collection(db, this.PASSWORD_HISTORY_COLLECTION)
        );
        await setDoc(historyRef, {
          uid: user.uid,
          action: "password_changed",
          createdAt: serverTimestamp(),
          ipAddress: "unknown",
          userAgent: "mobile-app",
        });

        console.log("✅ Password changed successfully with enhanced security");
      } catch (profileUpdateError) {
        console.warn(
          "⚠️ Password changed but failed to update profile timestamp:",
          profileUpdateError
        );
      }
    } catch (error: any) {
      console.error("❌ Enhanced password change error:", error);
      throw error;
    }
  }

  // Real-time profile listener
  static subscribeToProfile(
    uid: string,
    callback: (profile: UserProfile | null) => void,
    onError?: (error: Error) => void
  ): Unsubscribe {
    const docRef = doc(db, this.COLLECTION, uid);

    return onSnapshot(
      docRef,
      (doc) => {
        try {
          if (doc.exists()) {
            const data = doc.data() as FirebaseProfileData;
            const profile: UserProfile = {
              uid: doc.id,
              displayName: data.displayName || "",
              email: data.email,
              phoneNumber: data.phoneNumber,
              photoURL: data.photoURL,
              bio: data.bio,
              location: data.location,
              dateOfBirth: data.dateOfBirth,
              preferredSport: data.preferredSport,
              emailPrivate: data.emailPrivate,
              phonePrivate: data.phonePrivate,
              lastPasswordChange: data.lastPasswordChange
                ?.toDate()
                .toISOString(),
              createdAt:
                data.createdAt?.toDate().toISOString() ||
                new Date().toISOString(),
              updatedAt:
                data.updatedAt?.toDate().toISOString() ||
                new Date().toISOString(),
            };
            callback(profile);
          } else {
            callback(null);
          }
        } catch (error) {
          console.error("❌ Error processing profile snapshot:", error);
          if (onError) {
            onError(
              error instanceof Error ? error : new Error("Unknown error")
            );
          }
        }
      },
      (error) => {
        console.error("❌ Error in profile subscription:", error);
        if (onError) {
          onError(error);
        } else {
          callback(null);
        }
      }
    );
  }

  // Enhanced validation helpers
  static validateProfileData(data: ProfileUpdateData): string[] {
    const errors: string[] = [];

    if (data.email && !this.isValidEmail(data.email)) {
      errors.push("Invalid email format");
    }

    if (data.phoneNumber && !this.isValidPhone(data.phoneNumber)) {
      errors.push("Invalid phone number format");
    }

    if (data.bio && data.bio.length > 500) {
      errors.push("Bio must be less than 500 characters");
    }

    if (data.dateOfBirth && !this.isValidDate(data.dateOfBirth)) {
      errors.push("Invalid date of birth format");
    }

    if (data.displayName && data.displayName.length < 2) {
      errors.push("Display name must be at least 2 characters");
    }

    if (data.displayName && data.displayName.length > 50) {
      errors.push("Display name must be less than 50 characters");
    }

    return errors;
  }

  private static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private static isValidPhone(phone: string): boolean {
    const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
  }

  private static isValidDate(date: string): boolean {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(date)) return false;

    const parsedDate = new Date(date);
    const now = new Date();

    return (
      parsedDate instanceof Date &&
      !isNaN(parsedDate.getTime()) &&
      parsedDate < now
    );
  }

  // Security utilities
  static async getPasswordStrength(
    password: string
  ): Promise<PasswordValidationResult> {
    return this.validatePasswordStrength(password);
  }
}
