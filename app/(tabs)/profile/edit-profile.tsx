// app/profile/edit-profile.tsx - COMPLETE WITH PHONE VALIDATION
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BioSection } from "@/components/profile/edit-profile/BioSection";
import { EditProfileHeader } from "@/components/profile/edit-profile/EditProfileHeader";
import { PersonalInfoSection } from "@/components/profile/edit-profile/PersonalInfoSection";
import { PhotoSection } from "@/components/profile/edit-profile/PhotoSection";
import { SuccessFeedback } from "@/components/profile/edit-profile/SuccessFeedback";
import { auth } from "@/firebase/config";
import { useTheme } from "@/hooks/useTheme";
import { useAppDispatch, useAppSelector } from "@/store";
import {
  clearProfileError,
  fetchUserProfile,
  updateProfilePhoto,
  updateUserProfile,
} from "@/store/slices/profileSlice";
import { ProfileUpdateData } from "@/types/profile";

interface FormData {
  displayName: string;
  email: string;
  phoneNumber: string;
  bio: string;
  location: string;
  dateOfBirth: string;
  preferredSport: string;
  emailPrivate: boolean;
  phonePrivate: boolean;
}

interface FormErrors {
  displayName?: string;
  email?: string;
  phoneNumber?: string;
  bio?: string;
  location?: string;
  dateOfBirth?: string;
  preferredSport?: string;
}

export default function EditProfile() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { colors } = useTheme();

  const { profile, isLoading, isUpdating, error } = useAppSelector(
    (state) => state.profile
  );

  const [formData, setFormData] = useState<FormData>({
    displayName: "",
    email: "",
    phoneNumber: "",
    bio: "",
    location: "",
    dateOfBirth: "",
    preferredSport: "",
    emailPrivate: false,
    phonePrivate: false,
  });

  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [hasChanges, setHasChanges] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [phoneError, setPhoneError] = useState<string | undefined>(undefined); // NEW: Phone validation error

  const currentUser = auth.currentUser;

  // Load profile data
  useEffect(() => {
    if (currentUser?.uid) {
      dispatch(fetchUserProfile(currentUser.uid));
    }
  }, [dispatch, currentUser?.uid]);

  // Update form when profile loads
  useEffect(() => {
    if (profile) {
      const newFormData = {
        displayName: profile.displayName || "",
        email: profile.email || "",
        phoneNumber: profile.phoneNumber || "",
        bio: profile.bio || "",
        location: profile.location || "",
        dateOfBirth: profile.dateOfBirth || "",
        preferredSport: profile.preferredSport || "",
        emailPrivate: profile.emailPrivate || false,
        phonePrivate: profile.phonePrivate || false,
      };
      setFormData(newFormData);
      setHasChanges(false);
    }
  }, [profile]);

  // Handle errors
  useEffect(() => {
    if (error) {
      Alert.alert(t("profile.error.updateFailed"), error);
      dispatch(clearProfileError());
    }
  }, [error, dispatch, t]);

  // Form validation
  const validateForm = (): boolean => {
    const errors: FormErrors = {};

    // Required fields
    if (!formData.displayName.trim()) {
      errors.displayName = t("profile.validation.required");
    } else if (formData.displayName.length < 2) {
      errors.displayName = t("profile.validation.displayNameTooShort");
    } else if (formData.displayName.length > 50) {
      errors.displayName = t("profile.validation.displayNameTooLong");
    }

    // Email validation
    if (formData.email && !isValidEmail(formData.email)) {
      errors.email = t("profile.validation.invalidEmail");
    }

    // Phone validation - UPDATED
    if (formData.phoneNumber && !isValidPhone(formData.phoneNumber)) {
      errors.phoneNumber = t("profile.validation.invalidPhone");
    }

    // Bio length
    if (formData.bio.length > 500) {
      errors.bio = t("profile.validation.bioTooLong");
    }

    // Date of birth validation
    if (formData.dateOfBirth && !isValidDate(formData.dateOfBirth)) {
      errors.dateOfBirth = t(
        "profile.validation.invalidDate",
        "Please enter a valid date"
      );
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Validation helpers
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isValidPhone = (phone: string): boolean => {
    if (!phone) return true; // Empty is valid (optional field)
    const cleaned = phone.replace("+9639", "");
    return cleaned.length === 8 && /^\d+$/.test(cleaned);
  };

  const isValidDate = (date: string): boolean => {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(date)) return false;

    const parsedDate = new Date(date);
    return parsedDate instanceof Date && !isNaN(parsedDate.getTime());
  };

  // Update form field
  const updateField = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setHasChanges(true);

    // Clear error for this field (only for string fields)
    if (typeof value === "string" && formErrors[field as keyof FormErrors]) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  // Handle save - UPDATED WITH PHONE VALIDATION CHECK
  const handleSave = async () => {
    if (!currentUser?.uid) {
      Alert.alert(t("profile.error.updateFailed"), "No user authenticated");
      return;
    }

    // NEW: Check for phone validation errors
    if (phoneError) {
      Alert.alert(
        t("profile.error.validationFailed", "Validation Error"),
        t(
          "profile.error.fixErrorsFirst",
          "Please complete the phone number or leave it empty."
        )
      );
      return;
    }

    if (!validateForm()) {
      return;
    }

    // Create updates object, only including fields that have values
    const updates: ProfileUpdateData = {};

    // Always include displayName (required field)
    updates.displayName = formData.displayName.trim();

    // Only include optional fields if they have values
    if (formData.email.trim()) {
      updates.email = formData.email.trim();
    }

    if (formData.phoneNumber.trim()) {
      updates.phoneNumber = formData.phoneNumber.trim();
    }

    if (formData.bio.trim()) {
      updates.bio = formData.bio.trim();
    }

    if (formData.location.trim()) {
      updates.location = formData.location.trim();
    }

    if (formData.dateOfBirth.trim()) {
      updates.dateOfBirth = formData.dateOfBirth.trim();
    }

    if (formData.preferredSport.trim()) {
      updates.preferredSport = formData.preferredSport.trim();
    }

    // Always include privacy settings (boolean values)
    updates.emailPrivate = formData.emailPrivate;
    updates.phonePrivate = formData.phonePrivate;

    console.log("📝 Updates being sent:", updates);

    try {
      await dispatch(
        updateUserProfile({ uid: currentUser.uid, updates })
      ).unwrap();

      setHasChanges(false);
      setShowSuccess(true);
    } catch (error) {
      console.error("Profile update error:", error);
    }
  };

  // Handle photo update
  const handlePhotoUpdate = async (photoURL: string | null) => {
    if (!currentUser?.uid) return;

    try {
      await dispatch(
        updateProfilePhoto({ uid: currentUser.uid, photoURL })
      ).unwrap();
    } catch (error) {
      console.error("Photo update error:", error);
      Alert.alert(
        t("profile.error.photoUploadFailed"),
        "Failed to update profile photo"
      );
    }
  };

  // Handle cancel with unsaved changes check
  const handleCancel = () => {
    if (hasChanges) {
      Alert.alert(t("profile.form.cancel"), t("profile.form.cancelMessage"), [
        { text: t("profile.form.keepEditing"), style: "cancel" },
        {
          text: t("profile.form.discard"),
          style: "destructive",
          onPress: () => router.back(),
        },
      ]);
    } else {
      router.back();
    }
  };

  // Loading state
  if (isLoading || !profile) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: colors.background.primary,
        }}
      >
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ActivityIndicator size="large" color={colors.brand.primary} />
          <Text
            style={{
              marginTop: 16,
              fontSize: 16,
              color: colors.text.secondary,
            }}
          >
            {t("profile.loading")}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.background.primary,
      }}
    >
      {/* Success Feedback */}
      <SuccessFeedback
        visible={showSuccess}
        message={t("profile.form.updateSuccess")}
        onHide={() => setShowSuccess(false)}
      />

      {/* Header - UPDATED WITH ERROR STATE */}
      <EditProfileHeader
        hasChanges={hasChanges}
        isUpdating={isUpdating}
        onSave={handleSave}
        onCancel={handleCancel}
        hasErrors={!!phoneError} // NEW: Pass phone error state
      />

      {/* Content */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Photo Section */}
          <PhotoSection
            currentPhotoURL={profile.photoURL}
            uid={currentUser!.uid}
            onPhotoUpdate={handlePhotoUpdate}
          />

          {/* Personal Information - UPDATED WITH PHONE ERROR CALLBACK */}
          <PersonalInfoSection
            data={{
              displayName: formData.displayName,
              email: formData.email,
              phoneNumber: formData.phoneNumber,
              location: formData.location,
              dateOfBirth: formData.dateOfBirth,
              preferredSport: formData.preferredSport,
              emailPrivate: formData.emailPrivate,
              phonePrivate: formData.phonePrivate,
            }}
            onUpdate={updateField}
            errors={formErrors}
            onPhoneError={setPhoneError} // NEW: Phone error callback
          />

          {/* Bio Section */}
          <BioSection
            data={{
              bio: formData.bio,
            }}
            onUpdate={updateField}
            errors={formErrors}
          />

          {/* Bottom Spacing */}
          <View style={{ height: 80 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
