// app/_layout.tsx - FIXED WITH THEME PROVIDER
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Slot } from "expo-router";
import { I18nextProvider } from "react-i18next";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import "../app/global.css";
import { ThemeProvider } from "../components/providers/ThemeProvider"; // Add this import
import { LanguageProvider } from "../contexts/LanguageContext";
import "../firebase/config";
import i18n from "../i18n";
import { store } from "../store";

const queryClient = new QueryClient();

// Prevent splash screen from auto-hiding
// SplashScreen.preventAutoHideAsync().catch((error) => {
//   console.error("🚨 Error preventing splash screen auto-hide:", error);
// });

export default function Layout() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <I18nextProvider i18n={i18n}>
          <LanguageProvider>
            <ThemeProvider>
              <SafeAreaProvider>
                {/* /     <AuthProvider> */}
                <Slot />
                {/* </AuthProvider> */}
              </SafeAreaProvider>
            </ThemeProvider>
          </LanguageProvider>
        </I18nextProvider>
      </QueryClientProvider>
    </Provider>
  );
}
