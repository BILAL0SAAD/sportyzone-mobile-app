// hooks/home/createPost/useCreatePostForm.ts
import { useCallback, useState } from "react";
import {
  PostFormData,
  PostType,
  SkillLevel,
  Sport,
} from "../../../components/home/CreatePost/types";

export const useCreatePostForm = () => {
  const [formData, setFormData] = useState<PostFormData>({
    postType: "need_player",
    selectedSport: "football",
    content: "",
    selectedBooking: null,
    playersNeeded: "1",
    skillLevel: "intermediate",
  });

  const updateFormData = useCallback((updates: Partial<PostFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  }, []);

  const setPostType = useCallback(
    (postType: PostType) => {
      updateFormData({ postType });
    },
    [updateFormData]
  );

  const setSelectedSport = useCallback(
    (selectedSport: Sport) => {
      updateFormData({ selectedSport, selectedBooking: null }); // Reset booking when sport changes
    },
    [updateFormData]
  );

  const setContent = useCallback(
    (content: string) => {
      updateFormData({ content });
    },
    [updateFormData]
  );

  const setSelectedBooking = useCallback(
    (selectedBooking: string | null) => {
      updateFormData({ selectedBooking });
    },
    [updateFormData]
  );

  const setPlayersNeeded = useCallback(
    (playersNeeded: string) => {
      updateFormData({ playersNeeded });
    },
    [updateFormData]
  );

  const setSkillLevel = useCallback(
    (skillLevel: SkillLevel) => {
      updateFormData({ skillLevel });
    },
    [updateFormData]
  );

  const resetForm = useCallback(() => {
    setFormData({
      postType: "need_player",
      selectedSport: "football",
      content: "",
      selectedBooking: null,
      playersNeeded: "1",
      skillLevel: "intermediate",
    });
  }, []);

  return {
    formData,
    setPostType,
    setSelectedSport,
    setContent,
    setSelectedBooking,
    setPlayersNeeded,
    setSkillLevel,
    resetForm,
  };
};
