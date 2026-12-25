// components/profile/edit-profile/SuccessFeedback.tsx - IMPROVED VERSION
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Animated, Dimensions, Text, View, useColorScheme } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { darkColors, lightColors } from "@/theme/colors";

interface SuccessFeedbackProps {
  visible: boolean;
  message: string;
  duration?: number;
  onHide?: () => void;
}

const { width: screenWidth } = Dimensions.get("window");

export const SuccessFeedback: React.FC<SuccessFeedbackProps> = ({
  visible,
  message,
  duration = 3000,
  onHide,
}) => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const slideAnim = React.useRef(new Animated.Value(-100)).current;
  const opacityAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.8)).current;

  const isDark = colorScheme === "dark";
  const colors = isDark ? darkColors : lightColors;

  useEffect(() => {
    if (visible) {
      // Show animation with spring effect
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 120,
          friction: 8,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          tension: 120,
          friction: 8,
        }),
      ]).start();

      // Auto hide after duration
      const timer = setTimeout(() => {
        hideAnimation();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [visible, duration]);

  const hideAnimation = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onHide?.();
    });
  };

  if (!visible) return null;

  return (
    <Animated.View
      style={{
        position: "absolute",
        top: insets.top + 80, // Safe area + header height
        left: 20,
        right: 20,
        zIndex: 1000,
        transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
        opacity: opacityAnim,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 20,
          paddingVertical: 16,
          borderRadius: 16,
          backgroundColor: colors.status.success,
          shadowColor: colors.status.success,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.3,
          shadowRadius: 16,
          elevation: 8,
          borderWidth: 1,
          borderColor: "rgba(255, 255, 255, 0.2)",
        }}
      >
        {/* Success Icon */}
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            marginRight: 16,
          }}
        >
          <Ionicons name="checkmark" size={20} color="white" />
        </View>

        {/* Message */}
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: "white",
              fontSize: 16,
              fontWeight: "600",
              lineHeight: 22,
            }}
          >
            {message}
          </Text>
          <Text
            style={{
              color: "rgba(255, 255, 255, 0.8)",
              fontSize: 13,
              marginTop: 2,
              fontWeight: "500",
            }}
          >
            Profile updated successfully
          </Text>
        </View>

        {/* Decorative Elements */}
        <View
          style={{
            position: "absolute",
            right: -10,
            top: -10,
            width: 20,
            height: 20,
            borderRadius: 10,
            backgroundColor: "rgba(255, 255, 255, 0.1)",
          }}
        />
        <View
          style={{
            position: "absolute",
            left: -5,
            bottom: -5,
            width: 12,
            height: 12,
            borderRadius: 6,
            backgroundColor: "rgba(255, 255, 255, 0.15)",
          }}
        />
      </View>
    </Animated.View>
  );
};

// Alternative: Toast-style feedback (if you prefer bottom placement)
export const ToastSuccessFeedback: React.FC<SuccessFeedbackProps> = ({
  visible,
  message,
  duration = 3000,
  onHide,
}) => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const slideAnim = React.useRef(new Animated.Value(100)).current;
  const opacityAnim = React.useRef(new Animated.Value(0)).current;

  const isDark = colorScheme === "dark";
  const colors = isDark ? darkColors : lightColors;

  useEffect(() => {
    if (visible) {
      // Show animation from bottom
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 100,
          friction: 8,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      // Auto hide after duration
      const timer = setTimeout(() => {
        hideAnimation();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [visible, duration]);

  const hideAnimation = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 100,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onHide?.();
    });
  };

  if (!visible) return null;

  return (
    <Animated.View
      style={{
        position: "absolute",
        bottom: insets.bottom + 100, // Safe area + some padding from bottom
        left: 20,
        right: 20,
        zIndex: 1000,
        transform: [{ translateY: slideAnim }],
        opacity: opacityAnim,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 20,
          paddingVertical: 16,
          borderRadius: 16,
          backgroundColor: colors.background.card,
          shadowColor: colors.text.primary,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.15,
          shadowRadius: 16,
          elevation: 8,
          borderWidth: 2,
          borderColor: colors.status.success,
        }}
      >
        {/* Success Icon */}
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: colors.status.success,
            marginRight: 16,
          }}
        >
          <Ionicons name="checkmark" size={20} color="white" />
        </View>

        {/* Message */}
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: colors.text.primary,
              fontSize: 16,
              fontWeight: "600",
              lineHeight: 22,
            }}
          >
            Success!
          </Text>
          <Text
            style={{
              color: colors.text.secondary,
              fontSize: 14,
              marginTop: 2,
              fontWeight: "500",
            }}
          >
            {message}
          </Text>
        </View>

        {/* Close Button */}
        <View
          style={{
            width: 24,
            height: 24,
            borderRadius: 12,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: colors.background.tertiary,
          }}
        >
          <Ionicons name="close" size={16} color={colors.text.tertiary} />
        </View>
      </View>
    </Animated.View>
  );
};
