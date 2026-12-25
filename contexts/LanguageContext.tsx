// contexts/LanguageContext.tsx - FIXED VERSION
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import { I18nManager } from "react-native";
import i18n from "../i18n";
// import RNRestart from 'react-native-restart'; // Optional if using restart

type LanguageContextType = {
  language: string;
  toggleLanguage: () => void;
  isRTL: boolean;
  isLanguageLoaded: boolean; // Add loading state
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState(i18n.language);
  const [isRTL, setIsRTL] = useState(false); // Start with false, will be set properly
  const [isLanguageLoaded, setIsLanguageLoaded] = useState(false);

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        console.log("🌐 Loading saved language preference...");
        const savedLang = await AsyncStorage.getItem("userLanguage");

        console.log("📱 Current I18nManager.isRTL:", I18nManager.isRTL);
        console.log("💾 Saved language:", savedLang);
        console.log("🔤 Current i18n language:", i18n.language);

        if (savedLang) {
          // Determine if the saved language should be RTL
          const shouldBeRTL = savedLang === "ar";

          // Update i18n language if needed
          if (savedLang !== i18n.language) {
            await i18n.changeLanguage(savedLang);
            console.log("✅ Changed i18n language to:", savedLang);
          }

          // Set our state based on saved preference
          setLanguage(savedLang);
          setIsRTL(shouldBeRTL);

          console.log("🎯 Set language state:", {
            language: savedLang,
            isRTL: shouldBeRTL,
            nativeRTL: I18nManager.isRTL,
          });

          // Force RTL if there's a mismatch (this will require app restart to take full effect)
          if (I18nManager.isRTL !== shouldBeRTL) {
            console.log(
              "🔄 RTL mismatch detected, forcing RTL to:",
              shouldBeRTL
            );
            I18nManager.forceRTL(shouldBeRTL);

            // Note: The layout will still use our isRTL state until restart
            // but at least the text direction will be correct
          }
        } else {
          // No saved language, use current i18n language
          const currentLang = i18n.language;
          const shouldBeRTL = currentLang === "ar";

          setLanguage(currentLang);
          setIsRTL(shouldBeRTL);

          console.log("📝 No saved language, using default:", {
            language: currentLang,
            isRTL: shouldBeRTL,
          });
        }

        setIsLanguageLoaded(true);
      } catch (err) {
        console.error("❌ Error loading language preference:", err);
        // Fallback to default
        setLanguage(i18n.language);
        setIsRTL(i18n.language === "ar");
        setIsLanguageLoaded(true);
      }
    };

    loadLanguage();
  }, []);

  const toggleLanguage = async () => {
    try {
      const newLang = language === "en" ? "ar" : "en";
      const rtl = newLang === "ar";

      console.log("🔄 Toggling language:", {
        from: language,
        to: newLang,
        rtl,
      });

      // Save to AsyncStorage first
      await AsyncStorage.setItem("userLanguage", newLang);

      // Change i18n language
      await i18n.changeLanguage(newLang);

      // Update our state
      setLanguage(newLang);
      setIsRTL(rtl);

      // Force RTL for future app launches
      if (I18nManager.isRTL !== rtl) {
        console.log("🔧 Forcing RTL to:", rtl);
        I18nManager.forceRTL(rtl);

        // Uncomment if you want to restart the app immediately
        // RNRestart.Restart();
      }

      console.log("✅ Language toggle completed");
    } catch (err) {
      console.error("❌ Error toggling language:", err);
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        toggleLanguage,
        isRTL,
        isLanguageLoaded,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

// Optional: Enhanced hook with loading state
export function useLanguageWithLoading() {
  const context = useLanguage();
  return {
    ...context,
    isReady: context.isLanguageLoaded,
  };
}
