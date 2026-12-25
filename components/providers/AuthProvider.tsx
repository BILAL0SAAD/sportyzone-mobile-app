// components/providers/AuthProvider.tsx - MINIMAL FIX (ONLY TYPESCRIPT ERRORS)
import { useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, Text, View } from "react-native";
import { useLanguage } from "../../contexts/LanguageContext"; // Add this import
import { auth, db } from "../../firebase/config";
import { useAppDispatch, useAppSelector } from "../../store/index";
import { clearAuthUser, setAuthUser } from "../../store/slices/authSlice";

type AuthProviderProps = {
  children: React.ReactNode;
};

export default function AuthProvider({ children }: AuthProviderProps) {
  const router = useRouter();
  const segments = useSegments();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const [isInitializing, setIsInitializing] = useState(true);
  const [isNavigationReady, setIsNavigationReady] = useState(false);
  const { t } = useTranslation();

  // Add language loading state
  const { isLanguageLoaded } = useLanguage();

  // Helper function to fetch user data from Firestore
  const fetchUserData = async (uid: string) => {
    try {
      console.log("📄 Fetching user data from Firestore for UID:", uid);
      const userDocRef = doc(db, "users", uid);
      const userDocSnap = await getDoc(userDocRef);

      if (userDocSnap.exists()) {
        const userData = userDocSnap.data();
        console.log("✅ User data found in Firestore:", userData);
        return userData;
      } else {
        console.log("⚠️ No user data found in Firestore");
        return null;
      }
    } catch (error) {
      console.error("❌ Error fetching user data from Firestore:", error);
      return null;
    }
  };

  // Handle Firebase auth state changes
  useEffect(() => {
    // Don't start auth listener until language is loaded
    if (!isLanguageLoaded) {
      console.log("⏳ Waiting for language to load before setting up auth...");
      return;
    }

    console.log("🔥 Setting up Firebase auth listener...");

    const unsubscribe = onAuthStateChanged(
      auth,
      async (firebaseUser: User | null) => {
        console.log("🔥 Firebase Auth State Changed:", {
          hasUser: !!firebaseUser,
          email: firebaseUser?.email,
          uid: firebaseUser?.uid,
          emailVerified: firebaseUser?.emailVerified,
          displayName: firebaseUser?.displayName,
        });

        if (firebaseUser) {
          // Fetch additional user data from Firestore
          const firestoreUserData = await fetchUserData(firebaseUser.uid);

          const userData = {
            email: firebaseUser.email || null,
            uid: firebaseUser.uid,
            emailVerified: firebaseUser.emailVerified,
            displayName: firebaseUser.displayName, // From Firebase Auth
            photoURL: firebaseUser.photoURL, // From Firebase Auth
            // Add Firestore data if available
            username:
              firestoreUserData?.username ||
              firestoreUserData?.displayName ||
              firebaseUser.displayName,
            name: firestoreUserData?.name,
            location: firestoreUserData?.location,
            teamName: firestoreUserData?.teamName,
            position: firestoreUserData?.position,
          };

          console.log("📝 Setting user data in Redux:", userData);
          dispatch(setAuthUser(userData));
        } else {
          console.log("🧹 Clearing user data");
          dispatch(clearAuthUser());
        }

        setIsInitializing(false);
      },
      (error) => {
        console.error("🚨 Firebase Auth Error:", error);
        setIsInitializing(false);
      }
    );

    return () => {
      console.log("🧹 Cleaning up Firebase auth listener");
      unsubscribe();
    };
  }, [dispatch, isLanguageLoaded]); // Add isLanguageLoaded dependency

  // Handle navigation based on auth state
  useEffect(() => {
    // Don't navigate until both language and auth are ready
    if (!isLanguageLoaded || isInitializing) {
      console.log(
        "⏳ Still initializing (language or auth), keeping splash screen"
      );
      return;
    }

    const segmentStrings = segments as string[];
    const firstSegment = segmentStrings[0];
    const isInAuthGroup = firstSegment === "auth"; // Includes /auth/verify-email
    const isInTabsGroup = firstSegment === "(tabs)";
    const isOnRoot = segmentStrings.length === 0;

    console.log("🧭 Navigation Logic Check:", {
      hasUser: !!user,
      userEmail: user?.email,
      username: user?.username,
      emailVerified: user?.emailVerified,
      segments: segmentStrings.join("/") || "root",
      firstSegment,
      isInAuthGroup,
      isInTabsGroup,
      isOnRoot,
      isLanguageLoaded,
    });

    if (user) {
      if (!user.emailVerified) {
        // Unverified user
        if (!isInAuthGroup) {
          console.log("🔒 User email not verified, navigating to verify-email");
          router.replace({
            pathname: "/auth/verify-email",
            params: { email: user.email || "" },
          });
        } else if (!isNavigationReady) {
          console.log("✅ Unverified user on auth route, hiding splash");
          setIsNavigationReady(true);
          SplashScreen.hideAsync().catch((error: unknown) => {
            // FIXED: Added proper TypeScript error handling
            const errorMessage =
              error instanceof Error ? error.message : String(error);
            console.error("🚨 Error hiding splash screen:", errorMessage);
          });
        }
      } else {
        // Verified user
        if (isInAuthGroup || isOnRoot) {
          console.log("🚀 User authenticated and verified, navigating to home");
          router.replace("/(tabs)/home");
        } else if (isInTabsGroup && !isNavigationReady) {
          console.log(
            "✅ User authenticated, verified, and on protected route"
          );
          setIsNavigationReady(true);
          SplashScreen.hideAsync().catch((error: unknown) => {
            // FIXED: Added proper TypeScript error handling
            const errorMessage =
              error instanceof Error ? error.message : String(error);
            console.error("🚨 Error hiding splash screen:", errorMessage);
          });
        }
      }
    } else {
      if (!isInAuthGroup && !isOnRoot) {
        console.log("🔒 User not authenticated, navigating to login");
        router.replace("/auth/welcome");
      } else if (isOnRoot) {
        console.log("🔒 User not authenticated on root, navigating to login");
        router.replace("/auth/welcome");
      } else if (isInAuthGroup && !isNavigationReady) {
        console.log(
          "✅ User not authenticated but on auth route, hiding splash"
        );
        setIsNavigationReady(true);
        SplashScreen.hideAsync().catch((error: unknown) => {
          // FIXED: Added proper TypeScript error handling
          const errorMessage =
            error instanceof Error ? error.message : String(error);
          console.error("🚨 Error hiding splash screen:", errorMessage);
        });
      }
    }
  }, [
    user,
    segments,
    isInitializing,
    router,
    isNavigationReady,
    t,
    isLanguageLoaded,
  ]); // Add isLanguageLoaded

  // Show loading screen until both language and auth are ready
  if (!isLanguageLoaded || isInitializing || !isNavigationReady) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#ffffff",
        }}
      >
        <ActivityIndicator size="large" color="#16A34A" />
        <Text
          style={{
            marginTop: 16,
            color: "#6B7280",
            textAlign: "center",
          }}
        >
          {!isLanguageLoaded ? "Loading language..." : "Loading..."}
        </Text>
      </View>
    );
  }

  return <>{children}</>;
}
