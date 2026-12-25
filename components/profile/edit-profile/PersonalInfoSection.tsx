// components/profile/edit-profile/PersonalInfoSection.tsx - COMPLETE WITH PHONE ERROR CALLBACK
import React from "react";
import { useTranslation } from "react-i18next";

import { DatePickerInput } from "./DatePickerInput";
import { FormInput } from "./FormInput";
import { LocationSelector } from "./LocationSelector";
import { PrivacyInput } from "./PrivacyInput";
import { ProfileSection } from "./ProfileSection";
import { SportSelector } from "./SportSelector";

interface PersonalInfoData {
  displayName: string;
  email: string;
  phoneNumber: string;
  location: string;
  dateOfBirth: string;
  preferredSport: string;
  emailPrivate: boolean;
  phonePrivate: boolean;
}

interface PersonalInfoSectionProps {
  data: PersonalInfoData;
  onUpdate: (field: keyof PersonalInfoData, value: string | boolean) => void;
  errors?: Partial<Record<keyof PersonalInfoData, string>>;
  onPhoneError?: (error: string | undefined) => void; // NEW: Phone error callback
}

export const PersonalInfoSection: React.FC<PersonalInfoSectionProps> = ({
  data,
  onUpdate,
  errors = {},
  onPhoneError, // NEW: Receive phone error callback
}) => {
  const { t } = useTranslation();

  return (
    <ProfileSection
      title={t("profile.form.personalInfo", "Personal Information")}
      description={t(
        "profile.form.personalInfoDesc",
        "Your basic profile information"
      )}
      icon="person"
    >
      <FormInput
        label={t("profile.form.displayName")}
        value={data.displayName}
        onChangeText={(text) => onUpdate("displayName", text)}
        required
        icon="at"
        maxLength={50}
        placeholder={t(
          "profile.form.displayNamePlaceholder",
          "Enter your display name"
        )}
        error={errors.displayName}
        autoCapitalize="words"
      />

      <PrivacyInput
        label={t("profile.form.email")}
        value={data.email}
        onChangeText={(text) => onUpdate("email", text)}
        isPrivate={data.emailPrivate}
        onPrivacyChange={(isPrivate) => onUpdate("emailPrivate", isPrivate)}
        icon="mail"
        required
        keyboardType="email-address"
        autoCapitalize="none"
        placeholder={t(
          "profile.form.emailPlaceholder",
          "your.email@example.com"
        )}
        error={errors.email}
      />

      <PrivacyInput
        label={t("profile.form.phoneNumber")}
        value={data.phoneNumber}
        onChangeText={(text) => onUpdate("phoneNumber", text)}
        isPrivate={data.phonePrivate}
        onPrivacyChange={(isPrivate) => onUpdate("phonePrivate", isPrivate)}
        icon="call"
        required
        keyboardType="phone-pad"
        placeholder={t("profile.form.phonePlaceholder", "12345678")}
        error={errors.phoneNumber}
        onErrorChange={onPhoneError} // NEW: Pass phone error callback
      />

      <LocationSelector
        label={t("profile.form.location")}
        value={data.location}
        onSelect={(location) => onUpdate("location", location)}
        icon="location"
        error={errors.location}
      />

      <SportSelector
        label={t("profile.form.preferredSport", "Preferred Sport")}
        value={data.preferredSport}
        onSelect={(sport) => onUpdate("preferredSport", sport)}
        icon="fitness"
        error={errors.preferredSport}
      />

      <DatePickerInput
        label={t("profile.form.dateOfBirth")}
        value={data.dateOfBirth}
        onSelect={(date) => onUpdate("dateOfBirth", date)}
        icon="calendar"
        error={errors.dateOfBirth}
      />
    </ProfileSection>
  );
};
