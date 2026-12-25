// app/index.tsx
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { View } from "react-native";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    // Immediate redirect to auth/welcome as a fallback
    // AuthProvider will override this based on auth state
    router.replace("/auth/welcome");
  }, [router]);

  // Render nothing; AuthProvider handles the loading state
  return <View className="flex-1 bg-white" />;
}
