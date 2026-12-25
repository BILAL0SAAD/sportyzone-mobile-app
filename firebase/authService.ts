// src/firebase/authService.ts - UPDATED WITH BETTER ERROR HANDLING
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { getDetailedFirebaseErrorMessage } from "../utils/firebaseErrorMap";
import { auth, db } from "./config";

export const registerUser = async (
  username: string,
  email: string,
  password: string,
  phone: string
): Promise<{
  user: {
    email: string | null;
    uid: string;
    emailVerified: boolean;
    username: string;
  };
}> => {
  try {
    console.log(
      "🔐 Starting registration for:",
      email,
      "with username:",
      username
    );

    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    // Update user profile with username
    await updateProfile(user, {
      displayName: username,
    });

    // Send email verification
    await sendEmailVerification(user);
    console.log("📧 Verification email sent to:", email);

    // Store user data in Firestore
    await setDoc(doc(db, "users", user.uid), {
      username: username.toLowerCase(),
      displayName: username,
      email,
      phone,
      emailVerified: user.emailVerified,
      createdAt: serverTimestamp(),
    });

    console.log("✅ User registered successfully:", user.uid);

    return {
      user: {
        email: user.email || null,
        uid: user.uid,
        emailVerified: user.emailVerified,
        username: username,
      },
    };
  } catch (error: any) {
    console.error("❌ Registration error:", error);

    // Use the enhanced error handler specifically for registration
    const errorMessage = getDetailedFirebaseErrorMessage(error, "register");
    throw new Error(errorMessage);
  }
};

export const loginUser = async (
  email: string,
  password: string
): Promise<{
  user: { email: string | null; uid: string; emailVerified: boolean };
}> => {
  try {
    console.log("🔐 Starting login for:", email);

    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    // Update Firestore
    await updateDoc(doc(db, "users", user.uid), {
      emailVerified: user.emailVerified,
      lastLoginAt: serverTimestamp(),
    });

    console.log("✅ Login successful for:", user.uid);

    return {
      user: {
        email: user.email || null,
        uid: user.uid,
        emailVerified: user.emailVerified,
      },
    };
  } catch (error: any) {
    console.error("❌ Login error:", error);

    // Use the enhanced error handler specifically for login
    const errorMessage = getDetailedFirebaseErrorMessage(error, "login");
    throw new Error(errorMessage);
  }
};
