export const settings = {
  // Main settings screen
  title: "Settings",
  subtitle: "Customize your app experience",

  // App name
  appName: "SportConnect",

  // Account section
  account: {
    title: "Account",
    profile: {
      title: "Edit Profile",
      description: "Update your personal information and sports preferences",
      lastUpdated: "Last updated {{date}}",
    },
    password: {
      title: "Change Password",
      description: "Update your account password for security",
      lastChanged: "Last changed {{date}}",
      neverChanged: "Never changed",
      currentLabel: "Current Password",
      newLabel: "New Password",
      confirmLabel: "Confirm Password",
      currentPlaceholder: "Enter your current password",
      newPlaceholder: "Enter your new password",
      confirmPlaceholder: "Confirm your new password",
      forgotPassword: "Forgot Password?",
      successTitle: "Success",
      successMessage: "Password changed successfully!",
      changing: "Changing Password...",
      submit: "Change Password",
      requirements: {
        title: "Password Requirements",
        minLength: "At least 8 characters long",
        uppercase: "Contains uppercase letter",
        lowercase: "Contains lowercase letter",
        number: "Contains at least one number",
      },
      reset: {
        title: "Reset Password",
        description: "Enter your email to receive reset instructions",
        infoTitle: "Password Reset",
        infoDescription:
          "Enter your email address and we'll send you instructions to reset your password. You'll need to log in again after resetting.",
        emailLabel: "Email Address",
        emailPlaceholder: "Enter your email address",
        successTitle: "Reset Email Sent",
        successMessage:
          "We've sent a password reset link to your email. Please check your inbox and follow the instructions.",
        backToLogin: "Back to Login",
        submit: "Send Reset Email",
        sending: "Sending Reset Email...",
        helpTitle: "Need Help?",
        helpDescription:
          "If you don't receive the email within a few minutes, check your spam folder or try again.",
        contactSupport: "Contact Support",
      },
    },

    privacy: {
      title: "Privacy & Safety",
      description: "Control your privacy and safety settings",
      location: {
        title: "Location & Activity",
        description: "Manage location and activity settings",
        locationSharing: {
          title: "Location Sharing",
          description: "Share your location to find nearby venues and players",
        },
        activityStatus: {
          title: "Activity Status",
          description: "Show when you're online and recently active",
        },
      },
      contact: {
        title: "Contact & Discovery",
        description: "Manage contact and discovery settings",
        contactDiscovery: {
          title: "Contact Discovery",
          description: "Let friends find you using your phone number or email",
        },
      },
      legal: {
        title: "Legal",
        description: "View legal documents",
        privacyPolicy: {
          title: "Privacy Policy",
          description: "Read our privacy policy",
          content: `Last updated: January 2025

INFORMATION WE COLLECT
We collect information you provide directly to us, such as when you create an account, update your profile, or communicate with us.

HOW WE USE YOUR INFORMATION
We use the information we collect to provide, maintain, and improve our services, including creating and managing your account and connecting you with other users.

INFORMATION SHARING
We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except to comply with legal obligations or protect our rights.

DATA SECURITY
We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.

YOUR RIGHTS
You have the right to access, correct, or delete your personal information, and to opt-out of marketing communications.

CONTACT US
If you have any questions about this Privacy Policy, please contact us at privacy@yourapp.com`,
        },
        termsOfService: {
          title: "Terms of Service",
          description: "Read our terms and conditions",
          content: `Last updated: January 2025

ACCEPTANCE OF TERMS
By accessing and using our app, you accept and agree to be bound by the terms and provision of this agreement.

USE LICENSE
Permission is granted to temporarily download one copy of the app for personal, non-commercial use only.

USER ACCOUNTS
When you create an account with us, you must provide information that is accurate, complete, and current at all times.

USER CONTENT
You retain ownership of any content you submit, post, or display on the service.

PROHIBITED USES
You may not use our service for any unlawful purpose or to violate any international, federal, provincial, or state laws.

TERMINATION
We may terminate or suspend your account immediately, without prior notice or liability, for any reason.

DISCLAIMER
The information on this app is provided on an 'as is' basis. We expressly disclaim all warranties.

CONTACT INFORMATION
Questions about the Terms of Service should be sent to us at legal@yourapp.com`,
        },
      },
    },
    security: {
      title: "Security",
      description: "Two-factor authentication and security settings",
      twoFactor: "Two-Factor Authentication",
      loginAlerts: "Login Alerts",
      deviceManagement: "Manage Devices",
    },
  },

  // Notifications section
  notifications: {
    title: "Notifications",
    description: "Manage your notification preferences",
    masterNotifications: {
      title: "Enable Notifications",
      description: "Allow the app to send you push notifications",
    },
    testNotification: {
      title: "Test Notification",
      description: "Preview how notifications will look",
      alertTitle: "🏟️ Test Notification",
      alertMessage:
        "Booking Reminder: Your field booking starts in 1 hour. Get ready to play!",
      alertDismiss: "Dismiss",
      alertViewBooking: "View Booking",
      disabledMessage: "Please enable notifications first.",
    },
    booking: {
      title: "Booking Notifications",
      description: "Stay updated about your field bookings",
      reminders: {
        title: "Booking Reminders",
        description: "Get reminded before your booking starts",
      },
      reminderTime: {
        title: "Reminder Timing",
        description: "When to remind you before bookings",
        options: {
          "15": "15 minutes before",
          "30": "30 minutes before",
          "60": "1 hour before",
          "120": "2 hours before",
          "1440": "1 day before",
        },
      },
      confirmations: {
        title: "Booking Confirmations",
        description: "Get notified when bookings are confirmed",
      },
      updates: {
        title: "Booking Updates",
        description: "Venue changes, time updates, weather alerts",
      },
      cancellations: {
        title: "Cancellations",
        description: "When bookings are cancelled or rescheduled",
      },
    },
    social: {
      title: "Social Notifications",
      description: "Stay connected with friends and teams",
      friendRequests: {
        title: "Friend Requests",
        description: "New friend requests and acceptances",
      },
      gameInvitations: {
        title: "Game Invitations",
        description: "Invites to join games and matches",
      },
      teamInvitations: {
        title: "Team Invitations",
        description: "Invitations to join teams",
      },
      friendActivity: {
        title: "Friend Activity",
        description: "When friends book venues or join games",
      },
    },
    messages: {
      title: "Messages",
      description: "Chat and communication notifications",
      directMessages: {
        title: "Direct Messages",
        description: "One-on-one messages from other users",
      },
      groupMessages: {
        title: "Group Messages",
        description: "Messages in team and group chats",
      },
      emailNotifications: {
        title: "Email Notifications",
        description: "Receive important updates via email",
      },
    },
    system: {
      title: "System & Security",
      description: "Important app and account notifications",
      securityAlerts: {
        title: "Security Alerts",
        description: "Login attempts and security warnings",
      },
      appUpdates: {
        title: "App Updates",
        description: "New features and version updates",
      },
    },
    push: {
      title: "Push Notifications",
      description: "Receive notifications on your device",
      enabled: "Enabled",
      disabled: "Disabled",
      types: {
        bookings: "Booking Updates",
        messages: "New Messages",
        gameInvites: "Game Invitations",
        friendRequests: "Friend Requests",
        promotions: "Promotions & Offers",
        reminders: "Event Reminders",
      },
    },
    email: {
      title: "Email Notifications",
      description: "Receive notifications via email",
      frequency: "Email Frequency",
      frequencies: {
        immediately: "Immediately",
        daily: "Daily Digest",
        weekly: "Weekly Summary",
        never: "Never",
      },
      types: {
        bookingConfirmations: "Booking Confirmations",
        cancellations: "Cancellations",
        receipts: "Payment Receipts",
        newsletter: "Newsletter",
        updates: "App Updates",
      },
    },
    sound: {
      title: "Sound & Vibration",
      description: "Customize notification sounds",
      sound: "Notification Sound",
      vibration: "Vibration",
      silent: "Silent Mode",
    },
    alerts: {
      disableNotifications: {
        title: "Notifications Disabled",
        message:
          "You can re-enable notifications anytime from this screen or your device settings.",
      },
      enableNotifications: {
        title: "Enable Notifications",
        message:
          "To receive push notifications, please enable them in your device settings if prompted.",
        cancel: "Cancel",
        openSettings: "Open Settings",
      },
      settingsError: {
        title: "Error",
        message: "Could not open device settings",
      },
    },
  },

  // Appearance section
  appearance: {
    title: "Appearance",
    description: "Customize the app's look and feel",
    theme: {
      title: "App Theme",
      description: "Choose your preferred theme",
      current: "Current theme: {{theme}}",
      options: {
        light: "Light Mode",
        dark: "Dark Mode",
        system: "Follow System",
      },
    },
    display: {
      title: "Display",
      fontSize: "Font Size",
      compactMode: "Compact Mode",
      showIcons: "Show Icons",
      fontSizes: {
        small: "Small",
        medium: "Medium",
        large: "Large",
        extraLarge: "Extra Large",
      },
    },
  },

  // Language & Region section
  language: {
    title: "Language & Region",
    description: "Change language and regional settings",
    appLanguage: {
      title: "App Language",
      description: "Choose your preferred language",
      current: "Current: {{language}}",
      changing: "Changing language...",
      changed: "Language changed successfully",
      error: "Failed to change language",
    },
    region: {
      title: "Region",
      description: "Set your location for better recommendations",
      current: "Current: {{region}}",
      detect: "Auto-detect",
    },
    dateTime: {
      title: "Date & Time",
      format: "Date Format",
      timeZone: "Time Zone",
      use24Hour: "Use 24-hour format",
    },
  },

  // Privacy & Safety section
  privacy: {
    title: "Privacy & Safety",
    description: "Control your privacy and safety settings",
    location: {
      title: "Location & Activity",
      description: "Manage location and activity settings",
      locationSharing: "Location Sharing",
      locationSharingDescription:
        "Share your location to find nearby venues and players",
      activityStatus: "Activity Status",
      activityStatusDescription: "Show when you're online and recently active",
    },
    contact: {
      title: "Contact & Discovery",
      description: "Manage contact and discovery settings",
      contactDiscovery: "Contact Discovery",
      contactDiscoveryDescription:
        "Let friends find you using your phone number or email",
    },
    legal: {
      title: "Legal",
      description: "View legal documents",
      privacyPolicy: "Privacy Policy",
      privacyPolicyDescription: "Read our privacy policy",
      termsOfService: "Terms of Service",
      termsOfServiceDescription: "Read our terms and conditions",
    },
    visibility: {
      title: "Profile Visibility",
      description: "Control who can find and see your profile",
      searchable: "Appear in Search Results",
      showOnlineStatus: "Show Online Status",
      showLastSeen: "Show Last Seen",
    },
  },

  // Payment & Billing section
  payment: {
    title: "Payment Methods",
    description: "Manage your payment methods and billing",
    securePaymentsTitle: "Secure Payments",
    securePaymentsDescription:
      "Your payment information is encrypted and secure. We never store your full card details.",
    addMethodTitle: "Add Payment Method",
    addMethodDescription: "Credit card, debit card, or digital wallet",
    addMethodMessage: "Choose how you'd like to pay",
    yourMethodsTitle: "Your Payment Methods",
    settingsTitle: "Payment Settings",
    billingHistoryTitle: "Billing History",
    billingHistoryDescription: "View your past transactions and receipts",
    autoPayTitle: "Auto-Pay Settings",
    autoPayDescription: "Manage automatic payment preferences",
    defaultLabel: "DEFAULT",
    expires: "Expires",
    optionsTitle: "Payment Method Options",
    optionsMessage: "What would you like to do?",
    setDefault: "Set as Default",
    deleteMethodTitle: "Delete Payment Method",
    deleteMethodMessage: "Are you sure you want to remove this payment method?",
    cardTypes: {
      visa: "Visa",
      mastercard: "Mastercard",
      paypal: "PayPal",
      apple_pay: "Apple Pay",
      card: "Card",
      creditDebit: "Credit/Debit Card",
    },
    methods: {
      title: "Payment Methods",
      description: "Add and manage payment methods",
      addNew: "Add New Method",
      default: "Default",
      expired: "Expired",
    },
    billing: {
      title: "Billing History",
      description: "View your transaction history",
      downloadReceipt: "Download Receipt",
      refund: "Request Refund",
    },
    subscription: {
      title: "Subscription",
      description: "Manage your subscription plan",
      current: "Current Plan",
      upgrade: "Upgrade Plan",
      cancel: "Cancel Subscription",
      renewsOn: "Renews on {{date}}",
    },
  },

  // Help & Support section
  help: {
    title: "Help & Support",
    description: "Get help and support",
    searchPlaceholder: "Search help articles...",
    errors: {
      email: "Could not open email app",
      phone: "Could not open phone app",
    },
    supportOptions: {
      title: "Contact Support",
      liveChat: {
        title: "Live Chat",
        description: "Chat with our support team in real-time",
        message:
          "Live chat is available Monday-Friday, 9 AM - 6 PM EST. Would you like to start a chat session?",
        start: "Start Chat",
      },
      email: {
        title: "Email Support",
        description: "Send us an email and we'll respond within 24 hours",
        subject: "SportyZone Support Request",
      },
      phone: {
        title: "Phone Support",
        description: "Call our support hotline for urgent issues",
      },
      bug: {
        title: "Report a Bug",
        description: "Help us improve by reporting technical issues",
      },
    },
    faqs: {
      title: "Frequently Asked Questions",
      empty: "No FAQs found matching your search",
      bookVenue: {
        question: "How do I book a sports venue?",
        answer:
          "You can book a venue by browsing available locations, selecting your preferred time slot, and completing the payment process. All bookings are confirmed instantly.",
      },
      cancelBooking: {
        question: "Can I cancel my booking?",
        answer:
          "Yes, you can cancel your booking up to 24 hours before your scheduled time for a full refund. Cancellations made within 24 hours may incur a fee.",
      },
      changePassword: {
        question: "How do I change my password?",
        answer:
          "Go to Settings > Change Password. You'll need to enter your current password and then set a new one.",
      },
      paymentMethods: {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and Apple Pay. All payments are processed securely.",
      },
      reportIssue: {
        question: "How do I report an issue with a venue?",
        answer:
          "You can report issues through the venue details page or contact our support team directly. We'll investigate and respond within 24 hours.",
      },
    },
    resources: {
      title: "Additional Resources",
      userGuide: {
        title: "User Guide",
        description: "Complete guide on how to use SportyZone",
      },
      terms: {
        title: "Terms of Service",
        description: "Read our terms and conditions",
      },
      privacy: {
        title: "Privacy Policy",
        description: "Learn how we protect your privacy",
      },
    },
    contact: {
      title: "Still need help?",
      description:
        "Our support team is available 24/7 to assist you with any questions or issues.",
    },
    helpCenter: {
      title: "Help Center",
      description: "Browse frequently asked questions",
    },
    feedback: {
      title: "Send Feedback",
      description: "Help us improve the app",
      bugReport: "Report a Bug",
      featureRequest: "Request a Feature",
      general: "General Feedback",
    },
    about: {
      title: "About Us",
      description:
        "SportConnect is your ultimate sports venue booking app. Find and book courts, fields, and facilities near you with ease.",
      version: "Version {{version}}",
      copyright: "© 2025 SportConnect",
      termsOfService: "Terms of Service",
      privacyPolicy: "Privacy Policy",
      licenses: "Open Source Licenses",
    },
  },

  // Advanced section
  advanced: {
    title: "Advanced",
    description: "Advanced settings for power users",
    storage: {
      title: "Storage & Cache",
      description: "Manage app storage and cache",
      cacheSize: "Cache Size: {{size}}",
      clearCache: "Clear Cache",
      offlineData: "Offline Data",
      autoDownload: "Auto-download Content",
    },
    developer: {
      title: "Developer Options",
      description: "Settings for developers and testing",
      debugMode: "Debug Mode",
      testMode: "Test Mode",
      apiEndpoint: "API Endpoint",
    },
    reset: {
      title: "Reset Settings",
      description: "Reset app to default settings",
      resetAll: "Reset All Settings",
      resetConfirm:
        "Are you sure you want to reset all settings? This cannot be undone.",
      resetSuccess: "Settings reset successfully",
    },
  },

  // Actions
  actions: {
    save: "Save Changes",
    saving: "Saving...",
    saved: "Settings saved",
    cancel: "Cancel",
    reset: "Reset",
    apply: "Apply",
    enable: "Enable",
    disable: "Disable",
    change: "Change",
    update: "Update",
    delete: "Delete",
    confirm: "Confirm",
    back: "Back",
    close: "Close",
    ok: "OK",
    error: "Error",
  },

  // States
  states: {
    loading: "Loading settings...",
    saving: "Saving changes...",
    error: "Failed to load settings",
    saved: "Changes saved successfully",
    resetRequired: "App restart required",
  },

  // Validation
  validation: {
    passwordWeak: "Weak",
    passwordMedium: "Medium",
    passwordGood: "Good",
    passwordStrong: "Strong",
    currentPasswordRequired: "Current password is required",
    newPasswordRequired: "New password is required",
    passwordMinLength: "Password must be at least 8 characters",
    confirmPasswordRequired: "Please confirm your password",
    passwordsDoNotMatch: "Passwords do not match",
    newPasswordDifferent:
      "New password must be different from current password",
    emailRequired: "Email is required",
    emailInvalid: "Please enter a valid email address",
  },

  // Language toggle
  languageToggle: {
    english: "English",
    arabic: "Arabic",
    selectLanguage: "Select Language",
    currentLanguage: "Current Language",
    switchLanguage: "Switch Language",
  },

  about: {
    title: "About",
    description:
      "SportyZone is your ultimate sports venue booking app. Easily find and book nearby courts and facilities.",
    version: "Version {{version}}",
    copyright: "© SportyZone 2025",
  },

  // Logout
  logout: {
    title: "Log Out",
    confirm: "Are you sure you want to log out?",
    button: "Log Out",
  },
};
