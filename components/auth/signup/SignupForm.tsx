// Updated SignupForm.tsx with username field
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";
import { useLanguage } from "../../../contexts/LanguageContext";
import { clearError } from "../../../store/slices/authSlice";

interface SignupFormProps {
  username: string;
  setUsername: (username: string) => void;
  email: string;
  setEmail: (email: string) => void;
  phone: string;
  setPhone: (phone: string) => void;
  password: string;
  setPassword: (password: string) => void;
  isPasswordShown: boolean;
  setIsPasswordShown: (shown: boolean) => void;
  loading: boolean;
  usernameLocalError: string | null;
  setUsernameLocalError: React.Dispatch<React.SetStateAction<string | null>>;
  emailLocalError: string | null;
  setEmailLocalError: React.Dispatch<React.SetStateAction<string | null>>;
  phoneLocalError: string | null;
  setPhoneLocalError: React.Dispatch<React.SetStateAction<string | null>>;
  passwordLocalError: string | null;
  setPasswordLocalError: React.Dispatch<React.SetStateAction<string | null>>;
  attemptedSubmit: boolean;
}

const SignupForm: React.FC<SignupFormProps> = ({
  username,
  setUsername,
  email,
  setEmail,
  phone,
  setPhone,
  password,
  setPassword,
  isPasswordShown,
  setIsPasswordShown,
  loading,
  usernameLocalError,
  setUsernameLocalError,
  emailLocalError,
  setEmailLocalError,
  phoneLocalError,
  setPhoneLocalError,
  passwordLocalError,
  setPasswordLocalError,
  attemptedSubmit,
}) => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const dispatch = useDispatch();
  const [isCheckingUsername, setIsCheckingUsername] = useState(false);

  const validateUsernameInput = async (text: string) => {
    if (!text.trim()) {
      setUsernameLocalError(t("validation.usernameRequired"));
      return false;
    }
    if (text.length < 3) {
      setUsernameLocalError(t("validation.usernameMinLength", { min: 3 }));
      return false;
    }
    if (text.length > 20) {
      setUsernameLocalError(t("validation.usernameMaxLength", { max: 20 }));
      return false;
    }
    if (!/^[a-zA-Z0-9_]+$/.test(text)) {
      setUsernameLocalError(t("validation.usernameInvalid"));
      return false;
    }

    // Check if username is available (optional - can be done on submit)
    if (text.length >= 3) {
      setIsCheckingUsername(true);
      try {
        // Add your username availability check here
        // const isAvailable = await checkUsernameAvailability(text);
        // if (!isAvailable) {
        //   setUsernameLocalError(t("validation.usernameTaken"));
        //   return false;
        // }
      } catch (error) {
        console.error("Username check failed:", error);
      } finally {
        setIsCheckingUsername(false);
      }
    }

    setUsernameLocalError(null);
    return true;
  };

  const validateEmailInput = (text: string) => {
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

  const validatePhoneInput = (text: string) => {
    if (!text.trim()) {
      setPhoneLocalError(t("validation.phoneRequired"));
      return false;
    }
    if (!/^\d{9}$/.test(text)) {
      setPhoneLocalError(t("validation.phoneInvalid"));
      return false;
    }
    setPhoneLocalError(null);
    return true;
  };

  const validatePasswordInput = (text: string) => {
    if (!text) {
      setPasswordLocalError(t("validation.passwordRequired"));
      return false;
    }
    if (text.length < 6) {
      setPasswordLocalError(t("validation.passwordMinLength", { min: 6 }));
      return false;
    }
    if (text.length > 15) {
      setPasswordLocalError(t("validation.passwordMaxLength", { max: 15 }));
      return false;
    }
    if (!/[A-Z]/.test(text)) {
      setPasswordLocalError(t("validation.passwordUppercase"));
      return false;
    }
    if (!/[a-z]/.test(text)) {
      setPasswordLocalError(t("validation.passwordLowercase"));
      return false;
    }
    if (!/[0-9]/.test(text)) {
      setPasswordLocalError(t("validation.passwordNumber"));
      return false;
    }
    setPasswordLocalError(null);
    return true;
  };

  return (
    <>
      {/* Username */}
      <View className="mb-4">
        <Text
          className={`mb-2 text-base text-black ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          {t("auth.signup.form.usernameLabel")}
        </Text>
        <View
          className={`h-12 flex-row items-center rounded-lg border ${
            usernameLocalError && attemptedSubmit
              ? "border-red-500"
              : "border-gray-300"
          } px-4 ${isRTL ? "flex-row-reverse" : ""}`}
        >
          <TextInput
            className="flex-1 text-black"
            placeholder={t("auth.signup.form.usernamePlaceholder")}
            placeholderTextColor="#6b7280"
            autoCapitalize="none"
            value={username}
            onChangeText={(text) => {
              setUsername(text);
              dispatch(clearError());
              if (attemptedSubmit) validateUsernameInput(text);
            }}
            onBlur={() => validateUsernameInput(username)}
            textAlign="left"
            editable={!loading}
            maxLength={20}
          />
          {isCheckingUsername && (
            <Ionicons name="hourglass" size={16} color="#6b7280" />
          )}
        </View>
        {usernameLocalError && (attemptedSubmit || usernameLocalError) && (
          <Text className="text-red-500 text-sm mt-1">
            {usernameLocalError}
          </Text>
        )}
        <Text className="text-xs text-gray-500 mt-1">
          {t("auth.signup.form.usernameHelper")}
        </Text>
      </View>

      {/* Email */}
      <View className="mb-4">
        <Text
          className={`mb-2 text-base text-black ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          {t("auth.signup.form.emailLabel")}
        </Text>
        <View
          className={`h-12 flex-row items-center rounded-lg border ${
            emailLocalError && attemptedSubmit
              ? "border-red-500"
              : "border-gray-300"
          } px-4 ${isRTL ? "flex-row-reverse" : ""}`}
        >
          <TextInput
            className="flex-1 text-black"
            placeholder={t("auth.signup.form.emailPlaceholder")}
            placeholderTextColor="#6b7280"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              dispatch(clearError());
              if (attemptedSubmit) validateEmailInput(text);
            }}
            onBlur={() => validateEmailInput(email)}
            textAlign="left"
            editable={!loading}
          />
        </View>
        {emailLocalError && (attemptedSubmit || emailLocalError) && (
          <Text className="text-red-500 text-sm mt-1">{emailLocalError}</Text>
        )}
      </View>

      {/* Phone with Syrian Flag & Fixed +963 */}
      <View className="mb-4">
        <Text
          className={`mb-2 text-base text-black ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          {t("auth.signup.form.phoneLabel")}
        </Text>
        <View
          className={`h-12 flex-row items-center rounded-lg border ${
            phoneLocalError && attemptedSubmit
              ? "border-red-500"
              : "border-gray-300"
          } px-2 ${isRTL ? "" : ""}`}
        >
          <Text className="ml-2 mr-2 text-lg">🇸🇾</Text>
          <Text className="text-base text-black mr-2">+963</Text>
          <TextInput
            className="flex-1 text-black"
            placeholder="9XXXXXXXX"
            placeholderTextColor="#6b7280"
            keyboardType="number-pad"
            value={phone}
            onChangeText={(text) => {
              setPhone(text);
              dispatch(clearError());
              if (attemptedSubmit) validatePhoneInput(text);
            }}
            onBlur={() => validatePhoneInput(phone)}
            maxLength={9}
            editable={!loading}
          />
        </View>
        {phoneLocalError && (attemptedSubmit || phoneLocalError) && (
          <Text className="text-red-500 text-sm mt-1">{phoneLocalError}</Text>
        )}
        <Text className="text-xs text-gray-500 mt-1">
          {t("auth.signup.form.phoneHelper")}
        </Text>
      </View>

      {/* Password */}
      <View className="mb-4">
        <Text
          className={`mb-2 text-base text-black ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          {t("auth.signup.form.passwordLabel")}
        </Text>
        <View
          className={`relative h-12 flex-row items-center rounded-lg border ${
            passwordLocalError && attemptedSubmit
              ? "border-red-500"
              : "border-gray-300"
          } px-4 ${isRTL ? "flex-row-reverse" : ""}`}
        >
          <TextInput
            className="flex-1 text-black"
            placeholder={t("auth.signup.form.passwordPlaceholder")}
            placeholderTextColor="#6b7280"
            secureTextEntry={!isPasswordShown}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              dispatch(clearError());
              if (attemptedSubmit) validatePasswordInput(text);
            }}
            onBlur={() => validatePasswordInput(password)}
            maxLength={15}
            editable={!loading}
          />
          <TouchableOpacity
            onPress={() => setIsPasswordShown(!isPasswordShown)}
            className={isRTL ? "absolute right-4" : "absolute right-4"}
            disabled={loading}
          >
            <Ionicons
              name={isPasswordShown ? "eye-off" : "eye"}
              size={22}
              color="gray"
            />
          </TouchableOpacity>
        </View>
        {passwordLocalError && (attemptedSubmit || passwordLocalError) && (
          <Text className="text-red-500 text-sm mt-1">
            {passwordLocalError}
          </Text>
        )}

        {/* Password Requirements */}
        <View className="mt-2">
          <Text className="text-xs text-gray-600 mb-1">
            {t("auth.signup.passwordRequirements.title")}
          </Text>
          <Text className="text-xs text-gray-500">
            • {t("auth.signup.passwordRequirements.minLength")}
          </Text>
          <Text className="text-xs text-gray-500">
            • {t("auth.signup.passwordRequirements.uppercase")}
          </Text>
          <Text className="text-xs text-gray-500">
            • {t("auth.signup.passwordRequirements.lowercase")}
          </Text>
          <Text className="text-xs text-gray-500">
            • {t("auth.signup.passwordRequirements.number")}
          </Text>
        </View>
      </View>
    </>
  );
};

export default SignupForm;
