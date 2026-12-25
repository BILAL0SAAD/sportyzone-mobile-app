// app/(tabs)/profile/_layout.tsx - CLEAN & WORKING
import { Stack } from "expo-router";

export default function ProfileLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
        gestureDirection: "horizontal",
        animation: "slide_from_right",
      }}
    >
      {/* Main profile screen */}
      <Stack.Screen
        name="index"
        options={{
          gestureEnabled: false, // Disable for main screen (it's a tab)
        }}
      />

      {/* Settings with gesture support */}
      <Stack.Screen
        name="settings"
        options={{
          gestureEnabled: true,
          animation: "slide_from_right",
        }}
      />

      {/* Settings sub-screens */}
      <Stack.Screen
        name="settings/change-password"
        options={{
          gestureEnabled: true,
          animation: "slide_from_right",
        }}
      />

      <Stack.Screen
        name="settings/privacy"
        options={{
          gestureEnabled: true,
          animation: "slide_from_right",
        }}
      />

      <Stack.Screen
        name="settings/payments"
        options={{
          gestureEnabled: true,
          animation: "slide_from_right",
        }}
      />

      <Stack.Screen
        name="settings/support"
        options={{
          gestureEnabled: true,
          animation: "slide_from_right",
        }}
      />
    </Stack>
  );
}
