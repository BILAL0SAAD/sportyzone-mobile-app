// app/(tabs)/profile/index.tsx - Fixed Profile Screen
import { router } from "expo-router";
import React, { useCallback, useState } from "react";
import { Platform, RefreshControl, ScrollView, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FavoriteVenues } from "../../../components/profile/FavoriteVenues";
import { OnlinePaymentStatus } from "../../../components/profile/OnlinePaymentStatus";
import { UserProfileHeader } from "../../../components/profile/profileheader/UserProfileHeader";
import { UpcomingBookings } from "../../../components/profile/UpcomingBookings";
import { useTheme } from "../../../hooks/useTheme";
import { useAppSelector } from "../../../store/index";

export default function ProfileScreen() {
  const { user } = useAppSelector((state) => state.auth);
  const { colors, isDark } = useTheme();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (error) {
      console.error("Profile refresh error:", error);
    } finally {
      setRefreshing(false);
    }
  }, []);

  const handleEditProfile = useCallback(() => {
    router.push("/(tabs)/profile/edit-profile");
  }, []);

  const handleAvatarPress = useCallback(() => {
    // Implement image picker logic
  }, []);

  // ✅ FIXED: Actually navigate to friends screen
  const handleFriendsPress = useCallback(() => {
    router.push("/profile/friends");
  }, []);

  const handleBookingsPress = useCallback(() => {
    // Navigate to booking history screen when ready
  }, []);

  const handleSettingsPress = useCallback(() => {
    router.push("/(tabs)/profile/settings");
  }, []);

  const handleSharePress = useCallback(() => {
    // Implement share functionality
  }, []);

  const handleViewAllBookings = useCallback(() => {
    // Navigate to all bookings screen
  }, []);

  const handleBookingPress = useCallback((booking) => {
    // Navigate to booking details
  }, []);

  const handleCancelBooking = useCallback((bookingId) => {
    // Show cancel confirmation dialog
  }, []);

  const handleViewAllVenues = useCallback(() => {
    // Navigate to all venues screen
  }, []);

  const handleVenuePress = useCallback((venue) => {
    // Navigate to venue details
  }, []);

  const handleBookVenue = useCallback((venueId) => {
    // Navigate to booking screen for venue
  }, []);

  const handleAddPaymentMethod = useCallback(() => {
    // Navigate to add payment method screen
  }, []);

  const handleViewAllTransactions = useCallback(() => {
    // Navigate to transaction history
  }, []);

  const handleManagePayments = useCallback(() => {
    // Navigate to payment management screen
  }, []);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.background.primary,
      }}
      edges={["top"]}
    >
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={colors.background.primary}
        translucent={false}
      />

      <ScrollView
        style={{ flex: 1 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.brand.primary}
            colors={[colors.brand.primary]}
            progressBackgroundColor={colors.background.primary}
            style={{ backgroundColor: colors.background.primary }}
          />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: Platform.OS === "ios" ? 100 : 80,
        }}
        scrollEventThrottle={16}
      >
        <UserProfileHeader
          user={user}
          onAvatarPress={handleAvatarPress}
          onEditPress={handleEditProfile}
          onFriendsPress={handleFriendsPress}
          onBookingsPress={handleBookingsPress}
          onSettingsPress={handleSettingsPress}
          onSharePress={handleSharePress}
        />

        <UpcomingBookings
          onViewAll={handleViewAllBookings}
          onBookingPress={handleBookingPress}
          onCancelBooking={handleCancelBooking}
        />

        <FavoriteVenues
          onViewAll={handleViewAllVenues}
          onVenuePress={handleVenuePress}
          onBookVenue={handleBookVenue}
        />

        <OnlinePaymentStatus
          onAddPaymentMethod={handleAddPaymentMethod}
          onViewAllTransactions={handleViewAllTransactions}
          onManagePayments={handleManagePayments}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
