// components/profile/edit-profile/BioSection.tsx - UPDATED (removed website)
import React from "react";
import { useTranslation } from "react-i18next";

import { FormInput } from "./FormInput";
import { ProfileSection } from "./ProfileSection";

interface BioData {
  bio: string;
}

interface BioSectionProps {
  data: BioData;
  onUpdate: (field: keyof BioData, value: string) => void;
  errors?: Partial<Record<keyof BioData, string>>;
}

export const BioSection: React.FC<BioSectionProps> = ({
  data,
  onUpdate,
  errors = {},
}) => {
  const { t } = useTranslation();

  return (
    <ProfileSection
      title={t("profile.form.aboutYou", "About You")}
      description={t(
        "profile.form.aboutYouDesc",
        "Tell others about your interests and experience"
      )}
      icon="document-text"
    >
      <FormInput
        label={t("profile.form.bio")}
        value={data.bio}
        onChangeText={(text) => onUpdate("bio", text)}
        icon="chatbubbles"
        multiline
        maxLength={500}
        placeholder={t("profile.form.bioPlaceholder")}
        error={errors.bio}
        description={t(
          "profile.form.bioDesc",
          "Share your sports experience, interests, or anything that helps others get to know you"
        )}
      />
    </ProfileSection>
  );
};
