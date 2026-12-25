// locales/en/errors.ts
// ============================================================================
export const errors = {
  // Firebase Authentication Errors
  firebase: {
    invalidCredential:
      "The email or password you entered is incorrect. Please try again.",
    accountNotFound:
      "No account exists with this email address. Please sign up first.",
    invalidEmail:
      "The email address format is invalid. Please check and try again.",
    userDisabled:
      "This account has been temporarily disabled. Contact support for assistance.",
    emailAlreadyInUse:
      "An account already exists with this email address. Please sign in instead.",
    weakPassword:
      "Password is too weak. Please choose a stronger password with at least 6 characters.",
    tooManyRequests:
      "Too many failed login attempts. Please wait a few minutes before trying again.",
    networkRequestFailed:
      "Network connection failed. Please check your internet connection and try again.",
    invalidActionCode:
      "The password reset link is invalid or has expired. Please request a new one.",
    unexpectedError:
      "An unexpected error occurred (Code: {{errorCode}}). Please try again or contact support.",
  },

  // Network Errors
  network: {
    connectionFailed:
      "Connection failed. Please check your internet connection.",
    timeout: "Request timed out. Please try again.",
    serverUnavailable:
      "Server is temporarily unavailable. Please try again later.",
    badRequest: "Invalid request. Please try again.",
    unauthorized: "Authentication required. Please sign in again.",
    forbidden:
      "Access denied. You don't have permission to perform this action.",
    notFound: "The requested resource was not found.",
    conflict: "There was a conflict with your request. Please try again.",
    tooManyRequests: "Too many requests. Please slow down and try again later.",
    internalServerError: "Internal server error. Please try again later.",
  },

  // Generic Errors
  generic: {
    somethingWrong: "Something went wrong",
    tryAgain: "Please try again",
    contactSupport: "Please contact support if the problem persists",
    unexpectedError: "An unexpected error occurred",
    operationFailed: "Operation failed",
  },
};
