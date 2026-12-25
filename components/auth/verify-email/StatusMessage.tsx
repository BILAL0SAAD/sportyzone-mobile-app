// components/auth/verify-email/StatusMessage.tsx
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";

type Props = {
  message: {
    text: string;
    type: "success" | "error";
  } | null;
  isRTL: boolean;
};

const StatusMessage = ({ message, isRTL }: Props) => {
  if (!message) return null;

  return (
    <View
      className={`rounded-xl p-5 mb-8 ${
        message.type === "success"
          ? "bg-green-50 border border-green-200 shadow-sm"
          : "bg-red-50 border border-red-200 shadow-sm"
      }`}
    >
      <View className="flex-row items-center justify-center">
        <Ionicons
          name={
            message.type === "success" ? "checkmark-circle" : "alert-circle"
          }
          size={20}
          color={message.type === "success" ? "#16A34A" : "#DC2626"}
          style={{ marginRight: isRTL ? 0 : 8, marginLeft: isRTL ? 8 : 0 }}
        />
        <Text
          className={`text-center font-semibold flex-1 ${
            message.type === "success" ? "text-green-800" : "text-red-800"
          }`}
          style={{ writingDirection: isRTL ? "rtl" : "ltr" }}
        >
          {message.text}
        </Text>
      </View>
    </View>
  );
};

export default StatusMessage;
