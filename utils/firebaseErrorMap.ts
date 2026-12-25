// utils/firebaseErrorMap.ts - FIXED VERSION
import i18n from "../i18n";

const firebaseErrorTranslationKeys: { [key: string]: string } = {
  // Auth errors - Updated to match your error structure
  "auth/invalid-email": "errors.firebase.invalidEmail",
  "auth/user-disabled": "errors.firebase.userDisabled",
  "auth/user-not-found": "errors.firebase.accountNotFound",
  "auth/wrong-password": "errors.firebase.invalidCredential",
  "auth/email-already-in-use": "errors.firebase.emailAlreadyInUse",
  "auth/weak-password": "errors.firebase.weakPassword",
  "auth/operation-not-allowed": "errors.firebase.operationNotAllowed",
  "auth/too-many-requests": "errors.firebase.tooManyRequests",
  "auth/invalid-credential": "errors.firebase.invalidCredential",
  "auth/email-not-verified": "errors.firebase.emailNotVerified",
  // Password reset
  "auth/missing-email": "errors.firebase.invalidEmail",
  "auth/invalid-action-code": "errors.firebase.invalidActionCode",
  // General
  "auth/network-request-failed": "errors.firebase.networkRequestFailed",
  "auth/internal-error": "errors.firebase.internalServerError",
  "auth/app-not-authorized": "errors.firebase.forbidden",
};

export const getFirebaseErrorMessage = (
  errorCode: string,
  contextType?: string
): string => {
  console.log("🔍 Firebase Error Code:", errorCode);

  // Get the translation key
  const translationKey = firebaseErrorTranslationKeys[errorCode];

  if (translationKey) {
    const translatedMessage = i18n.t(translationKey);
    console.log("✅ Translated message:", translatedMessage);
    return translatedMessage;
  }

  // Fallback for unknown error codes
  const fallbackMessage = i18n.t("errors.firebase.unexpectedError", {
    errorCode,
    defaultValue:
      i18n.language === "ar"
        ? `حدث خطأ غير متوقع (${errorCode})`
        : `An unexpected error occurred (${errorCode})`,
  });

  console.log("⚠️ Using fallback message:", fallbackMessage);
  return fallbackMessage;
};

// Enhanced version with better error context
export const getDetailedFirebaseErrorMessage = (
  error: any,
  operation: "login" | "register" | "resetPassword" | "general" = "general"
): string => {
  console.log("🔍 Full Firebase Error:", error);

  if (!error.code) {
    return i18n.t("errors.generic.unexpectedError");
  }

  // Special handling for specific operations
  switch (operation) {
    case "register":
      if (error.code === "auth/email-already-in-use") {
        return i18n.t("errors.firebase.emailAlreadyInUse");
      }
      break;
    case "login":
      if (error.code === "auth/user-not-found") {
        return i18n.t("errors.firebase.accountNotFound");
      }
      if (
        error.code === "auth/wrong-password" ||
        error.code === "auth/invalid-credential"
      ) {
        return i18n.t("errors.firebase.invalidCredential");
      }
      break;
  }

  return getFirebaseErrorMessage(error.code);
};
