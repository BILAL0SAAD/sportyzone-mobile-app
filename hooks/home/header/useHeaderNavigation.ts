// hooks/home/header/useHeaderNavigation.ts
import { useRouter } from "expo-router";
import { useCallback } from "react";

export const useHeaderNavigation = () => {
  const router = useRouter();

  const navigateToProfile = useCallback(() => {
    router.push("/profile");
  }, [router]);

  const navigateToSearch = useCallback(() => {
    router.push("/search");
  }, [router]);

  const navigateToNotifications = useCallback(() => {
    router.push("/notifications");
  }, [router]);

  return {
    navigateToProfile,
    navigateToSearch,
    navigateToNotifications,
  };
};
