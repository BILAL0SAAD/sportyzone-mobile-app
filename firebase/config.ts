// firebase/config.ts
import { initializeApp } from "firebase/app";
import { Auth, getAuth, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase App
export const app = initializeApp(firebaseConfig);

// Initialize Auth with proper persistence
let auth: Auth;

if (Platform.OS === "web") {
  auth = getAuth(app);
} else {
  try {
    const AsyncStorage =
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("@react-native-async-storage/async-storage").default;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { getReactNativePersistence } = require("firebase/auth");

    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });

    console.log("✅ Firebase Auth initialized with React Native persistence");
  } catch (error) {
    console.error("❌ Error initializing Firebase Auth:", error);
    auth = getAuth(app);
  }
}

// Initialize Firestore
export const db = getFirestore(app);

// Export auth
export { auth };

// Debug function to check current auth state
export const debugAuthState = () => {
  console.log("🔍 Current Firebase Auth State:", {
    currentUser: auth.currentUser?.email || "No user",
    uid: auth.currentUser?.uid || "No UID",
    isReady: !!auth,
  });
};

export default app;
