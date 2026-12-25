// locales/en/profile.ts - COMPLETE WITH ALL MISSING KEYS
// ============================================================================
export const profile = {
  title: "Profile",
  subtitle: "Manage your account and preferences",
  loading: "Loading...",

  // Member info
  memberSince: "Member since",
  joinedDate: "Joined {{date}}",

  // Member Levels
  memberLevel: {
    basic: "Basic",
    pro: "Pro",
    premium: "Premium",
  },

  // Status
  status: {
    verified: "Verified",
    pending: "Pending",
    online: "Online",
    offline: "Offline",
  },

  // Stats
  stats: {
    profile: "Profile",
    complete: "Complete",
    status: "Status",
    account: "Account",
    level: "Level",
    member: "Member",
    friends: "Friends",
    bookings: "Bookings",
    sports: "Sports",
  },

  // Actions
  actions: {
    share: "Share Profile",
    qrCode: "QR Code",
    edit: "Edit",
    changePhoto: "Change Photo",
  },

  // Profile Photo
  photo: {
    title: "Profile Photo",
    selectOption: "How would you like to update your photo?",
    camera: "Take Photo",
    gallery: "Choose from Gallery",
    change: "Change Photo",
    add: "Add Photo",
    delete: "Remove Photo",
    uploading: "Uploading photo...",
    updateSuccess: "Profile photo updated successfully",
    updateError: "Failed to update profile photo",
    confirmDelete: "Remove your profile photo?",
    deleteWarning: "This action cannot be undone.",
    description:
      "Add a photo to help others recognize you and make your profile more personal",
  },

  // Settings
  settings: {
    title: "Settings",

    editProfile: {
      title: "Edit Profile",
      description: "Update your personal information and sports preferences",
    },

    password: {
      title: "Change Password",
      description: "Update your account password for security",
      lastChanged: "Last changed {{date}}",
    },

    notifications: {
      title: "Notifications",
      description: "Manage your notification preferences",
      pushNotifications: "Push Notifications",
      emailNotifications: "Email Notifications",
    },

    theme: {
      title: "Appearance",
      description: "Customize the app's look and feel",
      current: "Current theme: {{theme}}",
      light: "Light Mode",
      dark: "Dark Mode",
      system: "Follow System",
    },

    language: {
      title: "Language",
      description: "Change the app language",
      current: "Current: {{language}}",
    },

    help: {
      title: "Help & Support",
      description: "Get assistance and learn more about SportMate",
      helpCenter: "Help Center",
      contactSupport: "Contact Support",
      faq: "Frequently Asked Questions",
    },
  },

  // Form
  form: {
    firstName: "First Name",
    lastName: "Last Name",
    displayName: "Display Name",
    email: "Email Address",
    phoneNumber: "Phone Number",
    dateOfBirth: "Date of Birth",
    bio: "Bio",
    location: "Location",
    website: "Website",

    save: "Save Changes",
    saving: "Saving changes...",
    cancel: "Cancel Changes",

    required: "Required field",
    optional: "Optional",

    bioPlaceholder:
      "Tell other players about yourself, your interests, and your sports experience...",
    websitePlaceholder: "https://yourwebsite.com",
    locationPlaceholder: "City, Country",

    profileUpdated: "Profile updated successfully",
    updateFailed: "Failed to update profile",
    updateSuccess: "Profile updated successfully",
    personalInfo: "Personal Information",
    personalInfoDesc: "Your basic profile information",
    displayNamePlaceholder: "Enter your display name",
    emailPlaceholder: "your.email@example.com",
    phonePlaceholder: "+1 (555) 123-4567",
    preferredSport: "Preferred Sport",
    selectLocation: "Select your location",
    selectSport: "Select Sport",
    selectDate: "Select date",
    visibleToOthers: "Visible to others",
    hiddenFromOthers: "Hidden from others",
    phoneFormat: "Enter exactly 8 digits, e.g., 12345678",
    selectCountry: "Select Country",
    search: "Search...",
    aboutYou: "About You",
    aboutYouDesc: "Tell others about your interests and experience",
    bioDesc:
      "Share your sports experience, interests, or anything that helps others get to know you",
    hiddenFromOthersDesc: "Only you can see this information",
    visibleToOthersDesc: "This will be visible to other users",
    dateOfBirthDesc: "Used to calculate your age for sports matching",
    fixErrors: "Fix Errors",
  },

  // Password Change
  password: {
    current: "Current Password",
    new: "New Password",
    confirm: "Confirm New Password",
    change: "Change Password",
    changing: "Updating password...",
    changeSuccess: "Password changed successfully",
    changeError: "Failed to change password",
    requirements: "Password Requirements:",
    minLength: "At least {{min}} characters long",
    uppercase: "At least one uppercase letter",
    lowercase: "At least one lowercase letter",
    number: "At least one number",
    securityDescription: "Choose a strong password to keep your account secure", // Added from logs
    currentPlaceholder: "Enter your current password", // Added from logs
    newPlaceholder: "Enter your new password", // Added from logs
    confirmPlaceholder: "Confirm your new password", // Added from logs
    req: {
      // Added for profile.password.req.*
      minLength: "At least 8 characters",
      uppercase: "One uppercase letter",
      lowercase: "One lowercase letter",
      number: "One number",
    },
  },

  // Sports
  sports: {
    title: "Sports Preferences",
    favoriteSport: "Favorite Sport",
    position: "Position",
    skillLevel: "Skill Level",
    selectSport: "Select Sport",
    selectPosition: "Select Position",
    selectSkillLevel: "Select Skill Level",
  },

  // Upcoming Bookings
  upcomingBookings: {
    title: "Upcoming Bookings",
    noBookings: "No upcoming bookings yet",
    bookNow: "Book Now",
  },

  // Favorite Venues
  favoriteVenues: {
    title: "Favorite Venues",
    noFavorites: "No favorite venues yet",
    exploreVenues: "Explore Venues",
  },

  // Payment
  payment: {
    title: "Payments",
    thisMonth: "This Month",
    transactions: "Transactions",
    paymentMethods: "Payment Methods",
    addMethod: "Add Method",
    default: "Default",
    recentTransactions: "Recent Transactions",
  },

  // Booking translations
  booking: {
    status: {
      confirmed: "Confirmed",
      pending: "Pending",
      cancelled: "Cancelled",
    },
    actions: {
      viewDetails: "View Details",
      cancel: "Cancel",
      reschedule: "Reschedule",
    },
  },

  // Venue translations
  venue: {
    status: {
      open: "Open",
      closed: "Closed",
    },
    bookings: "Bookings",
    actions: {
      quickBook: "Quick Book",
      viewDetails: "View Details",
    },
  },

  // Payment status translations
  paymentStatus: {
    completed: "Completed",
    pending: "Pending",
    failed: "Failed",
    refunded: "Refunded",
  },

  // Language settings
  language: {
    appLanguage: {
      title: "App Language",
      description: "Choose your preferred language",
      current: "Current: {{language}}",
      changing: "Changing language...",
      changed: "Language changed successfully",
      error: "Failed to change language",
    },
  },

  // Language toggle translations
  languageToggle: {
    english: "English",
    arabic: "العربية",
    selectLanguage: "Select Language",
    currentLanguage: "Current Language",
  },

  // Logout
  logout: {
    title: "Sign Out",
    confirm: "Are you sure you want to sign out?",
    button: "Sign Out",
    loggingOut: "Signing out...",
    error: "Failed to sign out. Please try again.",
  },

  // Validation messages
  validation: {
    required: "This field is required",
    invalidEmail: "Please enter a valid email address",
    invalidPhone: "Please enter a valid phone number",
    invalidWebsite: "Please enter a valid website URL",
    passwordTooShort: "Password must be at least 8 characters",
    passwordsDoNotMatch: "Passwords do not match",
    displayNameTooShort: "Display name must be at least 2 characters",
    displayNameTooLong: "Display name cannot exceed 30 characters",
    bioTooLong: "Bio cannot exceed 160 characters",
    locationTooLong: "Location cannot exceed 50 characters",
    passwordWeak: "Password is too weak", // Added from logs
  },

  // Success messages
  success: {
    profileUpdated: "Your profile has been updated successfully!",
    photoUpdated: "Profile photo updated successfully!",
    passwordChanged: "Password changed successfully!",
    emailVerified: "Email verified successfully!",
  },

  // Error messages
  error: {
    updateFailed: "Failed to update profile. Please try again.",
    photoUploadFailed: "Failed to upload photo. Please try again.",
    passwordChangeFailed: "Failed to change password. Please try again.",
    networkError: "Network error. Please check your connection.",
    serverError: "Server error. Please try again later.",
  },
};
