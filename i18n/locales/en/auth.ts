export const auth = {
  // Welcome/Landing Screen
  welcome: {
    title: "SportyZone",
    subtitle: "Your Field, Your Game. Book Now. 🏆",
    description:
      "Effortlessly find and reserve the perfect sports fields for your passion. Connect with players, organize matches, and ensure you never miss a game.",
    getStarted: "Get Started",
    alreadyMember: "Already a member?",
    signIn: "Sign In",
  },

  // Login Screen
  login: {
    title: "Welcome Back",
    welcomeBack: "Ready to hit the courts? ⚽",
    missedYou: "We've missed you! Let's get back in the game",

    form: {
      emailLabel: "Email",
      emailPlaceholder: "Enter your email",
      passwordLabel: "Password",
      passwordPlaceholder: "Enter your password",
      forgotPassword: "Forgot password?",
      rememberMe: "Keep me signed in",
    },

    actions: {
      loginButton: "Sign In",
      loggingIn: "Signing in...",
      noAccount: "New here?",
      register: "Create Account",
      orContinueWith: "Or continue with",
    },

    social: {
      google: "Google",
      apple: "Apple",
      facebook: "Facebook",
    },
  },

  // Signup Screen
  signup: {
    title: "Join SportyZone",
    subtitle: "Create Your Account",
    welcomeMessage: "Join thousands of players already booking and playing 🎯",
    connectFriends: "Book courts, find teammates, and level up your game",

    form: {
      emailLabel: "Email Address",
      usernameLabel: "Username",
      usernamePlaceholder: "Enter your username",
      usernameHelper: "Username can contain letters, numbers, and underscores",
      emailPlaceholder: "Enter your email",
      phoneLabel: "Phone Number",
      phonePlaceholder: "Enter your phone number",
      phoneHelper: "We'll send you booking confirmations here",
      passwordLabel: "Password",
      passwordPlaceholder: "Create a secure password",
      confirmPasswordLabel: "Confirm Password",
      confirmPasswordPlaceholder: "Confirm your password",
    },

    actions: {
      signupButton: "Create Account",
      signingUp: "Creating your account...",
      alreadyHaveAccount: "Already have an account?",
      login: "Sign In",
      orSignUpWith: "Or sign up with",
    },

    terms: {
      agreement: "I agree to the Terms of Service and Privacy Policy",
      mustAgree: "Please accept our terms to continue",
      readTerms: "Read Terms",
      readPrivacy: "Privacy Policy",
    },

    passwordRequirements: {
      title: "Password must include:",
      minLength: "At least 8 characters",
      uppercase: "One uppercase letter",
      lowercase: "One lowercase letter",
      number: "One number",
      special: "One special character",
    },

    success: {
      accountCreated: "Account created! 🎉",
      welcomeAboard: "Welcome to FieldMate! Please verify your email",
      checkEmail: "Check your email for the verification link",
    },

    errors: {
      emailTaken: "This email is already registered",
      phoneTaken: "Phone number already in use",
      weakPassword: "Password is too weak",
      passwordMismatch: "Passwords don't match",
      invalidPhone: "Please enter a valid phone number",
      registrationFailed: "Registration failed. Please try again",
      networkError: "Connection error. Check your internet",
    },
  },

  // Forgot Password
  forgotPassword: {
    title: "Reset Password",
    headerTitle: "Forgot Your Password?",
    headerSubtitle: "No worries! We'll help you get back on the field 💪",

    form: {
      emailLabel: "Email Address",
      emailPlaceholder: "Enter your registered email",
    },

    actions: {
      sendResetEmail: "Send Reset Link",
      sending: "Sending...",
      backToLogin: "Back to Sign In",
    },

    success: {
      title: "Email Sent! 📧",
      message: "Check your email for the password reset link",
      checkInbox: "Don't forget to check your spam folder too",
    },

    errors: {
      emailNotFound: "No account found with this email",
      invalidEmail: "Please enter a valid email",
      tooManyRequests: "Too many attempts. Try again later",
      networkError: "Connection error. Please try again",
      sendFailed: "Failed to send email. Please try again",
    },
  },

  // Email Verification
  verifyEmail: {
    title: "Verify Your Email",
    subtitle: "Almost there! 🚀",
    message: "We've sent a verification link to:",
    instructions:
      "Click the link in your email to activate your account and start booking courts",

    actions: {
      checkVerification: "I've verified my email",
      checkingVerification: "Checking...",
      resendEmail: "Resend verification email",
      resending: "Sending...",
      resendCooldown: "Resend in {{seconds}}s",
    },

    success: {
      verified: "Email verified! Welcome aboard 🎉",
      accountActivated: "Your account is now active",
      redirecting: "Taking you to your dashboard...",
    },

    errors: {
      notVerified: "Email not verified yet. Please check your inbox",
      verificationFailed: "Verification failed. Please try again",
      resendError: "Failed to resend email",
      linkExpired: "Verification link expired. Request a new one",
      alreadyVerified: "Email already verified",
    },

    help: {
      needHelp: "Need help?",
      contactSupport: "Contact Support",
      troubleshooting: "Having trouble verifying?",
    },

    navigation: {
      confirmBackToLogin: "Go back to sign in?",
      backToLogin: "Back to Sign In",
      confirmBackToLoginMessage: "You'll need to sign up again if you go back",
      stayHere: "Stay Here",
    },
  },
};
