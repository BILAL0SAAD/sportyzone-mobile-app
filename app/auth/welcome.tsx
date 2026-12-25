// app/auth/welcome.tsx
import LanguageToggle from "@/components/common/LanguageToggle";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import WelcomeContent from "../../components/auth/welcome/WelcomeContent";
import WelcomeImages from "../../components/auth/welcome/WelcomeImages";

export default function WelcomeScreen() {
  console.log("🚨 WelcomeScreen rendered"); // Debug log
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient colors={["#39B68D", "#007260"]} style={styles.container}>
      {/* Status bar background */}
      <View
        style={[
          styles.statusBarBackground,
          { height: Platform.OS === "android" ? insets.top : 0 },
        ]}
      />
      <StatusBar style="auto" />

      <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Language toggle */}
          <View style={[styles.languageToggle, { top: insets.top + 8 }]}>
            <LanguageToggle />
          </View>

          <View style={styles.content}>
            <WelcomeImages />
            <WelcomeContent />
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  statusBarBackground: {
    backgroundColor: "#f0f8ff", // Matches gradient end
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  languageToggle: {
    position: "absolute",
    left: 16,
    zIndex: 10,
  },
  content: {
    flex: 1,
    justifyContent: "flex-end",
  },
});
