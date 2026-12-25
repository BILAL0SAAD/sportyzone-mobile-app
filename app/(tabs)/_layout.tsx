// app/(tabs)/_layout.tsx - Updated for Profile Stack
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { Platform } from "react-native";
import { useTheme } from "../../hooks/useTheme";

export default function TabsLayout() {
  const theme = useTheme();

  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false, // Hide labels completely
        tabBarActiveTintColor: theme.colors.brand.primary, // #05a759
        tabBarInactiveTintColor: theme.colors.text.placeholder, // #6B7280 light/dark
        tabBarStyle: {
          backgroundColor: theme.colors.background.card, // #FFFFFF light, #111827 dark
          borderTopWidth: 1,
          borderTopColor: theme.colors.border.primary, // rgba(0,0,0,0.1) light, rgba(255,255,255,0.1) dark
          height: 75,
          paddingBottom: theme.spacing.sm, // 8px
          paddingTop: theme.spacing.xs, // 4px
        },
        headerShown: false,
        // Enable gestures for better navigation (especially on iOS)
        ...(Platform.OS === "ios" && {
          gestureEnabled: true,
          gestureDirection: "horizontal",
        }),
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
          tabBarAccessibilityLabel: "Home tab",
        }}
      />
      <Tabs.Screen
        name="fields"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="football" size={size} color={color} />
          ),
          tabBarAccessibilityLabel: "Fields tab",
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
          tabBarAccessibilityLabel: "Profile tab",
          // Hide tab bar on settings screens for cleaner UX
          href: {
            pathname: "/(tabs)/profile",
            params: {},
          },
        }}
      />
    </Tabs>
  );
}
