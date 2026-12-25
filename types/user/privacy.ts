// types/privacy.ts
export interface PrivacySettings {
  uid: string;

  // Profile Visibility
  profileVisibility: "public" | "friends" | "private";

  // Location Sharing
  locationSharing: boolean;

  // Activity Status
  activityStatus: boolean; // Show online/offline status

  // Contact Discovery
  contactDiscovery: boolean; // Allow finding by phone/email

  // Timestamps
  createdAt: string;
  updatedAt: string;
}

export interface ActivityStatus {
  uid: string;
  isOnline: boolean;
  lastSeen: string;
  status: "online" | "offline";
}

export interface LocationData {
  uid: string;
  latitude?: number;
  longitude?: number;
  city?: string;
  country?: string;
  updatedAt: string;
}

export interface ContactDiscoveryData {
  uid: string;
  email?: string;
  phoneNumber?: string;
  username: string;
  displayName: string;
  profilePicture?: string;
  isDiscoverable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PrivacyUpdateData {
  profileVisibility?: "public" | "friends" | "private";
  locationSharing?: boolean;
  activityStatus?: boolean;
  contactDiscovery?: boolean;
}
