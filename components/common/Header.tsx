// components/common/Header.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import { useLanguage } from "../../contexts/LanguageContext";
import LanguageToggle from "./LanguageToggle";

type HeaderProps = {
  title: string;
  showBackButton?: boolean;
  showLanguageToggle?: boolean;
};

export default function Header({
  title,
  showBackButton = false,
  showLanguageToggle = true,
}: HeaderProps) {
  const router = useRouter();
  useTranslation();
  const { isRTL } = useLanguage();

  return (
    <View
      style={[styles.header, { flexDirection: isRTL ? "row-reverse" : "row" }]}
    >
      {showBackButton && (
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons
            name={isRTL ? "chevron-forward" : "chevron-back"}
            size={24}
            color="#000"
          />
        </TouchableOpacity>
      )}

      <Text style={styles.title}>{title}</Text>

      {showLanguageToggle && (
        <View style={styles.rightContainer}>
          <LanguageToggle />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    flex: 1,
    textAlign: "center",
  },
  rightContainer: {
    minWidth: 80,
    alignItems: "flex-end",
  },
});
