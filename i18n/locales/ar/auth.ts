export const auth = {
  // Welcome/Landing Screen
  welcome: {
    title: "SportyZone",
    subtitle: "ملعبك، لعبتك. احجز الآن. 🏆",
    description: "احجز ملاعب، تواصل مع اللاعبين، ولا تفوت أي مباراة",
    getStarted: "ابدأ الآن",
    alreadyMember: "لديك حساب بالفعل؟",
    signIn: "تسجيل الدخول",
  },

  // Login Screen
  login: {
    title: "مرحباً بعودتك",
    welcomeBack: "مستعد لدخول الملعب؟ ⚽",
    missedYou: "افتقدناك! هيا نعود للعبة",

    form: {
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "أدخل بريدك الإلكتروني",
      passwordLabel: "كلمة المرور",
      passwordPlaceholder: "أدخل كلمة المرور",
      forgotPassword: "نسيت كلمة المرور؟",
      rememberMe: "احتفظ بتسجيل دخولي",
    },

    actions: {
      loginButton: "تسجيل الدخول",
      loggingIn: "جاري تسجيل الدخول...",
      noAccount: "جديد هنا؟",
      register: "إنشاء حساب",
      orContinueWith: "أو تابع باستخدام",
    },

    social: {
      google: "جوجل",
      apple: "آبل",
      facebook: "فيسبوك",
    },
  },

  // Signup Screen
  signup: {
    title: "SportyZone",

    subtitle: "أنشئ حسابك",
    welcomeMessage: "انضم لآلاف اللاعبين الذين يحجزون ويلعبون بالفعل 🎯",
    connectFriends: "احجز ملاعب، اعثر على زملاء الفريق، وطور مستواك",

    form: {
      emailLabel: "عنوان البريد الإلكتروني",
      emailPlaceholder: "أدخل بريدك الإلكتروني",
      usernameLabel: "اسم المستخدم",
      usernamePlaceholder: "أدخل اسم المستخدم",
      usernameHelper: "اسم المستخدم يمكن أن يحتوي على أحرف وأرقام وشرطات سفلية",
      phoneLabel: "رقم الهاتف",
      phonePlaceholder: "أدخل رقم هاتفك",
      phoneHelper: "سنرسل لك تأكيدات الحجز هنا",
      passwordLabel: "كلمة المرور",
      passwordPlaceholder: "أنشئ كلمة مرور آمنة",
      confirmPasswordLabel: "تأكيد كلمة المرور",
      confirmPasswordPlaceholder: "أكد كلمة المرور",
    },

    actions: {
      signupButton: "إنشاء حساب",
      signingUp: "جاري إنشاء حسابك...",
      alreadyHaveAccount: "لديك حساب بالفعل؟",
      login: "تسجيل الدخول",
      orSignUpWith: "أو سجل باستخدام",
    },

    terms: {
      agreement: "أوافق على شروط الخدمة وسياسة الخصوصية",
      mustAgree: "يرجى قبول شروطنا للمتابعة",
      readTerms: "اقرأ الشروط",
      readPrivacy: "سياسة الخصوصية",
    },

    passwordRequirements: {
      title: "يجب أن تتضمن كلمة المرور:",
      minLength: "8 أحرف على الأقل",
      uppercase: "حرف كبير واحد",
      lowercase: "حرف صغير واحد",
      number: "رقم واحد",
      special: "رمز خاص واحد",
    },

    success: {
      accountCreated: "تم إنشاء الحساب! 🎉",
      welcomeAboard: "مرحباً بك في فيلد مايت! يرجى تأكيد بريدك الإلكتروني",
      checkEmail: "تحقق من بريدك الإلكتروني لرابط التأكيد",
    },

    errors: {
      emailTaken: "هذا البريد الإلكتروني مسجل بالفعل",
      phoneTaken: "رقم الهاتف مستخدم بالفعل",
      weakPassword: "كلمة المرور ضعيفة جداً",
      passwordMismatch: "كلمتا المرور غير متطابقتين",
      invalidPhone: "يرجى إدخال رقم هاتف صحيح",
      registrationFailed: "فشل التسجيل. يرجى المحاولة مرة أخرى",
      networkError: "خطأ في الاتصال. تحقق من الإنترنت",
    },
  },

  // Forgot Password
  forgotPassword: {
    title: "إعادة تعيين كلمة المرور",
    headerTitle: "نسيت كلمة المرور؟",
    headerSubtitle: "لا تقلق! سنساعدك في العودة إلى الملعب 💪",

    form: {
      emailLabel: "عنوان البريد الإلكتروني",
      emailPlaceholder: "أدخل بريدك الإلكتروني المسجل",
    },

    actions: {
      sendResetEmail: "إرسال رابط إعادة التعيين",
      sending: "جاري الإرسال...",
      backToLogin: "العودة لتسجيل الدخول",
    },

    success: {
      title: "تم إرسال البريد! 📧",
      message: "تحقق من بريدك الإلكتروني لرابط إعادة تعيين كلمة المرور",
      checkInbox: "لا تنس فحص مجلد الرسائل المزعجة أيضاً",
    },

    errors: {
      emailNotFound: "لا يوجد حساب بهذا البريد الإلكتروني",
      invalidEmail: "يرجى إدخال بريد إلكتروني صحيح",
      tooManyRequests: "محاولات كثيرة. حاول مرة أخرى لاحقاً",
      networkError: "خطأ في الاتصال. يرجى المحاولة مرة أخرى",
      sendFailed: "فشل إرسال البريد. يرجى المحاولة مرة أخرى",
    },
  },

  // Email Verification
  verifyEmail: {
    title: "تأكيد بريدك الإلكتروني",
    subtitle: "أوشكنا على الانتهاء! 🚀",
    message: "أرسلنا رابط التأكيد إلى:",
    instructions:
      "انقر على الرابط في بريدك الإلكتروني لتفعيل حسابك وبدء حجز الملاعب",

    actions: {
      checkVerification: "أكدت بريدي الإلكتروني",
      checkingVerification: "جاري التحقق...",
      resendEmail: "إعادة إرسال بريد التأكيد",
      resending: "جاري الإرسال...",
      resendCooldown: "إعادة الإرسال خلال {{seconds}} ثانية",
    },

    success: {
      verified: "تم تأكيد البريد! مرحباً بك 🎉",
      accountActivated: "حسابك نشط الآن",
      redirecting: "ننقلك إلى لوحة التحكم...",
    },

    errors: {
      notVerified: "البريد غير مؤكد بعد. يرجى فحص صندوق الوارد",
      verificationFailed: "فشل التأكيد. يرجى المحاولة مرة أخرى",
      resendError: "فشل إعادة إرسال البريد",
      linkExpired: "انتهت صلاحية رابط التأكيد. اطلب رابطاً جديداً",
      alreadyVerified: "البريد مؤكد بالفعل",
    },

    help: {
      needHelp: "تحتاج مساعدة؟",
      contactSupport: "تواصل مع الدعم",
      troubleshooting: "تواجه مشكلة في التأكيد؟",
    },

    navigation: {
      confirmBackToLogin: "العودة لتسجيل الدخول؟",
      backToLogin: "العودة لتسجيل الدخول",
      confirmBackToLoginMessage: "ستحتاج للتسجيل مرة أخرى إذا عدت",
      stayHere: "البقاء هنا",
    },
  },
};
