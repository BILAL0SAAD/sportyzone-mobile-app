// components/auth/login/LoginForm.tsx - Updated to use modular translations
// ============================================================================
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useLanguage } from "../../../contexts/LanguageContext";
import { RootState } from "../../../store";
import { clearError } from "../../../store/slices/authSlice";
import Button from "../../common/Button";

type Props = {
  scaleFont: (size: number) => number;
  email: string;
  setEmail: (text: string) => void;
  password: string;
  setPassword: (text: string) => void;
  isPasswordShown: boolean;
  setIsPasswordShown: React.Dispatch<React.SetStateAction<boolean>>;
  onSubmit: () => Promise<void>;
  loading: boolean;
};

export default function LoginForm({
  scaleFont,
  email,
  setEmail,
  password,
  setPassword,
  isPasswordShown,
  setIsPasswordShown,
  onSubmit,
  loading,
}: Props) {
  const router = useRouter();
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const dispatch = useDispatch();

  const { error: reduxError } = useSelector((state: RootState) => state.auth);

  const [emailLocalError, setEmailLocalError] = useState<string | null>(null);
  const [passwordLocalError, setPasswordLocalError] = useState<string | null>(
    null
  );
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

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

  const validatePasswordInput = (text: string): boolean => {
    if (!text) {
      setPasswordLocalError(t("validation.passwordRequired"));
      return false;
    } else if (text.length < 6) {
      setPasswordLocalError(t("validation.passwordMinLength", { min: 6 }));
      return false;
    } else if (text.length > 15) {
      setPasswordLocalError(t("validation.passwordMaxLength", { max: 15 }));
      return false;
    }
    setPasswordLocalError(null);
    return true;
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    dispatch(clearError());
    if (attemptedSubmit) {
      validateEmailInput(text);
    }
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    dispatch(clearError());
    if (attemptedSubmit) {
      validatePasswordInput(text);
    }
  };

  const handleEmailBlur = () => {
    validateEmailInput(email);
  };

  const handlePasswordBlur = () => {
    validatePasswordInput(password);
  };

  const handlePressSubmit = async () => {
    setAttemptedSubmit(true);
    const isEmailValid = validateEmailInput(email);
    const isPasswordValid = validatePasswordInput(password);

    if (isEmailValid && isPasswordValid) {
      try {
        await onSubmit();
        setEmailLocalError(null);
        setPasswordLocalError(null);
        if (reduxError === "errors.firebase.invalidCredential") {
          router.push({
            pathname: "/auth/verify-email",
            params: { email },
          });
        }
      } catch (error) {
        console.error("Login error in form:", error);
      }
    }
  };

  const displayError = reduxError || emailLocalError || passwordLocalError;

  return (
    <>
      <View className="mb-4">
        <Text
          className={`mb-1 text-base text-black ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          {t("auth.login.form.emailLabel")}
        </Text>
        <View
          className={`h-12 flex-row items-center rounded-lg border ${
            emailLocalError && attemptedSubmit
              ? "border-red-500"
              : "border-gray-300"
          } px-4 ${isRTL ? "flex-row-reverse" : ""}`}
        >
          <TextInput
            className="flex-1 text-base text-black text-left"
            placeholder={t("auth.login.form.emailPlaceholder")}
            placeholderTextColor="#9CA3AF"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={handleEmailChange}
            onBlur={handleEmailBlur}
            textAlign="left"
          />
        </View>
        {emailLocalError && (attemptedSubmit || emailLocalError) && (
          <Text className="text-red-500 text-sm mt-1">{emailLocalError}</Text>
        )}
      </View>

      <View className="mb-4">
        <Text
          className={`mb-1 text-base text-black ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          {t("auth.login.form.passwordLabel")}
        </Text>
        <View
          className={`relative h-12 flex-row items-center rounded-lg border ${
            passwordLocalError && attemptedSubmit
              ? "border-red-500"
              : "border-gray-300"
          } px-4 ${isRTL ? "flex-row-reverse" : ""}`}
        >
          <TextInput
            className="flex-1 text-base text-black text-left"
            placeholder={t("auth.login.form.passwordPlaceholder")}
            placeholderTextColor="#9CA3AF"
            secureTextEntry={!isPasswordShown}
            autoCapitalize="none"
            value={password}
            onChangeText={handlePasswordChange}
            onBlur={handlePasswordBlur}
            textAlign="left"
            maxLength={15}
          />
          <TouchableOpacity
            className={`absolute ${isRTL ? "right-4" : "right-4"}`}
            onPress={() => setIsPasswordShown((prev) => !prev)}
          >
            <Ionicons
              name={isPasswordShown ? "eye-off" : "eye"}
              size={scaleFont(20)}
              color="#6B7280"
            />
          </TouchableOpacity>
        </View>
        {passwordLocalError && (attemptedSubmit || passwordLocalError) && (
          <Text className="text-red-500 text-sm mt-1">
            {passwordLocalError}
          </Text>
        )}
        <Pressable
          onPress={() => router.push("/auth/forgot-password")}
          className={`mt-3 ${isRTL ? "self-start" : "self-end"}`}
        >
          <Text className="text-sm text-green-600 underline">
            {t("auth.login.form.forgotPassword")}
          </Text>
        </Pressable>
      </View>

      {displayError && (
        <Text className="mb-4 text-center text-sm text-red-500">
          {displayError}
        </Text>
      )}

      <Button
        title={
          loading
            ? t("auth.login.actions.loggingIn")
            : t("auth.login.actions.loginButton")
        }
        onPress={handlePressSubmit}
        disabled={loading}
        className="my-4 py-3"
      />
    </>
  );
}
