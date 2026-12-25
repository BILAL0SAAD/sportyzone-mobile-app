// app/auth/signup.tsx - Updated with username support
import LanguageToggle from "@/components/common/LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import RedirectToLogin from "../../components/auth/signup/RedirectToLogin";
import SignupForm from "../../components/auth/signup/SignupForm";
import SocialAuth from "../../components/auth/signup/SocialAuth";
import TermsCheckbox from "../../components/auth/signup/TermsCheckbox";
import Button from "../../components/common/Button";
import { useAppDispatch, useAppSelector } from "../../store/index";
import { clearError, register } from "../../store/slices/authSlice";

const SignupScreen = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { loading, error: reduxError } = useAppSelector((state) => state.auth);
  const insets = useSafeAreaInsets();

  // Form state - Added username
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordShown, setIsPasswordShown] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Local validation errors - Added username error
  const [usernameLocalError, setUsernameLocalError] = useState<string | null>(
    null
  );
  const [emailLocalError, setEmailLocalError] = useState<string | null>(null);
  const [phoneLocalError, setPhoneLocalError] = useState<string | null>(null);
  const [passwordLocalError, setPasswordLocalError] = useState<string | null>(
    null
  );
  const [termsLocalError, setTermsLocalError] = useState<string | null>(null);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const displayError =
    reduxError ||
    usernameLocalError ||
    emailLocalError ||
    phoneLocalError ||
    passwordLocalError ||
    termsLocalError;

  // Username validation function
  const validateUsername = (text: string): boolean => {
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
    setUsernameLocalError(null);
    return true;
  };

  const validateEmail = (text: string): boolean => {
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

  const validatePhone = (text: string): boolean => {
    if (!text.trim()) {
      setPhoneLocalError(t("validation.phoneRequired"));
      return false;
    }
    // Updated for 9-digit Syrian phone numbers
    if (!/^\d{9}$/.test(text)) {
      setPhoneLocalError(t("validation.phoneInvalid"));
      return false;
    }
    setPhoneLocalError(null);
    return true;
  };

  const validatePassword = (text: string): boolean => {
    if (!text) {
      setPasswordLocalError(t("validation.passwordRequired"));
      return false;
    } else if (text.length < 6) {
      setPasswordLocalError(t("validation.passwordMinLength", { min: 6 }));
      return false;
    } else if (text.length > 15) {
      setPasswordLocalError(t("validation.passwordMaxLength", { max: 15 }));
      return false;
    } else if (!/[A-Z]/.test(text)) {
      setPasswordLocalError(t("validation.passwordUppercase"));
      return false;
    } else if (!/[a-z]/.test(text)) {
      setPasswordLocalError(t("validation.passwordLowercase"));
      return false;
    } else if (!/[0-9]/.test(text)) {
      setPasswordLocalError(t("validation.passwordNumber"));
      return false;
    }
    setPasswordLocalError(null);
    return true;
  };

  const validateTerms = (agreed: boolean): boolean => {
    if (!agreed) {
      setTermsLocalError(t("validation.termsRequired"));
      return false;
    }
    setTermsLocalError(null);
    return true;
  };

  const handleSignup = async () => {
    setAttemptedSubmit(true);
    dispatch(clearError());

    // Validate all fields including username
    const isUsernameValid = validateUsername(username);
    const isEmailValid = validateEmail(email);
    const isPhoneValid = validatePhone(phone);
    const isPasswordValid = validatePassword(password);
    const areTermsAgreed = validateTerms(agreedToTerms);

    if (
      isUsernameValid &&
      isEmailValid &&
      isPhoneValid &&
      isPasswordValid &&
      areTermsAgreed
    ) {
      try {
        const resultAction = await dispatch(
          register({
            username, // Added username to register payload
            email,
            password,
            phone, // Phone without prefix for now, add prefix in the thunk if needed
          })
        );

        if (register.fulfilled.match(resultAction)) {
          // Clear form on successful registration
          setUsername("");
          setEmail("");
          setPhone("");
          setPassword("");
          setIsPasswordShown(false);
          setAgreedToTerms(false);
          setAttemptedSubmit(false);

          // Navigate to email verification
          router.push({
            pathname: "/auth/verify-email",
            params: {
              email,
              phone,
              tempUid: resultAction.payload.tempUid,
            },
          });
        } else {
          // Handle specific username taken error
          const errorMessage = resultAction.payload as string;
          if (
            errorMessage.includes("username") ||
            errorMessage.includes("usernameTaken")
          ) {
            setUsernameLocalError(t("validation.usernameTaken"));
          } else if (errorMessage.includes("email-already-in-use")) {
            setEmailLocalError(t("validation.emailTaken"));
          } else {
            Alert.alert(t("common.error"), errorMessage);
          }
        }
      } catch (error: any) {
        Alert.alert(t("common.error"), error.message);
      }
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["bottom"]}>
      <View
        style={[
          {
            height: Platform.OS === "android" ? insets.top : 0,
            backgroundColor: "#ffffff",
          },
        ]}
      />
      <StatusBar style="auto" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
        keyboardVerticalOffset={80}
      >
        <View
          style={{
            position: "absolute",
            left: 16,
            top: insets.top + 8,
            zIndex: 10,
          }}
        >
          <LanguageToggle />
        </View>

        <ScrollView
          contentContainerStyle={{ flexGrow: 1, paddingBottom: "3%" }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-1 justify-center px-6 pt-[25%]">
            <View className="mb-6">
              <Text
                className={`text-2xl font-bold text-black ${
                  isRTL ? "text-right" : "text-left"
                }`}
              >
                {t("auth.signup.title")}
              </Text>
              <Text
                className={`mt-1 text-base text-gray-600 ${
                  isRTL ? "text-right" : "text-left"
                }`}
              >
                {t("auth.signup.welcomeMessage")}
              </Text>
            </View>

            <SignupForm
              username={username} // Added username prop
              setUsername={(text) => {
                setUsername(text);
                if (attemptedSubmit) validateUsername(text);
              }}
              email={email}
              setEmail={(text) => {
                setEmail(text);
                if (attemptedSubmit) validateEmail(text);
              }}
              phone={phone}
              setPhone={(text) => {
                setPhone(text);
                if (attemptedSubmit) validatePhone(text);
              }}
              password={password}
              setPassword={(text) => {
                setPassword(text);
                if (attemptedSubmit) validatePassword(text);
              }}
              isPasswordShown={isPasswordShown}
              setIsPasswordShown={setIsPasswordShown}
              loading={loading}
              usernameLocalError={usernameLocalError} // Added username error prop
              setUsernameLocalError={setUsernameLocalError}
              emailLocalError={emailLocalError}
              setEmailLocalError={setEmailLocalError}
              phoneLocalError={phoneLocalError}
              setPhoneLocalError={setPhoneLocalError}
              passwordLocalError={passwordLocalError}
              setPasswordLocalError={setPasswordLocalError}
              attemptedSubmit={attemptedSubmit}
            />

            <TermsCheckbox
              agreedToTerms={agreedToTerms}
              setAgreedToTerms={(value) => {
                setAgreedToTerms(value);
                if (attemptedSubmit) validateTerms(value);
                dispatch(clearError());
              }}
              termsLocalError={termsLocalError}
              attemptedSubmit={attemptedSubmit}
            />

            {displayError && (
              <Text className="text-red-500 text-center mt-2 px-4">
                {displayError}
              </Text>
            )}

            <Button
              title={
                loading
                  ? t("auth.signup.actions.creating")
                  : t("auth.signup.actions.signupButton")
              }
              onPress={handleSignup}
              className="my-4"
              disabled={loading}
            />

            <SocialAuth />
            <RedirectToLogin />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignupScreen;
