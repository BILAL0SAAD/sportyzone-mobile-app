// hooks/profile/usePasswordChange.ts
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ProfileService } from "../../firebase/profileService";
import { PasswordChangeData } from "../../types/profile/settings";

export const usePasswordChange = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation();

  const validatePasswords = (data: PasswordChangeData): string | null => {
    if (!data.currentPassword) {
      return t("validation.currentPasswordRequired");
    }
    if (!data.newPassword) {
      return t("validation.newPasswordRequired");
    }
    if (data.newPassword.length < 6) {
      return t("validation.passwordMinLength", { min: 6 });
    }
    if (data.newPassword !== data.confirmPassword) {
      return t("validation.passwordsDoNotMatch");
    }
    if (data.currentPassword === data.newPassword) {
      return t("validation.passwordMustBeDifferent");
    }
    return null;
  };

  const changePassword = async (data: PasswordChangeData): Promise<void> => {
    const validationError = validatePasswords(data);
    if (validationError) {
      setError(validationError);
      throw new Error(validationError);
    }

    try {
      setLoading(true);
      setError(null);

      await ProfileService.changePassword(data);
    } catch (err) {
      let errorMessage = t("profile.password.changeError");

      if (err instanceof Error) {
        if (err.message.includes("wrong-password")) {
          errorMessage = t("validation.currentPasswordIncorrect");
        } else if (err.message.includes("too-many-requests")) {
          errorMessage = t("validation.tooManyAttempts");
        } else {
          errorMessage = err.message;
        }
      }

      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    changePassword,
    clearError: () => setError(null),
  };
};
