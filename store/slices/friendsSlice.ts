// store/slices/friendsSlice.ts
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FriendsService } from "../../firebase/friendsService";
import {
  Friend,
  FriendRequest,
  FriendSuggestion,
} from "../../types/user/friends";

interface FriendsState {
  friends: Friend[];
  friendSuggestions: FriendSuggestion[];
  pendingRequests: FriendRequest[];
  sentRequests: FriendRequest[];
  isLoading: boolean;
  isLoadingSuggestions: boolean;
  isLoadingRequests: boolean;
  isSyncingContacts: boolean;
  error: string | null;
  lastContactSync: string | null;
}

const initialState: FriendsState = {
  friends: [],
  friendSuggestions: [],
  pendingRequests: [],
  sentRequests: [],
  isLoading: false,
  isLoadingSuggestions: false,
  isLoadingRequests: false,
  isSyncingContacts: false,
  error: null,
  lastContactSync: null,
};

// Async thunks
export const fetchFriends = createAsyncThunk(
  "friends/fetchFriends",
  async (uid: string, { rejectWithValue }) => {
    try {
      console.log("📱 Fetching friends for user:", uid);
      const friends = await FriendsService.getFriends(uid);
      return friends;
    } catch (error) {
      console.error("❌ Error fetching friends:", error);
      return rejectWithValue(
        error instanceof Error ? error.message : "Failed to fetch friends"
      );
    }
  }
);

export const fetchFriendSuggestions = createAsyncThunk(
  "friends/fetchFriendSuggestions",
  async (uid: string, { rejectWithValue }) => {
    try {
      console.log("🔍 Fetching friend suggestions for user:", uid);
      const suggestions = await FriendsService.getFriendSuggestions(uid);
      return suggestions;
    } catch (error) {
      console.error("❌ Error fetching suggestions:", error);
      return rejectWithValue(
        error instanceof Error ? error.message : "Failed to fetch suggestions"
      );
    }
  }
);

export const syncContactsAndGetSuggestions = createAsyncThunk(
  "friends/syncContactsAndGetSuggestions",
  async (uid: string, { rejectWithValue }) => {
    try {
      console.log("📱 Syncing contacts for user:", uid);
      const suggestions = await FriendsService.syncContactsAndCreateSuggestions(
        uid
      );
      return {
        suggestions,
        syncTime: new Date().toISOString(),
      };
    } catch (error) {
      console.error("❌ Error syncing contacts:", error);
      return rejectWithValue(
        error instanceof Error ? error.message : "Failed to sync contacts"
      );
    }
  }
);

export const sendFriendRequest = createAsyncThunk(
  "friends/sendFriendRequest",
  async (
    {
      fromUid,
      toUid,
      message,
    }: { fromUid: string; toUid: string; message?: string },
    { rejectWithValue }
  ) => {
    try {
      console.log("📤 Sending friend request:", { fromUid, toUid });
      await FriendsService.sendFriendRequest(fromUid, toUid, message);
      return { toUid };
    } catch (error) {
      console.error("❌ Error sending friend request:", error);
      return rejectWithValue(
        error instanceof Error ? error.message : "Failed to send friend request"
      );
    }
  }
);

export const acceptFriendRequest = createAsyncThunk(
  "friends/acceptFriendRequest",
  async (requestId: string, { rejectWithValue }) => {
    try {
      console.log("✅ Accepting friend request:", requestId);
      await FriendsService.acceptFriendRequest(requestId);
      return requestId;
    } catch (error) {
      console.error("❌ Error accepting friend request:", error);
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Failed to accept friend request"
      );
    }
  }
);

export const fetchPendingRequests = createAsyncThunk(
  "friends/fetchPendingRequests",
  async (uid: string, { rejectWithValue }) => {
    try {
      console.log("📬 Fetching pending requests for user:", uid);
      const requests = await FriendsService.getPendingRequests(uid);
      return requests;
    } catch (error) {
      console.error("❌ Error fetching pending requests:", error);
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Failed to fetch pending requests"
      );
    }
  }
);

const friendsSlice = createSlice({
  name: "friends",
  initialState,
  reducers: {
    clearFriendsError: (state) => {
      state.error = null;
    },
    clearFriends: (state) => {
      state.friends = [];
      state.friendSuggestions = [];
      state.pendingRequests = [];
      state.sentRequests = [];
      state.lastContactSync = null;
    },
    removeFriendSuggestion: (state, action: PayloadAction<string>) => {
      state.friendSuggestions = state.friendSuggestions.filter(
        (suggestion) => suggestion.uid !== action.payload
      );
    },
    updateFriendOnlineStatus: (
      state,
      action: PayloadAction<{
        uid: string;
        isOnline: boolean;
        lastSeen?: string;
      }>
    ) => {
      const friend = state.friends.find((f) => f.uid === action.payload.uid);
      if (friend) {
        friend.isOnline = action.payload.isOnline;
        if (action.payload.lastSeen) {
          friend.lastSeen = action.payload.lastSeen;
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch friends
      .addCase(fetchFriends.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchFriends.fulfilled, (state, action) => {
        state.isLoading = false;
        state.friends = action.payload;
      })
      .addCase(fetchFriends.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      // Fetch friend suggestions
      .addCase(fetchFriendSuggestions.pending, (state) => {
        state.isLoadingSuggestions = true;
        state.error = null;
      })
      .addCase(fetchFriendSuggestions.fulfilled, (state, action) => {
        state.isLoadingSuggestions = false;
        state.friendSuggestions = action.payload;
      })
      .addCase(fetchFriendSuggestions.rejected, (state, action) => {
        state.isLoadingSuggestions = false;
        state.error = action.payload as string;
      })

      // Sync contacts
      .addCase(syncContactsAndGetSuggestions.pending, (state) => {
        state.isSyncingContacts = true;
        state.error = null;
      })
      .addCase(syncContactsAndGetSuggestions.fulfilled, (state, action) => {
        state.isSyncingContacts = false;
        state.friendSuggestions = action.payload.suggestions;
        state.lastContactSync = action.payload.syncTime;
      })
      .addCase(syncContactsAndGetSuggestions.rejected, (state, action) => {
        state.isSyncingContacts = false;
        state.error = action.payload as string;
      })

      // Send friend request
      .addCase(sendFriendRequest.pending, (state) => {
        state.error = null;
      })
      .addCase(sendFriendRequest.fulfilled, (state, action) => {
        // Remove from suggestions when request is sent
        state.friendSuggestions = state.friendSuggestions.filter(
          (suggestion) => suggestion.uid !== action.payload.toUid
        );
      })
      .addCase(sendFriendRequest.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // Accept friend request
      .addCase(acceptFriendRequest.pending, (state) => {
        state.error = null;
      })
      .addCase(acceptFriendRequest.fulfilled, (state, action) => {
        // Remove from pending requests
        state.pendingRequests = state.pendingRequests.filter(
          (request) => request.id !== action.payload
        );
      })
      .addCase(acceptFriendRequest.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // Fetch pending requests
      .addCase(fetchPendingRequests.pending, (state) => {
        state.isLoadingRequests = true;
        state.error = null;
      })
      .addCase(fetchPendingRequests.fulfilled, (state, action) => {
        state.isLoadingRequests = false;
        state.pendingRequests = action.payload;
      })
      .addCase(fetchPendingRequests.rejected, (state, action) => {
        state.isLoadingRequests = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  clearFriendsError,
  clearFriends,
  removeFriendSuggestion,
  updateFriendOnlineStatus,
} = friendsSlice.actions;

export default friendsSlice.reducer;

// Selectors
export const selectFriends = (state: { friends: FriendsState }) =>
  state.friends.friends;
export const selectFriendSuggestions = (state: { friends: FriendsState }) =>
  state.friends.friendSuggestions;
export const selectPendingRequests = (state: { friends: FriendsState }) =>
  state.friends.pendingRequests;
export const selectIsLoadingFriends = (state: { friends: FriendsState }) =>
  state.friends.isLoading;
export const selectIsLoadingSuggestions = (state: { friends: FriendsState }) =>
  state.friends.isLoadingSuggestions;
export const selectIsSyncingContacts = (state: { friends: FriendsState }) =>
  state.friends.isSyncingContacts;
export const selectFriendsError = (state: { friends: FriendsState }) =>
  state.friends.error;
export const selectLastContactSync = (state: { friends: FriendsState }) =>
  state.friends.lastContactSync;
