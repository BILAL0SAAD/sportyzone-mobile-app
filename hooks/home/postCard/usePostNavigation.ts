// hooks/home/postCard/usePostNavigation.ts
import { useRouter } from "expo-router";
import { useCallback } from "react";

export const usePostNavigation = () => {
  const router = useRouter();

  const navigateToProfile = useCallback(
    (userId: string) => {
      router.push(`/profile/${userId}`);
    },
    [router]
  );

  const navigateToChat = useCallback(
    (userId: string) => {
      router.push(`/chat/${userId}`);
    },
    [router]
  );

  const navigateToClub = useCallback(
    (teamName: string) => {
      router.push(`/club/${teamName}`);
    },
    [router]
  );

  return {
    navigateToProfile,
    navigateToChat,
    navigateToClub,
  };
};
