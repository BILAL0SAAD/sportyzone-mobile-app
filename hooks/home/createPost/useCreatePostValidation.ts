// hooks/home/createPost/useCreatePostValidation.ts
import { useTranslation } from "react-i18next";
import { PostFormData } from "../../../components/home/CreatePost/types";

export const useCreatePostValidation = () => {
  const { t } = useTranslation();

  const validateForm = (formData: PostFormData): string[] => {
    const errors: string[] = [];

    if (!formData.postType) errors.push(t("home.createPost.selectPostType"));
    if (!formData.selectedSport) errors.push(t("home.createPost.selectSport"));
    if (!formData.content.trim())
      errors.push(t("home.createPost.describeGameRequired"));
    if (formData.postType === "need_player" && !formData.playersNeeded) {
      errors.push(t("home.createPost.specifyPlayers"));
    }
    if (!formData.skillLevel)
      errors.push(t("home.createPost.selectSkillLevel"));
    if (!formData.selectedBooking)
      errors.push(t("home.createPost.selectBookingRequired"));

    return errors;
  };

  return { validateForm };
};
