// hooks/home/createPost/useCreatePostSubmit.ts
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { Alert } from "react-native";
import { PostFormData } from "../../../components/home/CreatePost/types";
import { useCreatePostValidation } from "./useCreatePostValidation";

export const useCreatePostSubmit = () => {
  const { t } = useTranslation();
  const { validateForm } = useCreatePostValidation();
  const [isLoading, setIsLoading] = useState(false);

  const submitPost = useCallback(
    async (formData: PostFormData, onSuccess: () => void) => {
      const errors = validateForm(formData);
      if (errors.length > 0) {
        Alert.alert(t("home.createPost.validationError"), errors.join("\n"), [
          { text: t("common.ok") },
        ]);
        return false;
      }

      setIsLoading(true);
      try {
        // Simulate API call - replace with actual API
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // TODO: Replace with actual API call
        // await createPost(formData);

        Alert.alert(t("common.success"), t("home.createPost.postCreated"), [
          { text: t("common.ok") },
        ]);
        onSuccess();
        return true;
      } catch (error) {
        console.error("Post creation error:", error);
        Alert.alert(
          t("common.error"),
          t("home.createPost.postCreationFailed"),
          [{ text: t("common.ok") }]
        );
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [validateForm, t]
  );

  return { submitPost, isLoading };
};
