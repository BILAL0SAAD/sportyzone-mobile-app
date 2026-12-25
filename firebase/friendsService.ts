// firebase/friendsService.ts
import * as Contacts from "expo-contacts";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { Friend, FriendRequest, FriendSuggestion } from "../types/user/friends";
import { db } from "./config";
import { PrivacyService } from "./privacyService";

export class FriendsService {
  private static FRIENDS_COLLECTION = "friendships";
  private static FRIEND_REQUESTS_COLLECTION = "friendRequests";
  private static USERS_COLLECTION = "users";
  private static CONTACT_SYNC_COLLECTION = "contactSync";

  // Get user's friends list
  static async getFriends(uid: string): Promise<Friend[]> {
    try {
      console.log("👥 Getting friends for user:", uid);

      const friendsQuery = query(
        collection(db, this.FRIENDS_COLLECTION),
        where("user1Uid", "==", uid),
        where("status", "==", "active")
      );

      const friendsQuery2 = query(
        collection(db, this.FRIENDS_COLLECTION),
        where("user2Uid", "==", uid),
        where("status", "==", "active")
      );

      const [snapshot1, snapshot2] = await Promise.all([
        getDocs(friendsQuery),
        getDocs(friendsQuery2),
      ]);

      const friendUids: string[] = [];

      snapshot1.forEach((doc) => {
        const data = doc.data();
        friendUids.push(data.user2Uid);
      });

      snapshot2.forEach((doc) => {
        const data = doc.data();
        friendUids.push(data.user1Uid);
      });

      // Get friend details
      const friends: Friend[] = [];
      for (const friendUid of friendUids) {
        const friendData = await this.getUserData(friendUid);
        if (friendData) {
          const activityStatus = await PrivacyService.getUserActivityStatus(
            friendUid
          );
          friends.push({
            ...friendData,
            isOnline: activityStatus?.isOnline || false,
            lastSeen: activityStatus?.lastSeen,
            friendshipDate: new Date().toISOString(), // You might want to store this in friendship document
          });
        }
      }

      console.log(`✅ Found ${friends.length} friends`);
      return friends;
    } catch (error) {
      console.error("❌ Error getting friends:", error);
      throw error;
    }
  }

  // Get friend suggestions based on contacts and mutual friends
  static async getFriendSuggestions(uid: string): Promise<FriendSuggestion[]> {
    try {
      console.log("🔍 Getting friend suggestions for user:", uid);

      const suggestions: FriendSuggestion[] = [];

      // Get current friends to exclude them
      const currentFriends = await this.getFriends(uid);
      const friendUids = currentFriends.map((f) => f.uid);

      // Get contact-based suggestions
      const contactSuggestions = await this.getContactBasedSuggestions(
        uid,
        friendUids
      );
      suggestions.push(...contactSuggestions);

      // Get mutual friend suggestions
      const mutualSuggestions = await this.getMutualFriendSuggestions(
        uid,
        friendUids
      );
      suggestions.push(...mutualSuggestions);

      // Sort by score and remove duplicates
      const uniqueSuggestions = suggestions.filter(
        (suggestion, index, self) =>
          index === self.findIndex((s) => s.uid === suggestion.uid)
      );

      uniqueSuggestions.sort((a, b) => b.score - a.score);

      console.log(`✅ Found ${uniqueSuggestions.length} friend suggestions`);
      return uniqueSuggestions.slice(0, 20); // Limit to top 20
    } catch (error) {
      console.error("❌ Error getting friend suggestions:", error);
      throw error;
    }
  }

  // Sync contacts and create suggestions
  static async syncContactsAndCreateSuggestions(
    uid: string
  ): Promise<FriendSuggestion[]> {
    try {
      console.log("📱 Syncing contacts for user:", uid);

      // Check if user has contact discovery enabled
      const privacySettings = await PrivacyService.getPrivacySettings(uid);
      if (!privacySettings?.contactDiscovery) {
        console.log("⚠️ User has contact discovery disabled");
        return [];
      }

      // Request contacts permission
      const { status } = await Contacts.requestPermissionsAsync();
      if (status !== "granted") {
        throw new Error("Contacts permission not granted");
      }

      // Get contacts
      const { data } = await Contacts.getContactsAsync({
        fields: [
          Contacts.Fields.PhoneNumbers,
          Contacts.Fields.Emails,
          Contacts.Fields.Name,
        ],
      });

      // Extract phone numbers and emails
      const phoneNumbers: string[] = [];
      const emails: string[] = [];

      data.forEach((contact) => {
        if (contact.phoneNumbers) {
          contact.phoneNumbers.forEach((phone) => {
            if (phone.number) {
              phoneNumbers.push(this.normalizePhoneNumber(phone.number));
            }
          });
        }
        if (contact.emails) {
          contact.emails.forEach((email) => {
            if (email.email) {
              emails.push(email.email.toLowerCase());
            }
          });
        }
      });

      // Store synced contacts
      await this.storeSyncedContacts(uid, phoneNumbers, emails);

      // Find users with matching contacts who have discovery enabled
      const suggestions = await this.findUsersFromContacts(
        uid,
        phoneNumbers,
        emails
      );

      console.log(
        `✅ Contact sync complete, found ${suggestions.length} suggestions`
      );
      return suggestions;
    } catch (error) {
      console.error("❌ Error syncing contacts:", error);
      throw error;
    }
  }

  // Get contact-based suggestions
  private static async getContactBasedSuggestions(
    uid: string,
    excludeUids: string[]
  ): Promise<FriendSuggestion[]> {
    try {
      // Get user's synced contacts
      const contactSyncDoc = await getDoc(
        doc(db, this.CONTACT_SYNC_COLLECTION, uid)
      );
      if (!contactSyncDoc.exists()) {
        return [];
      }

      const { phoneNumbers, emails } = contactSyncDoc.data();
      const allContacts = [...(phoneNumbers || []), ...(emails || [])];

      if (allContacts.length === 0) {
        return [];
      }

      // Find users with matching contacts
      const suggestions = await this.findUsersFromContacts(
        uid,
        phoneNumbers || [],
        emails || []
      );

      return suggestions.filter((s) => !excludeUids.includes(s.uid));
    } catch (error) {
      console.error("❌ Error getting contact suggestions:", error);
      return [];
    }
  }

  // Find users from contact info
  private static async findUsersFromContacts(
    currentUid: string,
    phoneNumbers: string[],
    emails: string[]
  ): Promise<FriendSuggestion[]> {
    try {
      const suggestions: FriendSuggestion[] = [];

      // Search by phone numbers
      for (const phone of phoneNumbers) {
        const users = await PrivacyService.findUsersByContact(phone, "phone");
        for (const user of users) {
          if (user.uid !== currentUid && user.isDiscoverable) {
            suggestions.push({
              uid: user.uid,
              displayName: user.displayName,
              username: user.username,
              profilePicture: user.profilePicture,
              suggestionReason: "contacts",
              score: 90, // High score for contact matches
            });
          }
        }
      }

      // Search by emails
      for (const email of emails) {
        const users = await PrivacyService.findUsersByContact(email, "email");
        for (const user of users) {
          if (user.uid !== currentUid && user.isDiscoverable) {
            suggestions.push({
              uid: user.uid,
              displayName: user.displayName,
              username: user.username,
              profilePicture: user.profilePicture,
              suggestionReason: "contacts",
              score: 90,
            });
          }
        }
      }

      return suggestions;
    } catch (error) {
      console.error("❌ Error finding users from contacts:", error);
      return [];
    }
  }

  // Get mutual friend suggestions
  private static async getMutualFriendSuggestions(
    uid: string,
    excludeUids: string[]
  ): Promise<FriendSuggestion[]> {
    try {
      const suggestions: FriendSuggestion[] = [];
      const friends = await this.getFriends(uid);

      for (const friend of friends) {
        const friendsFriends = await this.getFriends(friend.uid);

        for (const mutualFriend of friendsFriends) {
          if (
            mutualFriend.uid !== uid &&
            !excludeUids.includes(mutualFriend.uid) &&
            !suggestions.find((s) => s.uid === mutualFriend.uid)
          ) {
            const privacySettings = await PrivacyService.getPrivacySettings(
              mutualFriend.uid
            );
            if (privacySettings?.profileVisibility !== "private") {
              suggestions.push({
                uid: mutualFriend.uid,
                displayName: mutualFriend.displayName,
                username: mutualFriend.username,
                profilePicture: mutualFriend.profilePicture,
                mutualFriends: 1, // Calculate actual mutual friends count
                suggestionReason: "mutual_friends",
                score: 70, // Medium score for mutual friends
              });
            }
          }
        }
      }

      return suggestions;
    } catch (error) {
      console.error("❌ Error getting mutual friend suggestions:", error);
      return [];
    }
  }

  // Send friend request
  static async sendFriendRequest(
    fromUid: string,
    toUid: string,
    message?: string
  ): Promise<void> {
    try {
      console.log("📤 Sending friend request from", fromUid, "to", toUid);

      // Check if friendship already exists
      const existingFriendship = await this.checkFriendshipExists(
        fromUid,
        toUid
      );
      if (existingFriendship) {
        throw new Error("Friendship already exists");
      }

      // Check if request already exists
      const existingRequest = await this.checkRequestExists(fromUid, toUid);
      if (existingRequest) {
        throw new Error("Friend request already sent");
      }

      // Get user data
      const [fromUser, toUser] = await Promise.all([
        this.getUserData(fromUid),
        this.getUserData(toUid),
      ]);

      if (!fromUser || !toUser) {
        throw new Error("User data not found");
      }

      // Create friend request
      const requestId = `${fromUid}_${toUid}_${Date.now()}`;
      const requestData: Omit<FriendRequest, "id"> = {
        fromUid,
        toUid,
        fromUser: {
          displayName: fromUser.displayName,
          username: fromUser.username,
          profilePicture: fromUser.profilePicture,
        },
        toUser: {
          displayName: toUser.displayName,
          username: toUser.username,
          profilePicture: toUser.profilePicture,
        },
        status: "pending",
        message,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await setDoc(doc(db, this.FRIEND_REQUESTS_COLLECTION, requestId), {
        ...requestData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      console.log("✅ Friend request sent successfully");
    } catch (error) {
      console.error("❌ Error sending friend request:", error);
      throw error;
    }
  }

  // Accept friend request
  static async acceptFriendRequest(requestId: string): Promise<void> {
    try {
      console.log("✅ Accepting friend request:", requestId);

      const requestDoc = await getDoc(
        doc(db, this.FRIEND_REQUESTS_COLLECTION, requestId)
      );
      if (!requestDoc.exists()) {
        throw new Error("Friend request not found");
      }

      const requestData = requestDoc.data() as FriendRequest;

      // Create friendship
      const friendshipId = `${requestData.fromUid}_${requestData.toUid}`;
      await setDoc(doc(db, this.FRIENDS_COLLECTION, friendshipId), {
        user1Uid: requestData.fromUid,
        user2Uid: requestData.toUid,
        status: "active",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      // Update request status
      await updateDoc(doc(db, this.FRIEND_REQUESTS_COLLECTION, requestId), {
        status: "accepted",
        updatedAt: serverTimestamp(),
      });

      console.log("✅ Friend request accepted");
    } catch (error) {
      console.error("❌ Error accepting friend request:", error);
      throw error;
    }
  }

  // Helper methods
  private static async getUserData(uid: string): Promise<Friend | null> {
    try {
      const userDoc = await getDoc(doc(db, this.USERS_COLLECTION, uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        return {
          uid,
          displayName: data.displayName || data.username || "",
          username: data.username || "",
          email: data.email,
          phoneNumber: data.phone,
          profilePicture: data.photoURL,
          bio: data.bio,
          friendshipDate: new Date().toISOString(),
        };
      }
      return null;
    } catch (error) {
      console.error("❌ Error getting user data:", error);
      return null;
    }
  }

  private static async checkFriendshipExists(
    uid1: string,
    uid2: string
  ): Promise<boolean> {
    try {
      const friendshipId1 = `${uid1}_${uid2}`;
      const friendshipId2 = `${uid2}_${uid1}`;

      const [doc1, doc2] = await Promise.all([
        getDoc(doc(db, this.FRIENDS_COLLECTION, friendshipId1)),
        getDoc(doc(db, this.FRIENDS_COLLECTION, friendshipId2)),
      ]);

      return doc1.exists() || doc2.exists();
    } catch (error) {
      console.error("❌ Error checking friendship:", error);
      return false;
    }
  }

  private static async checkRequestExists(
    fromUid: string,
    toUid: string
  ): Promise<boolean> {
    try {
      const requestsQuery = query(
        collection(db, this.FRIEND_REQUESTS_COLLECTION),
        where("fromUid", "==", fromUid),
        where("toUid", "==", toUid),
        where("status", "==", "pending")
      );

      const snapshot = await getDocs(requestsQuery);
      return !snapshot.empty;
    } catch (error) {
      console.error("❌ Error checking request:", error);
      return false;
    }
  }

  private static async storeSyncedContacts(
    uid: string,
    phoneNumbers: string[],
    emails: string[]
  ): Promise<void> {
    try {
      await setDoc(doc(db, this.CONTACT_SYNC_COLLECTION, uid), {
        phoneNumbers,
        emails,
        lastSync: serverTimestamp(),
      });
    } catch (error) {
      console.error("❌ Error storing synced contacts:", error);
    }
  }

  private static normalizePhoneNumber(phone: string): string {
    // Remove all non-digit characters except +
    return phone.replace(/[^\d+]/g, "");
  }

  // Get pending friend requests
  static async getPendingRequests(uid: string): Promise<FriendRequest[]> {
    try {
      const requestsQuery = query(
        collection(db, this.FRIEND_REQUESTS_COLLECTION),
        where("toUid", "==", uid),
        where("status", "==", "pending"),
        orderBy("createdAt", "desc")
      );

      const snapshot = await getDocs(requestsQuery);
      const requests: FriendRequest[] = [];

      snapshot.forEach((doc) => {
        const data = doc.data();
        requests.push({
          id: doc.id,
          ...data,
          createdAt:
            data.createdAt?.toDate?.()?.toISOString() || data.createdAt,
          updatedAt:
            data.updatedAt?.toDate?.()?.toISOString() || data.updatedAt,
        } as FriendRequest);
      });

      return requests;
    } catch (error) {
      console.error("❌ Error getting pending requests:", error);
      throw error;
    }
  }
}
