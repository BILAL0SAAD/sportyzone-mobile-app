// components/auth/verify-email/VerificationActions.tsx
import Button from "@/components/common/Button";
import React from "react";
import { useTranslation } from "react-i18next";
import { View } from "react-native";

type Props = {
  loading: boolean;
  cooldown: number;
  onCheckVerification: () => void;
  onResendEmail: () => void;
  isRTL: boolean;
};

const VerificationActions = ({
  loading,
  cooldown,
  onCheckVerification,
  onResendEmail,
  isRTL,
}: Props) => {
  const { t } = useTranslation();

  return (
    <View className="gap-6">
      {/* Primary Action Button */}
      <Button
        title={
          loading
            ? t("auth.checkingVerification", "Checking...")
            : t("auth.checkVerification", "I've Verified My Email")
        }
        onPress={onCheckVerification}
        disabled={loading}
        className="bg-blue-600 py-4 shadow-sm"
        textClassName="text-lg font-bold"
      />

      {/* Secondary Action Button */}
      <Button
        title={
          loading
            ? t("auth.resending", "Sending...")
            : cooldown > 0
            ? t("auth.resendCooldown", `Resend in ${cooldown}s`, {
                seconds: cooldown,
              })
            : t("auth.resendEmail", "Resend Email")
        }
        onPress={onResendEmail}
        disabled={loading || cooldown > 0}
        filled={false}
        className="border-2 border-blue-600 py-4 shadow-sm"
        textClassName="text-blue-600 text-lg font-bold"
      />
    </View>
  );
};

export default VerificationActions;
