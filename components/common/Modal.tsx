// components/common/Modal.tsx
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ModalProps,
  Modal as RNModal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useLanguage } from "../../contexts/LanguageContext";
import { useTheme } from "../../hooks/useTheme";

interface CustomModalProps extends Omit<ModalProps, "children"> {
  children: React.ReactNode;
  title?: string;
  onClose?: () => void;
  showCloseButton?: boolean;
}

export const Modal: React.FC<CustomModalProps> = ({
  children,
  title,
  onClose,
  showCloseButton = true,
  visible,
  ...modalProps
}) => {
  const theme = useTheme();
  const { isRTL } = useLanguage();

  return (
    <RNModal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
      {...modalProps}
    >
      <View
        style={{ flex: 1, backgroundColor: theme.colors.background.primary }}
      >
        {/* Header */}
        {(title || showCloseButton) && (
          <View
            style={{
              flexDirection: isRTL ? "row-reverse" : "row",
              alignItems: "center",
              padding: 16,
              borderBottomWidth: 1,
              borderBottomColor: theme.colors.border.primary,
            }}
          >
            {showCloseButton && (
              <TouchableOpacity
                onPress={onClose}
                style={{
                  padding: 8,
                  marginRight: isRTL ? 0 : 16,
                  marginLeft: isRTL ? 16 : 0,
                }}
              >
                <Ionicons
                  name="close"
                  size={24}
                  color={theme.colors.text.primary}
                />
              </TouchableOpacity>
            )}

            {title && (
              <Text
                style={{
                  flex: 1,
                  fontSize: theme.typography.fontSizes.lg,
                  fontWeight: theme.typography.fontWeights.semibold,
                  color: theme.colors.text.primary,
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {title}
              </Text>
            )}
          </View>
        )}

        {/* Content */}
        <View style={{ flex: 1 }}>{children}</View>
      </View>
    </RNModal>
  );
};
