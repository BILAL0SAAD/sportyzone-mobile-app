// components/auth/forgot-password/ForgotPasswordForm.tsx - FIXED
// ============================================================================
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Keyboard,
  Modal,
  Pressable,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Button from "../../../components/common/Button";
import { useLanguage } from "../../../contexts/LanguageContext";
import { AppDispatch, RootState } from "../../../store";
import { clearError, sendPasswordReset } from "../../../store/slices/authSlice";

type Props = {
  scaleFont: (size: number) => number;
  email: string;
  setEmail: (text: string) => void;
};

export default function ForgotPasswordForm({
  scaleFont,
  email,
  setEmail,
}: Props) {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error: reduxError } = useSelector(
    (state: RootState) => state.auth
  );
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  const [emailLocalError, setEmailLocalError] = useState<string | null>(null);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [successModalVisible, setSuccessModalVisible] = useState(false);

  const validateEmailInput = (text: string): boolean => {
    if (!text.trim()) {
      setEmailLocalError(t("validation.emailRequired"));
      return false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
      setEmailLocalError(t("validation.emailInvalid"));
      return false;
    }
    setEmailLocalError(null);
    return true;
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    dispatch(clearError());
    if (attemptedSubmit) {
      validateEmailInput(text);
    }
  };

  const handleEmailBlur = () => {
    validateEmailInput(email);
  };

  const handleResetPassword = async () => {
    setAttemptedSubmit(true);
    dispatch(clearError());
    const isEmailValid = validateEmailInput(email);

    if (isEmailValid) {
      const result = await dispatch(sendPasswordReset(email));
      if (sendPasswordReset.fulfilled.match(result)) {
        setSuccessModalVisible(true);
      }
    }
  };

  const displayError = reduxError || emailLocalError;

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="flex-1">
        {/* Email Field */}
        <View className="mb-4">
          <Text
            className={`mb-1 text-base text-black ${
              isRTL ? "text-right" : "text-left"
            }`}
          >
            {t("auth.forgotPassword.form.emailLabel")}
          </Text>
          <View
            className={`h-12 flex-row items-center rounded-lg border ${
              emailLocalError && attemptedSubmit
                ? "border-red-500"
                : "border-gray-300"
            } px-4 ${isRTL ? "flex-row-reverse" : "flex-row"}`}
          >
            <TextInput
              className={`flex-1 text-base text-black ${
                isRTL ? "text-left" : "text-left"
              }`}
              placeholder={t("auth.forgotPassword.form.emailPlaceholder")}
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={handleEmailChange}
              onBlur={handleEmailBlur}
              textAlign={isRTL ? "right" : "left"}
            />
          </View>
          {emailLocalError && (attemptedSubmit || emailLocalError) && (
            <Text className="text-red-500 text-sm mt-1">{emailLocalError}</Text>
          )}
        </View>

        {/* Submit Button - ✅ FIXED: className → style */}
        <Button
          title={
            loading
              ? t("auth.forgotPassword.actions.sending")
              : t("auth.forgotPassword.actions.sendResetEmail")
          }
          onPress={handleResetPassword}
          disabled={loading || !!emailLocalError}
          style={{
            marginVertical: 16,
            paddingVertical: 12,
          }}
        />

        {/* Error Message */}
        {displayError && (
          <Text className="mb-4 text-center text-sm text-red-500">
            {displayError}
          </Text>
        )}

        {/* Back to Login Link */}
        <Pressable
          onPress={() => router.push("/auth/login")}
          className="mt-2 self-center"
        >
          <Text className="text-sm text-green-600 underline">
            {t("auth.forgotPassword.actions.backToLogin")}
          </Text>
        </Pressable>

        {/* Success Modal */}
        <Modal
          transparent
          animationType="slide"
          visible={successModalVisible}
          onRequestClose={() => setSuccessModalVisible(false)}
        >
          <View className="flex-1 justify-center items-center bg-black/50">
            <View className="bg-white w-5/6 rounded-xl p-6">
              <Text className="text-xl font-semibold text-center text-green-700 mb-4">
                {t("auth.forgotPassword.success.title")}
              </Text>
              <Text className="text-base text-gray-700 text-center mb-6">
                {t("auth.forgotPassword.success.message")}
              </Text>
              {/* ✅ FIXED: className → style for modal button too */}
              <Button
                title={t("auth.forgotPassword.actions.backToLogin")}
                onPress={() => {
                  setSuccessModalVisible(false);
                  router.push("/auth/login");
                }}
                style={{
                  marginTop: 8,
                }}
              />
            </View>
          </View>
        </Modal>
      </View>
    </TouchableWithoutFeedback>
  );
}
