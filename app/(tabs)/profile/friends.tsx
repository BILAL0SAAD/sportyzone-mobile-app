// app/(tabs)/friends.tsx
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/hooks/useTheme";
import { useAppDispatch, useAppSelector } from "@/store";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  Image,
  RefreshControl,
  SectionList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  acceptFriendRequest,
  fetchFriends,
  fetchFriendSuggestions,
  fetchPendingRequests,
  removeFriendSuggestion,
  selectFriends,
  selectFriendsError,
  selectFriendSuggestions,
  selectIsLoadingFriends,
  selectIsLoadingSuggestions,
  selectIsSyncingContacts,
  selectLastContactSync,
  selectPendingRequests,
  sendFriendRequest,
  syncContactsAndGetSuggestions,
} from "../../../store/slices/friendsSlice";
import {
  Friend,
  FriendRequest,
  FriendSuggestion,
} from "../../../types/user/friends";

// Friend Item Component
const FriendItem = ({
  friend,
  onPress,
}: {
  friend: Friend;
  onPress: () => void;
}) => {
  const { colors } = useTheme();
  const { isRTL } = useLanguage();

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        flexDirection: isRTL ? "row-reverse" : "row",
        alignItems: "center",
        padding: 16,
        backgroundColor: colors.background.secondary,
        marginHorizontal: 16,
        marginVertical: 4,
        borderRadius: 16,
      }}
      activeOpacity={0.7}
    >
      {/* Profile Picture */}
      <View style={{ position: "relative" }}>
        <View
          style={{
            width: 50,
            height: 50,
            borderRadius: 25,
            backgroundColor: colors.background.tertiary,
            overflow: "hidden",
          }}
        >
          {friend.profilePicture ? (
            <Image
              source={{ uri: friend.profilePicture }}
              style={{ width: 50, height: 50 }}
            />
          ) : (
            <View
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: colors.brand.primary + "20",
              }}
            >
              <Ionicons name="person" size={24} color={colors.brand.primary} />
            </View>
          )}
        </View>

        {/* Online Status */}
        {friend.isOnline && (
          <View
            style={{
              position: "absolute",
              bottom: 2,
              right: isRTL ? undefined : 2,
              left: isRTL ? 2 : undefined,
              width: 14,
              height: 14,
              borderRadius: 7,
              backgroundColor: colors.status.success,
              borderWidth: 2,
              borderColor: colors.background.secondary,
            }}
          />
        )}
      </View>

      {/* Friend Info */}
      <View
        style={{
          flex: 1,
          marginLeft: isRTL ? 0 : 16,
          marginRight: isRTL ? 16 : 0,
        }}
      >
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: colors.text.primary,
            marginBottom: 4,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {friend.displayName}
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: colors.text.secondary,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {friend.isOnline
            ? "Online"
            : `Last seen ${
                friend.lastSeen
                  ? new Date(friend.lastSeen).toLocaleDateString()
                  : "recently"
              }`}
        </Text>
      </View>

      <Ionicons
        name={isRTL ? "chevron-back" : "chevron-forward"}
        size={20}
        color={colors.text.tertiary}
      />
    </TouchableOpacity>
  );
};

// Friend Suggestion Item Component
const SuggestionItem = ({
  suggestion,
  onSendRequest,
  loading,
}: {
  suggestion: FriendSuggestion;
  onSendRequest: () => void;
  loading: boolean;
}) => {
  const { colors } = useTheme();
  const { isRTL } = useLanguage();

  const getSuggestionReasonText = (reason: string) => {
    switch (reason) {
      case "contacts":
        return "From your contacts";
      case "mutual_friends":
        return `${suggestion.mutualFriends || 0} mutual friends`;
      case "nearby":
        return "Nearby";
      case "similar_interests":
        return "Similar interests";
      default:
        return "Suggested for you";
    }
  };

  return (
    <View
      style={{
        flexDirection: isRTL ? "row-reverse" : "row",
        alignItems: "center",
        padding: 16,
        backgroundColor: colors.background.secondary,
        marginHorizontal: 16,
        marginVertical: 4,
        borderRadius: 16,
      }}
    >
      {/* Profile Picture */}
      <View
        style={{
          width: 50,
          height: 50,
          borderRadius: 25,
          backgroundColor: colors.background.tertiary,
          overflow: "hidden",
        }}
      >
        {suggestion.profilePicture ? (
          <Image
            source={{ uri: suggestion.profilePicture }}
            style={{ width: 50, height: 50 }}
          />
        ) : (
          <View
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: colors.brand.primary + "20",
            }}
          >
            <Ionicons name="person" size={24} color={colors.brand.primary} />
          </View>
        )}
      </View>

      {/* User Info */}
      <View
        style={{
          flex: 1,
          marginLeft: isRTL ? 0 : 16,
          marginRight: isRTL ? 16 : 0,
        }}
      >
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: colors.text.primary,
            marginBottom: 4,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {suggestion.displayName}
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: colors.text.secondary,
            marginBottom: 2,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          @{suggestion.username}
        </Text>
        <Text
          style={{
            fontSize: 12,
            color: colors.brand.primary,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          {getSuggestionReasonText(suggestion.suggestionReason)}
        </Text>
      </View>

      {/* Add Friend Button */}
      <TouchableOpacity
        onPress={onSendRequest}
        disabled={loading}
        style={{
          backgroundColor: loading
            ? colors.background.tertiary
            : colors.brand.primary,
          paddingHorizontal: 16,
          paddingVertical: 8,
          borderRadius: 20,
          flexDirection: "row",
          alignItems: "center",
          opacity: loading ? 0.6 : 1,
        }}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator size="small" color={colors.text.secondary} />
        ) : (
          <>
            <Ionicons
              name="person-add"
              size={16}
              color={colors.text.inverse}
              style={{
                marginRight: isRTL ? 0 : 4,
                marginLeft: isRTL ? 4 : 0,
              }}
            />
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: colors.text.inverse,
              }}
            >
              Add
            </Text>
          </>
        )}
      </TouchableOpacity>
    </View>
  );
};

// Friend Request Item Component
const FriendRequestItem = ({
  request,
  onAccept,
  onDecline,
  loading,
}: {
  request: FriendRequest;
  onAccept: () => void;
  onDecline: () => void;
  loading: boolean;
}) => {
  const { colors } = useTheme();
  const { isRTL } = useLanguage();

  return (
    <View
      style={{
        padding: 16,
        backgroundColor: colors.background.secondary,
        marginHorizontal: 16,
        marginVertical: 4,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.brand.primary + "20",
      }}
    >
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        {/* Profile Picture */}
        <View
          style={{
            width: 50,
            height: 50,
            borderRadius: 25,
            backgroundColor: colors.background.tertiary,
            overflow: "hidden",
          }}
        >
          {request.fromUser.profilePicture ? (
            <Image
              source={{ uri: request.fromUser.profilePicture }}
              style={{ width: 50, height: 50 }}
            />
          ) : (
            <View
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: colors.brand.primary + "20",
              }}
            >
              <Ionicons name="person" size={24} color={colors.brand.primary} />
            </View>
          )}
        </View>

        {/* User Info */}
        <View
          style={{
            flex: 1,
            marginLeft: isRTL ? 0 : 16,
            marginRight: isRTL ? 16 : 0,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: colors.text.primary,
              marginBottom: 4,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {request.fromUser.displayName}
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: colors.text.secondary,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            @{request.fromUser.username}
          </Text>
        </View>
      </View>

      {/* Message */}
      {request.message && (
        <Text
          style={{
            fontSize: 14,
            color: colors.text.secondary,
            marginBottom: 12,
            fontStyle: "italic",
            textAlign: isRTL ? "right" : "left",
          }}
        >
          &quot;{request.message}&quot;
        </Text>
      )}

      {/* Action Buttons */}
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          gap: 12,
        }}
      >
        <TouchableOpacity
          onPress={onAccept}
          disabled={loading}
          style={{
            flex: 1,
            backgroundColor: colors.brand.primary,
            paddingVertical: 12,
            borderRadius: 12,
            alignItems: "center",
            opacity: loading ? 0.6 : 1,
          }}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator size="small" color={colors.text.inverse} />
          ) : (
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: colors.text.inverse,
              }}
            >
              Accept
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onDecline}
          disabled={loading}
          style={{
            flex: 1,
            backgroundColor: colors.background.tertiary,
            paddingVertical: 12,
            borderRadius: 12,
            alignItems: "center",
            opacity: loading ? 0.6 : 1,
          }}
          activeOpacity={0.8}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: colors.text.primary,
            }}
          >
            Decline
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Main Friends Screen
export default function FriendsScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const friends = useAppSelector(selectFriends);
  const friendSuggestions = useAppSelector(selectFriendSuggestions);
  const pendingRequests = useAppSelector(selectPendingRequests);
  const isLoadingFriends = useAppSelector(selectIsLoadingFriends);
  const isLoadingSuggestions = useAppSelector(selectIsLoadingSuggestions);
  const isSyncingContacts = useAppSelector(selectIsSyncingContacts);
  const error = useAppSelector(selectFriendsError);
  const lastContactSync = useAppSelector(selectLastContactSync);

  const [refreshing, setRefreshing] = useState(false);
  const [sendingRequestTo, setSendingRequestTo] = useState<string | null>(null);
  const [processingRequest, setProcessingRequest] = useState<string | null>(
    null
  );

  // Load data on mount
  useEffect(() => {
    if (user?.uid) {
      loadAllData();
    }
  }, [user?.uid]);

  const loadAllData = useCallback(async () => {
    if (!user?.uid) return;

    try {
      await Promise.all([
        dispatch(fetchFriends(user.uid)),
        dispatch(fetchFriendSuggestions(user.uid)),
        dispatch(fetchPendingRequests(user.uid)),
      ]);
    } catch (error) {
      console.error("Error loading friends data:", error);
    }
  }, [user?.uid, dispatch]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadAllData();
    setRefreshing(false);
  }, [loadAllData]);

  const handleSyncContacts = useCallback(async () => {
    if (!user?.uid) return;

    try {
      const result = await dispatch(syncContactsAndGetSuggestions(user.uid));
      if (syncContactsAndGetSuggestions.fulfilled.match(result)) {
        const suggestionsCount = result.payload.suggestions.length;
        Alert.alert(
          "Contacts Synced!",
          suggestionsCount > 0
            ? `Found ${suggestionsCount} friends from your contacts.`
            : "No new friends found in your contacts."
        );
      }
    } catch (error) {
      Alert.alert("Error", "Failed to sync contacts. Please try again.");
    }
  }, [user?.uid, dispatch]);

  const handleSendFriendRequest = useCallback(
    async (toUid: string) => {
      if (!user?.uid) return;

      setSendingRequestTo(toUid);
      try {
        const result = await dispatch(
          sendFriendRequest({
            fromUid: user.uid,
            toUid,
          })
        );

        if (sendFriendRequest.fulfilled.match(result)) {
          dispatch(removeFriendSuggestion(toUid));
          Alert.alert("Success", "Friend request sent!");
        }
      } catch (error) {
        Alert.alert("Error", "Failed to send friend request.");
      } finally {
        setSendingRequestTo(null);
      }
    },
    [user?.uid, dispatch]
  );

  const handleAcceptRequest = useCallback(
    async (requestId: string) => {
      setProcessingRequest(requestId);
      try {
        await dispatch(acceptFriendRequest(requestId));
        // Refresh friends list
        if (user?.uid) {
          dispatch(fetchFriends(user.uid));
        }
        Alert.alert("Success", "Friend request accepted!");
      } catch (error) {
        Alert.alert("Error", "Failed to accept friend request.");
      } finally {
        setProcessingRequest(null);
      }
    },
    [dispatch, user?.uid]
  );

  const handleDeclineRequest = useCallback(async (requestId: string) => {
    // TODO: Implement decline functionality
    Alert.alert("Info", "Decline functionality will be implemented soon.");
  }, []);

  // Prepare sections data
  const sections = [
    ...(pendingRequests.length > 0
      ? [
          {
            title: `Friend Requests (${pendingRequests.length})`,
            data: pendingRequests,
            type: "requests" as const,
          },
        ]
      : []),
    ...(friendSuggestions.length > 0
      ? [
          {
            title: `Suggested Friends (${friendSuggestions.length})`,
            data: friendSuggestions,
            type: "suggestions" as const,
          },
        ]
      : []),
    ...(friends.length > 0
      ? [
          {
            title: `My Friends (${friends.length})`,
            data: friends,
            type: "friends" as const,
          },
        ]
      : []),
  ];

  const renderSectionHeader = ({ section }: any) => (
    <View
      style={{
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: colors.background.primary,
      }}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          color: colors.text.primary,
          textAlign: isRTL ? "right" : "left",
        }}
      >
        {section.title}
      </Text>
    </View>
  );

  const renderItem = ({ item, section }: any) => {
    switch (section.type) {
      case "requests":
        return (
          <FriendRequestItem
            request={item}
            onAccept={() => handleAcceptRequest(item.id)}
            onDecline={() => handleDeclineRequest(item.id)}
            loading={processingRequest === item.id}
          />
        );
      case "suggestions":
        return (
          <SuggestionItem
            suggestion={item}
            onSendRequest={() => handleSendFriendRequest(item.uid)}
            loading={sendingRequestTo === item.uid}
          />
        );
      case "friends":
        return (
          <FriendItem
            friend={item}
            onPress={() => router.push(`/profile/${item.uid}`)}
          />
        );
      default:
        return null;
    }
  };

  // Empty state
  if (!isLoadingFriends && !isLoadingSuggestions && sections.length === 0) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: colors.background.primary,
        }}
        edges={["top"]}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 20,
            paddingVertical: 16,
            borderBottomWidth: 1,
            borderBottomColor: colors.border.secondary,
          }}
        >
          <Text
            style={{
              fontSize: 24,
              fontWeight: "700",
              color: colors.text.primary,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            Friends
          </Text>

          <TouchableOpacity
            onPress={() => router.push("/contacts/search")}
            style={{
              padding: 8,
              borderRadius: 20,
              backgroundColor: colors.background.secondary,
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="search" size={20} color={colors.text.primary} />
          </TouchableOpacity>
        </View>

        {/* Empty State */}
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 40,
          }}
        >
          <View
            style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              backgroundColor: colors.brand.primary + "20",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 24,
            }}
          >
            <Ionicons name="people" size={60} color={colors.brand.primary} />
          </View>

          <Text
            style={{
              fontSize: 24,
              fontWeight: "700",
              color: colors.text.primary,
              textAlign: "center",
              marginBottom: 8,
            }}
          >
            No Friends Yet
          </Text>

          <Text
            style={{
              fontSize: 16,
              color: colors.text.secondary,
              textAlign: "center",
              lineHeight: 24,
              marginBottom: 32,
            }}
          >
            Connect with friends by syncing your contacts or searching for
            people you know.
          </Text>

          {/* Sync Contacts Button */}
          <TouchableOpacity
            onPress={handleSyncContacts}
            disabled={isSyncingContacts}
            style={{
              backgroundColor: colors.brand.primary,
              paddingHorizontal: 32,
              paddingVertical: 16,
              borderRadius: 20,
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 16,
              opacity: isSyncingContacts ? 0.6 : 1,
            }}
            activeOpacity={0.8}
          >
            {isSyncingContacts ? (
              <ActivityIndicator size="small" color={colors.text.inverse} />
            ) : (
              <>
                <Ionicons
                  name="people"
                  size={20}
                  color={colors.text.inverse}
                  style={{ marginRight: 8 }}
                />
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: colors.text.inverse,
                  }}
                >
                  Sync Contacts
                </Text>
              </>
            )}
          </TouchableOpacity>

          {/* Search Button */}
          <TouchableOpacity
            onPress={() => router.push("/contacts/search")}
            style={{
              backgroundColor: colors.background.secondary,
              paddingHorizontal: 32,
              paddingVertical: 16,
              borderRadius: 20,
              flexDirection: "row",
              alignItems: "center",
            }}
            activeOpacity={0.8}
          >
            <Ionicons
              name="search"
              size={20}
              color={colors.text.primary}
              style={{ marginRight: 8 }}
            />
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: colors.text.primary,
              }}
            >
              Search Friends
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.background.primary,
      }}
      edges={["top"]}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 20,
          paddingVertical: 16,
          borderBottomWidth: 1,
          borderBottomColor: colors.border.secondary,
        }}
      >
        <Text
          style={{
            fontSize: 24,
            fontWeight: "700",
            color: colors.text.primary,
            textAlign: isRTL ? "right" : "left",
          }}
        >
          Friends
        </Text>

        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            gap: 12,
          }}
        >
          {/* Sync Contacts Button */}
          <TouchableOpacity
            onPress={handleSyncContacts}
            disabled={isSyncingContacts}
            style={{
              padding: 8,
              borderRadius: 20,
              backgroundColor: colors.background.secondary,
              opacity: isSyncingContacts ? 0.6 : 1,
            }}
            activeOpacity={0.7}
          >
            {isSyncingContacts ? (
              <ActivityIndicator size="small" color={colors.text.primary} />
            ) : (
              <Ionicons name="people" size={20} color={colors.text.primary} />
            )}
          </TouchableOpacity>

          {/* Search Button */}
          <TouchableOpacity
            onPress={() => router.push("/contacts/search")}
            style={{
              padding: 8,
              borderRadius: 20,
              backgroundColor: colors.background.secondary,
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="search" size={20} color={colors.text.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <SectionList
        sections={sections}
        keyExtractor={(item, index) => `${item.uid || item.id}-${index}`}
        renderSectionHeader={renderSectionHeader}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 20,
        }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[colors.brand.primary]}
            tintColor={colors.brand.primary}
          />
        }
        ListEmptyComponent={
          isLoadingFriends || isLoadingSuggestions ? (
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                paddingVertical: 60,
              }}
            >
              <ActivityIndicator size="large" color={colors.brand.primary} />
              <Text
                style={{
                  marginTop: 16,
                  fontSize: 16,
                  color: colors.text.secondary,
                }}
              >
                Loading friends...
              </Text>
            </View>
          ) : null
        }
      />

      {/* Contact Sync Info */}
      {lastContactSync && (
        <View
          style={{
            position: "absolute",
            bottom: 20,
            left: 20,
            right: 20,
            backgroundColor: colors.background.secondary,
            padding: 12,
            borderRadius: 12,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Ionicons
            name="checkmark-circle"
            size={16}
            color={colors.status.success}
            style={{ marginRight: 8 }}
          />
          <Text
            style={{
              fontSize: 12,
              color: colors.text.secondary,
              flex: 1,
            }}
          >
            Contacts synced {new Date(lastContactSync).toLocaleDateString()}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}
