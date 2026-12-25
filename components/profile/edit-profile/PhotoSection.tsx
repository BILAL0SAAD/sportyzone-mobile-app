import React from "react";
import { useTranslation } from "react-i18next";

import { ProfileSection } from "./ProfileSection";
import { UploadPhoto } from "./UploadPhoto";

interface PhotoSectionProps {
  currentPhotoURL?: string | null;
  uid: string;
  onPhotoUpdate: (photoURL: string | null) => void;
}

export const PhotoSection: React.FC<PhotoSectionProps> = ({
  currentPhotoURL,
  uid,
  onPhotoUpdate,
}) => {
  const { t } = useTranslation();

  return (
    <ProfileSection
      title={t("profile.photo.title", "Profile Photo")}
      description={t(
        "profile.photo.description",
        "Add a photo to help others recognize you and make your profile more personal"
      )}
      icon="camera"
      spacing="normal"
    >
      <UploadPhoto
        currentPhotoURL={currentPhotoURL}
        uid={uid}
        onPhotoUpdate={onPhotoUpdate}
        size={140}
      />
    </ProfileSection>
  );
};
