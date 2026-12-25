// hooks/profile/usePhotoUpload.ts
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Alert } from "react-native";
import { useAppSelector } from "../../store";
import { SupabaseStorageService } from "../../supabase/storageService";

export const usePhotoUpload = () => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAppSelector((state) => state.auth);
  const { t } = useTranslation();

  const showPhotoOptions = (): Promise<string | null> => {
    return new Promise((resolve) => {
      Alert.alert(t("profile.photo.title"), t("profile.photo.selectOption"), [
        {
          text: t("common.cancel"),
          style: "cancel",
          onPress: () => resolve(null),
        },
        {
          text: t("profile.photo.camera"),
          onPress: async () => {
            try {
              const photoURL = await takePhoto();
              resolve(photoURL);
            } catch (err) {
              resolve(null);
            }
          },
        },
        {
          text: t("profile.photo.gallery"),
          onPress: async () => {
            try {
              const photoURL = await pickFromGallery();
              resolve(photoURL);
            } catch (err) {
              resolve(null);
            }
          },
        },
      ]);
    });
  };

  const pickFromGallery = async (): Promise<string | null> => {
    if (!user?.uid) {
      setError("No user found");
      return null;
    }

    try {
      setUploading(true);
      setError(null);

      const photoURL = await SupabaseStorageService.pickAndUploadImage(
        user.uid
      );
      return photoURL;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to upload photo";
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setUploading(false);
    }
  };

  const takePhoto = async (): Promise<string | null> => {
    if (!user?.uid) {
      setError("No user found");
      return null;
    }

    try {
      setUploading(true);
      setError(null);

      const photoURL = await SupabaseStorageService.takeCameraPhoto(user.uid);
      return photoURL;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to take photo";
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setUploading(false);
    }
  };

  const deletePhoto = async (): Promise<void> => {
    if (!user?.uid) {
      setError("No user found");
      return;
    }

    try {
      setUploading(true);
      setError(null);

      await SupabaseStorageService.deleteProfilePhoto(user.uid);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to delete photo";
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setUploading(false);
    }
  };

  return {
    uploading,
    error,
    showPhotoOptions,
    pickFromGallery,
    takePhoto,
    deletePhoto,
    clearError: () => setError(null),
  };
};
