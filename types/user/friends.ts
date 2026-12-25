// types/friends.ts
export interface Friend {
  uid: string;
  displayName: string;
  username: string;
  email?: string;
  phoneNumber?: string;
  profilePicture?: string;
  bio?: string;
  isOnline?: boolean;
  lastSeen?: string;
  mutualFriends?: number;
  friendshipDate: string;
}

export interface FriendRequest {
  id: string;
  fromUid: string;
  toUid: string;
  fromUser: {
    displayName: string;
    username: string;
    profilePicture?: string;
  };
  toUser: {
    displayName: string;
    username: string;
    profilePicture?: string;
  };
  status: "pending" | "accepted" | "declined";
  message?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FriendSuggestion {
  uid: string;
  displayName: string;
  username: string;
  profilePicture?: string;
  bio?: string;
  mutualFriends?: number;
  suggestionReason:
    | "contacts"
    | "mutual_friends"
    | "nearby"
    | "similar_interests";
  score: number; // Higher score = better suggestion
}

export interface Friendship {
  id: string;
  user1Uid: string;
  user2Uid: string;
  status: "active" | "blocked";
  createdAt: string;
  updatedAt: string;
}
