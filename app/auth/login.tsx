// app/auth/login.tsx
import { useRouter } from "expo-router"; // ADD THIS
import React, { useState } from "react";
import {
  Dimensions,
  KeyboardAvoidingView,
  PixelRatio,
  Platform,
  ScrollView,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// import { useAppDispatch, useAppSelector } from "../../store/index"; // COMMENT OUT
// import { clearError, login } from "../../store/slices/authSlice"; // COMMENT OUT

import LoginForm from "@/components/auth/login/LoginForm";
import LoginHeader from "@/components/auth/login/LoginHeader";
import RegisterLink from "@/components/auth/login/RegisterLink";
import SocialLogin from "@/components/auth/login/SocialLogin";
import LanguageToggle from "@/components/common/LanguageToggle";

const { width } = Dimensions.get("window");

const scaleFont = (size: number) => {
  const baseWidth = 375;
  const scale = Math.min(width / baseWidth, 1.2);
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordShown, setIsPasswordShown] = useState(false);
  const router = useRouter(); // ADD THIS
  // const dispatch = useAppDispatch(); // COMMENT OUT
  // const { loading } = useAppSelector((state) => state.auth); // COMMENT OUT
  const loading = false; // ADD THIS - mock loading state

  const handleLogin = async () => {
    console.log("🔐 Bypassing login, going straight to home...");

    // REPLACE ALL THE LOGIN LOGIC WITH THIS:
    router.replace("/(tabs)/home");

    /* COMMENTED OUT ORIGINAL LOGIN LOGIC
    dispatch(clearError());

    try {
      const result = await dispatch(login({ email, password }));

      if (login.fulfilled.match(result)) {
        console.log("✅ Login successful, AuthProvider will handle navigation");
      } else {
        console.log("❌ Login failed:", result.payload);
      }
    } catch (error) {
      console.error("🚨 Login error:", error);
    }
    */
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
        keyboardVerticalOffset={80}
      >
        <View className="absolute left-4 top-4 z-10">
          <LanguageToggle />
        </View>

        <ScrollView
          contentContainerStyle={{ flexGrow: 1, paddingBottom: "3%" }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-1 px-[6%] pt-[15%]">
            <LoginHeader scaleFont={scaleFont} />
            <LoginForm
              scaleFont={scaleFont}
              email={email}
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              isPasswordShown={isPasswordShown}
              setIsPasswordShown={setIsPasswordShown}
              onSubmit={handleLogin}
              loading={loading}
            />
            <SocialLogin />
            <RegisterLink />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
