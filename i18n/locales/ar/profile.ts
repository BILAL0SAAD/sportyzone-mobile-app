// locales/ar/profile.ts - COMPLETE WITH ALL MISSING KEYS
// ============================================================================
export const profile = {
  title: "الملف الشخصي",
  subtitle: "إدارة حسابك وتفضيلاتك", // Fixed typo from subtitleloc
  loading: "جاري التحميل...", // Added for profile.loading

  // Member info
  memberSince: "عضو منذ",
  joinedDate: "انضم في {{date}}",

  // Member Levels
  memberLevel: {
    basic: "أساسي",
    pro: "احترافي",
    premium: "مميز",
  },

  // Status
  status: {
    verified: "موثق",
    pending: "في الانتظار",
    online: "متصل",
    offline: "غير متصل",
  },

  // Stats
  stats: {
    profile: "الملف",
    complete: "مكتمل",
    status: "الحالة",
    account: "الحساب",
    level: "المستوى",
    member: "عضو",
    friends: "الأصدقاء",
    bookings: "الحجوزات",
    sports: "الرياضات",
  },

  // Actions
  actions: {
    share: "مشاركة الملف",
    qrCode: "رمز QR",
    edit: "تعديل",
    changePhoto: "تغيير الصورة",
  },

  // Profile Photo
  photo: {
    title: "صورة الملف الشخصي",
    selectOption: "كيف تريد تحديث صورتك؟",
    camera: "التقاط صورة",
    gallery: "اختيار من المعرض",
    change: "تغيير الصورة",
    add: "إضافة صورة",
    delete: "إزالة الصورة",
    uploading: "جاري رفع الصورة...",
    updateSuccess: "تم تحديث صورة الملف الشخصي بنجاح",
    updateError: "فشل في تحديث صورة الملف الشخصي",
    confirmDelete: "إزالة صورة ملفك الشخصي؟",
    deleteWarning: "لا يمكن التراجع عن هذا الإجراء.",
    description:
      "إضافة صورة لمساعدة الآخرين على التعرف عليك وجعل ملفك الشخصي أكثر تميزًا",
  },

  // Settings
  settings: {
    title: "الإعدادات",

    editProfile: {
      title: "تعديل الملف الشخصي",
      description: "تحديث معلوماتك الشخصية وتفضيلاتك الرياضية",
    },

    password: {
      title: "تغيير كلمة المرور",
      description: "تحديث كلمة مرور حسابك للأمان",
      lastChanged: "آخر تغيير {{date}}",
    },

    notifications: {
      title: "الإشعارات",
      description: "إدارة تفضيلات الإشعارات",
      pushNotifications: "الإشعارات الفورية",
      emailNotifications: "إشعارات البريد الإلكتروني",
    },

    theme: {
      title: "المظهر",
      description: "تخصيص مظهر التطبيق",
      current: "المظهر الحالي: {{theme}}",
      light: "الوضع الفاتح",
      dark: "الوضع الداكن",
      system: "تتبع النظام",
    },

    language: {
      title: "اللغة",
      description: "تغيير لغة التطبيق",
      current: "الحالية: {{language}}",
    },

    help: {
      title: "المساعدة والدعم",
      description: "احصل على المساعدة وتعلم المزيد عن سبورت مايت",
      helpCenter: "مركز المساعدة",
      contactSupport: "تواصل مع الدعم",
      faq: "الأسئلة الشائعة",
    },
  },

  // Form
  form: {
    firstName: "الاسم الأول",
    lastName: "الاسم الأخير",
    displayName: "الاسم المعروض",
    email: "عنوان البريد الإلكتروني",
    phoneNumber: "رقم الهاتف",
    dateOfBirth: "تاريخ الميلاد",
    bio: "نبذة عني",
    location: "الموقع",
    website: "الموقع الإلكتروني",

    save: "حفظ التغييرات",
    saving: "جاري حفظ التغييرات...",
    cancel: "إلغاء التغييرات",

    required: "حقل مطلوب",
    optional: "اختياري",

    bioPlaceholder:
      "أخبر اللاعبين الآخرين عن نفسك واهتماماتك وخبرتك الرياضية...",
    websitePlaceholder: "https://yourwebsite.com",
    locationPlaceholder: "المدينة، البلد",

    profileUpdated: "تم تحديث الملف الشخصي بنجاح",
    updateFailed: "فشل في تحديث الملف الشخصي",
    updateSuccess: "تم تحديث الملف الشخصي بنجاح", // For explicit match
    personalInfo: "معلومات شخصية",
    personalInfoDesc: "معلومات ملفك الشخصي الأساسية",
    displayNamePlaceholder: "أدخل اسمك المعروض",
    emailPlaceholder: "your.email@example.com",
    phonePlaceholder: "+1 (555) 123-4567",
    preferredSport: "الرياضة المفضلة", // For explicit match
    selectLocation: "اختر موقعك",
    selectSport: "اختيار رياضة",
    selectDate: "اختر التاريخ",
    visibleToOthers: "مرئي للآخرين",
    hiddenFromOthers: "مخفي عن الآخرين", // Added for PrivacyInput
    hiddenFromOthersDesc: "يمكنك فقط رؤية هذه المعلومات", // Added for PrivacyInput
    visibleToOthersDesc: "ستكون هذه المعلومات مرئية للمستخدمين الآخرين", // Added for PrivacyInput
    phoneFormat: "أدخل 8 أرقام بالضبط، مثل 12345678",
    selectCountry: "اختر البلد",
    search: "بحث...",
    aboutYou: "عنك",
    aboutYouDesc: "أخبر الآخرين عن اهتماماتك وخبراتك",
    bioDesc:
      "شارك خبراتك الرياضية، اهتماماتك، أو أي شيء يساعد الآخرين على التعرف عليك",
  },

  // Password Change
  password: {
    current: "كلمة المرور الحالية",
    new: "كلمة المرور الجديدة",
    confirm: "تأكيد كلمة المرور الجديدة",
    change: "تغيير كلمة المرور",
    changing: "جاري تحديث كلمة المرور...",
    changeSuccess: "تم تغيير كلمة المرور بنجاح",
    changeError: "فشل في تغيير كلمة المرور",

    requirements: "متطلبات كلمة المرور:",
    minLength: "{{min}} أحرف على الأقل",
    uppercase: "حرف كبير واحد على الأقل",
    lowercase: "حرف صغير واحد على الأقل",
    number: "رقم واحد على الأقل",
  },

  // Sports
  sports: {
    title: "التفضيلات الرياضية",
    favoriteSport: "الرياضة المفضلة",
    position: "الموقع",
    skillLevel: "مستوى المهارة",
    selectSport: "اختيار رياضة",
    selectPosition: "اختيار موقع",
    selectSkillLevel: "اختيار مستوى المهارة",
  },

  // Upcoming Bookings
  upcomingBookings: {
    title: "الحجوزات القادمة",
    noBookings: "لا توجد حجوزات قادمة بعد",
    bookNow: "احجز الآن",
  },

  // Favorite Venues
  favoriteVenues: {
    title: "الملاعب المفضلة",
    noFavorites: "لا توجد ملاعب مفضلة بعد",
    exploreVenues: "استكشف الملاعب",
  },

  // Payment
  payment: {
    title: "المدفوعات",
    thisMonth: "هذا الشهر",
    transactions: "المعاملات",
    paymentMethods: "طرق الدفع",
    addMethod: "إضافة طريقة دفع",
    default: "الافتراضي",
    recentTransactions: "المعاملات الأخيرة",
  },

  // Booking translations
  booking: {
    status: {
      confirmed: "مؤكد",
      pending: "قيد الانتظار",
      cancelled: "ملغى",
    },
    actions: {
      viewDetails: "عرض التفاصيل",
      cancel: "إلغاء",
      reschedule: "إعادة جدولة",
    },
  },

  // Venue translations
  venue: {
    status: {
      open: "مفتوح",
      closed: "مغلق",
    },
    bookings: "حجوزات",
    actions: {
      quickBook: "حجز سريع",
      viewDetails: "عرض التفاصيل",
    },
  },

  // Payment status translations
  paymentStatus: {
    completed: "مكتمل",
    pending: "قيد الانتظار",
    failed: "فشل",
    refunded: "مُسترد",
  },

  // Language toggle translations
  languageToggle: {
    english: "English",
    arabic: "العربية",
    selectLanguage: "اختيار اللغة",
    currentLanguage: "اللغة الحالية",
  },

  // Logout
  logout: {
    title: "تسجيل الخروج",
    confirm: "هل أنت متأكد من تسجيل الخروج؟",
    button: "تسجيل الخروج",
    loggingOut: "جاري تسجيل الخروج...",
    error: "فشل في تسجيل الخروج. يرجى المحاولة مرة أخرى.",
  },

  // Validation messages
  validation: {
    required: "هذا الحقل مطلوب",
    invalidEmail: "يرجى إدخال عنوان بريد إلكتروني صحيح",
    invalidPhone: "يرجى إدخال رقم هاتف صحيح",
    invalidWebsite: "يرجى إدخال رابط موقع صحيح",
    passwordTooShort: "كلمة المرور يجب أن تكون 8 أحرف على الأقل",
    passwordsDoNotMatch: "كلمات المرور غير متطابقة",
    displayNameTooShort: "الاسم المعروض يجب أن يكون حرفين على الأقل",
    displayNameTooLong: "الاسم المعروض لا يمكن أن يتجاوز 30 حرفاً",
    bioTooLong: "النبذة الشخصية لا يمكن أن تتجاوز 160 حرفاً",
    locationTooLong: "الموقع لا يمكن أن يتجاوز 50 حرفاً",
  },

  // Success messages
  success: {
    profileUpdated: "تم تحديث ملفك الشخصي بنجاح!",
    photoUpdated: "تم تحديث صورة الملف الشخصي بنجاح!",
    passwordChanged: "تم تغيير كلمة المرور بنجاح!",
    emailVerified: "تم التحقق من البريد الإلكتروني بنجاح!",
  },

  // Error messages
  error: {
    updateFailed: "فشل في تحديث الملف الشخصي. يرجى المحاولة مرة أخرى.",
    photoUploadFailed: "فشل في رفع الصورة. يرجى المحاولة مرة أخرى.",
    passwordChangeFailed: "فشل في تغيير كلمة المرور. يرجى المحاولة مرة أخرى.",
    networkError: "خطأ في الشبكة. يرجى التحقق من اتصالك.",
    serverError: "خطأ في الخادم. يرجى المحاولة لاحقاً.",
  },

  // Language settings
  language: {
    appLanguage: {
      title: "لغة التطبيق",
      description: "اختر لغتك المفضلة",
      current: "الحالية: {{language}}",
      changing: "جاري تغيير اللغة...",
      changed: "تم تغيير اللغة بنجاح",
      error: "فشل في تغيير اللغة",
    },
  },
};
