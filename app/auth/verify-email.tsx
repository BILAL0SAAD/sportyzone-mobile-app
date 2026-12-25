// app/auth/verify-email.tsx
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { sendEmailVerification } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { auth } from "../../firebase/config";
import { useAppDispatch } from "../../store/index";
import { confirmVerification } from "../../store/slices/authSlice";

// Components
import EmailVerificationHero from "../../components/auth/verify-email/EmailVerificationHero";
import StatusMessage from "../../components/auth/verify-email/StatusMessage";
import VerificationActions from "../../components/auth/verify-email/VerificationActions";
import VerificationFooter from "../../components/auth/verify-email/VerificationFooter";
import VerifyEmailHeader from "../../components/auth/verify-email/VerifyEmailHeader";

const VerifyEmailScreen = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const { email, phone, tempUid } = useLocalSearchParams<{
    email: string;
    phone?: string;
    tempUid?: string;
  }>();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);
  const [cooldown, setCooldown] = useState(0);

  // Cooldown timer
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (cooldown > 0) {
      timer = setInterval(() => {
        setCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [cooldown]);

  // Clear messages after delay
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const showMessage = (text: string, type: "success" | "error") => {
    setMessage({ text, type });
  };

  const handleResendEmail = async () => {
    if (cooldown > 0 || !auth.currentUser) return;

    setLoading(true);
    try {
      await sendEmailVerification(auth.currentUser);
      showMessage(
        t("auth.resendSuccessMessage", "Verification email sent!"),
        "success"
      );
      setCooldown(60); // Start cooldown
    } catch (error: any) {
      console.error("Resend email error:", error);

      if (error.code === "auth/too-many-requests") {
        showMessage(
          t(
            "auth.tooManyRequests",
            "Too many attempts. Please wait a few minutes and try again."
          ),
          "error"
        );
      } else {
        showMessage(
          t(
            `firebaseErrors.${error.code}`,
            t("auth.resendError", "Failed to send email")
          ),
          "error"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCheckVerification = async () => {
    if (!auth.currentUser) {
      router.replace("/auth/login");
      return;
    }

    setLoading(true);
    try {
      await auth.currentUser.reload();
      const updatedUser = auth.currentUser;

      if (updatedUser.emailVerified) {
        await dispatch(
          confirmVerification({
            email: updatedUser.email || "",
            phone: phone || "",
            uid: updatedUser.uid,
            tempUid: tempUid || "",
          })
        ).unwrap();

        showMessage(
          t("auth.verificationSuccess", "Email verified successfully!"),
          "success"
        );
        setTimeout(() => {
          router.replace("/(tabs)/home");
        }, 1500);
      } else {
        showMessage(
          t(
            "auth.notVerified",
            "Email not yet verified. Please check your inbox."
          ),
          "error"
        );
      }
    } catch (error: any) {
      console.error("Check verification error:", error);
      showMessage(
        t(
          `firebaseErrors.${error.code}`,
          t("auth.checkVerificationError", "Verification failed")
        ),
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar style="dark" />

      <VerifyEmailHeader isRTL={isRTL} topInset={insets.top} />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 px-6 py-8">
          <EmailVerificationHero email={email} isRTL={isRTL} />

          <StatusMessage message={message} isRTL={isRTL} />

          <VerificationActions
            loading={loading}
            cooldown={cooldown}
            onCheckVerification={handleCheckVerification}
            onResendEmail={handleResendEmail}
            isRTL={isRTL}
          />
        </View>

        <VerificationFooter isRTL={isRTL} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default VerifyEmailScreen;
