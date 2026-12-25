// firebase/privacyService.ts - FAST VERSION
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { PrivacySettings, PrivacyUpdateData } from "../types/user/privacy";
import { db } from "./config";

export class PrivacyService {
  // Get default privacy settings
  private static getDefaultPrivacySettings(uid: string): PrivacySettings {
    return {
      uid,
      profileVisibility: "friends",
      locationSharing: false,
      activityStatus: true,
      contactDiscovery: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  // ✅ FAST: Just return defaults, don't wait for Firebase
  static async getPrivacySettings(
    uid: string
  ): Promise<PrivacySettings | null> {
    try {
      // Return defaults immediately - no Firebase calls
      return this.getDefaultPrivacySettings(uid);
    } catch (error) {
      console.error("❌ Error getting privacy settings:", error);
      return this.getDefaultPrivacySettings(uid);
    }
  }

  // ✅ FAST: Update settings without complex logic
  static async updatePrivacySettings(
    uid: string,
    updates: PrivacyUpdateData
  ): Promise<void> {
    try {
      console.log("🔄 Updating privacy settings:", { uid, updates });

      // Simple update - just save the changes
      const docRef = doc(db, "privacySettings", uid);

      await setDoc(
        docRef,
        {
          uid,
          ...updates,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      console.log("✅ Privacy settings updated successfully");
    } catch (error) {
      console.error("❌ Error updating privacy settings:", error);
      throw error;
    }
  }

  // ✅ SIMPLE: Basic activity status update
  static async updateActivityStatus(
    uid: string,
    isOnline: boolean
  ): Promise<void> {
    try {
      const docRef = doc(db, "activityStatus", uid);

      await setDoc(
        docRef,
        {
          uid,
          isOnline,
          status: isOnline ? "online" : "offline",
          lastSeen: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (error) {
      console.error("❌ Error updating activity status:", error);
    }
  }

  // ✅ SIMPLE: Basic contact discovery
  static async enableContactDiscovery(uid: string): Promise<void> {
    try {
      const docRef = doc(db, "contactDiscovery", uid);

      await setDoc(
        docRef,
        {
          uid,
          isDiscoverable: true,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (error) {
      console.error("❌ Error enabling contact discovery:", error);
    }
  }

  static async disableContactDiscovery(uid: string): Promise<void> {
    try {
      const docRef = doc(db, "contactDiscovery", uid);

      await setDoc(
        docRef,
        {
          uid,
          isDiscoverable: false,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (error) {
      console.error("❌ Error disabling contact discovery:", error);
    }
  }

  // ✅ SIMPLE: Basic location sharing
  static async startLocationSharing(uid: string): Promise<void> {
    try {
      const docRef = doc(db, "userLocations", uid);

      await setDoc(
        docRef,
        {
          uid,
          locationSharing: true,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (error) {
      console.error("❌ Error starting location sharing:", error);
    }
  }

  static async stopLocationSharing(uid: string): Promise<void> {
    try {
      const docRef = doc(db, "userLocations", uid);

      await setDoc(
        docRef,
        {
          uid,
          locationSharing: false,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (error) {
      console.error("❌ Error stopping location sharing:", error);
    }
  }

  // Dummy methods for compatibility
  static async findUsersByContact(): Promise<any[]> {
    return [];
  }

  static async setUserOnline(uid: string): Promise<void> {
    await this.updateActivityStatus(uid, true);
  }

  static async setUserOffline(uid: string): Promise<void> {
    await this.updateActivityStatus(uid, false);
  }
}
