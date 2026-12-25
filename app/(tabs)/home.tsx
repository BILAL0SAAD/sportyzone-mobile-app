// app/(tabs)/home.tsx - FIXED VERSION
import { useRouter } from "expo-router";
import React, { useCallback, useMemo, useState } from "react";
import {
  Platform,
  RefreshControl,
  ScrollView,
  StatusBar,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AdsCarousel from "../../components/home/AdsCarousel";
import { Ad } from "../../components/home/AdsCarousel/types";
import CreatePost from "../../components/home/CreatePost/CreatePost";
import Header from "../../components/home/Header/Header";
import PostsFilter from "../../components/home/PostsFilter/PostsFilter";
import PostsList from "../../components/home/PostsList/PostsList";
import { useTheme } from "../../hooks/useTheme";
import { useAppSelector } from "../../store";

export default function HomeScreen() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeSport, setActiveSport] = useState("all");
  const [activeLocation, setActiveLocation] = useState("");

  const { user } = useAppSelector((state) => state.auth);
  const theme = useTheme();

  // FIXED: Properly memoized onRefresh function
  const onRefresh = useCallback(async () => {
    console.log("Home screen refresh triggered");
    setRefreshing(true);
    try {
      // Simulate API refresh
      await new Promise((resolve) => setTimeout(resolve, 1200));
    } catch (error) {
      console.error("Refresh error:", error);
    } finally {
      setRefreshing(false);
    }
  }, []); // Empty dependency array - this function doesn't depend on anything

  // FIXED: Memoized filter and sport values to prevent unnecessary re-renders
  const memoizedFilter = useMemo(() => activeFilter, [activeFilter]);
  const memoizedSport = useMemo(() => activeSport, [activeSport]);

  const handleAdPress = useCallback(
    (ad: Ad) => {
      console.log("Ad pressed:", ad.id);
      router.push(`/ad/${ad.id}`);
    },
    [router]
  );

  const handleLocationChange = useCallback((location: string) => {
    setActiveLocation(location);
  }, []);

  // FIXED: Memoized filter change handlers to prevent recreation
  const handleFilterChange = useCallback((filter: string) => {
    console.log("Filter changed to:", filter);
    setActiveFilter(filter);
  }, []);

  const handleSportChange = useCallback((sport: string) => {
    console.log("Sport changed to:", sport);
    setActiveSport(sport);
  }, []);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: theme.colors.background.primary,
      }}
      edges={["top"]}
    >
      <StatusBar
        barStyle={theme.isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.background.primary}
        translucent={false}
      />

      <ScrollView
        style={{ flex: 1 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.brand.primary}
            colors={[theme.colors.brand.primary]}
            progressBackgroundColor={theme.colors.background.primary}
            style={{ backgroundColor: theme.colors.background.primary }}
          />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: Platform.OS === "ios" ? 100 : 80,
        }}
        scrollEventThrottle={16}
      >
        <Header user={user} />

        <View style={{ paddingTop: theme.spacing.lg }}>
          <AdsCarousel
            onAdPress={handleAdPress}
            autoScrollInterval={4000}
            cardWidthRatio={0.85}
          />
        </View>

        <View
          style={{
            paddingHorizontal: theme.spacing.lg,
            marginTop: theme.spacing.sm,
            marginBottom: theme.spacing.lg,
          }}
        >
          <CreatePost />
        </View>

        <View
          style={{
            paddingHorizontal: theme.spacing.lg,
            marginBottom: theme.spacing.lg,
            shadowColor: theme.colors.text.primary,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 2,
          }}
        >
          <PostsFilter
            activeFilter={activeFilter}
            activeSport={activeSport}
            onFilterChange={handleFilterChange}
            onSportChange={handleSportChange}
            activeLocation={activeLocation}
            onLocationChange={handleLocationChange}
          />
        </View>

        <View
          style={{
            paddingHorizontal: theme.spacing.lg,
            flex: 1,
          }}
        >
          {/* FIXED: Pass memoized values and properly memoized onRefresh */}
          <PostsList
            filter={memoizedFilter}
            sport={memoizedSport}
            onRefresh={onRefresh}
          />
        </View>

        <View style={{ height: theme.spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}
