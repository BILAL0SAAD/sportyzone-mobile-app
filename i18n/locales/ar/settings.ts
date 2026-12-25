export const settings = {
  // Main settings screen
  title: "الإعدادات",
  subtitle: "تخصيص تجربة التطبيق",

  // App name
  appName: "سبورت كونكت",

  // Account section
  account: {
    title: "الحساب",
    profile: {
      title: "تعديل الملف الشخصي",
      description: "تحديث معلوماتك الشخصية وتفضيلاتك الرياضية",
      lastUpdated: "آخر تحديث {{date}}",
    },
    password: {
      title: "تغيير كلمة المرور",
      description: "تحديث كلمة مرور حسابك للأمان",
      lastChanged: "آخر تغيير {{date}}",
      neverChanged: "لم يتم التغيير مطلقًا",
      currentLabel: "كلمة المرور الحالية",
      newLabel: "كلمة المرور الجديدة",
      confirmLabel: "تأكيد كلمة المرور",
      currentPlaceholder: "أدخل كلمة المرور الحالية",
      newPlaceholder: "أدخل كلمة المرور الجديدة",
      confirmPlaceholder: "تأكيد كلمة المرور الجديدة",
      forgotPassword: "هل نسيت كلمة المرور؟",
      successTitle: "نجاح",
      successMessage: "تم تغيير كلمة المرور بنجاح!",
      changing: "جاري تغيير كلمة المرور...",
      submit: "تغيير كلمة المرور",
      requirements: {
        title: "متطلبات كلمة المرور",
        minLength: "٨ أحرف على الأقل",
        uppercase: "يحتوي على حرف كبير",
        lowercase: "يحتوي على حرف صغير",
        number: "يحتوي على رقم واحد على الأقل",
      },
      reset: {
        title: "إعادة تعيين كلمة المرور",
        description: "أدخل بريدك الإلكتروني لتلقي تعليمات إعادة التعيين",
        infoTitle: "إعادة تعيين كلمة المرور",
        infoDescription:
          "أدخل عنوان بريدك الإلكتروني وسنرسل لك تعليمات لإعادة تعيين كلمة المرور. ستحتاج إلى تسجيل الدخول مجددًا بعد إعادة التعيين.",
        emailLabel: "عنوان البريد الإلكتروني",
        emailPlaceholder: "أدخل عنوان بريدك الإلكتروني",
        successTitle: "تم إرسال بريد إعادة التعيين",
        successMessage:
          "لقد أرسلنا رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني. يرجى التحقق من مجلد البريد العشوائي أو حاول مرة أخرى.",
        backToLogin: "العودة إلى تسجيل الدخول",
        submit: "إرسال بريد إعادة التعيين",
        sending: "جاري إرسال بريد إعادة التعيين...",
        helpTitle: "هل تحتاج إلى مساعدة؟",
        helpDescription:
          "إذا لم تتلق البريد الإلكتروني خلال بضع دقائق، تحقق من مجلد البريد العشوائي أو حاول مرة أخرى.",
        contactSupport: "تواصل مع الدعم",
      },
    },
    security: {
      title: "الأمان",
      description: "المصادقة الثنائية وإعدادات الأمان",
      twoFactor: "المصادقة الثنائية",
      loginAlerts: "تنبيهات تسجيل الدخول",
      deviceManagement: "إدارة الأجهزة",
    },
  },

  // Privacy section - Fixed structure to match component expectations
  privacy: {
    title: "الخصوصية والأمان",
    description: "تحكم في إعدادات الخصوصية والأمان",
    location: {
      title: "الموقع والنشاط",
      locationSharing: {
        title: "مشاركة الموقع",
        description: "مشاركة موقعك للعثور على الملاعب واللاعبين القريبين",
      },
      activityStatus: {
        title: "حالة النشاط",
        description: "إظهار متى تكون متصلاً ونشطًا مؤخرًا",
      },
    },
    contact: {
      title: "الاتصال والاكتشاف",
      contactDiscovery: {
        title: "اكتشاف الاتصال",
        description:
          "السماح للأصدقاء بالعثور عليك باستخدام رقم هاتفك أو بريدك الإلكتروني",
      },
    },
    legal: {
      title: "القانوني",
      privacyPolicy: {
        title: "سياسة الخصوصية",
        description: "اقرأ سياسة الخصوصية الخاصة بنا",
        content: `آخر تحديث: يناير ٢٠٢٥

المعلومات التي نجمعها
نقوم بجمع المعلومات التي تقدمها لنا مباشرة، مثل عند إنشاء حساب، تحديث ملفك الشخصي، أو التواصل معنا.

كيفية استخدام معلوماتك
نستخدم المعلومات التي نجمعها لتوفير خدماتنا وصيانتها وتحسينها، بما في ذلك إنشاء حسابك وإدارته وربطك بالمستخدمين الآخرين.

مشاركة المعلومات
لا نبيع أو نتاجر أو ننقل معلوماتك الشخصية إلى أطراف ثالثة دون موافقتك، إلا للامتثال للالتزامات القانونية أو حماية حقوقنا.

أمان البيانات
ننفذ تدابير أمنية مناسبة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو التغيير أو الكشف أو التدمير.

حقوقك
لديك الحق في الوصول إلى معلوماتك الشخصية أو تصحيحها أو حذفها، والانسحاب من الاتصالات التسويقية.

اتصل بنا
إذا كانت لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى التواصل معنا عبر privacy@yourapp.com`,
      },
      termsOfService: {
        title: "شروط الخدمة",
        description: "اقرأ شروطنا وأحكامنا",
        content: `آخر تحديث: يناير ٢٠٢٥

قبول الشروط
باستخدام تطبيقنا، فإنك توافق على الالتزام بشروط وأحكام هذه الاتفاقية.

ترخيص الاستخدام
يُمنح الإذن بتنزيل نسخة واحدة مؤقتة من التطبيق للاستخدام الشخصي غير التجاري فقط.

حسابات المستخدمين
عند إنشاء حساب معنا، يجب عليك تقديم معلومات دقيقة وكاملة ومحدثة دائمًا.

محتوى المستخدم
تظل ملكية أي محتوى تقدمه أو تنشره أو تعرضه على الخدمة لك.

الاستخدامات المحظورة
لا يجوز استخدام خدمتنا لأي غرض غير قانوني أو لانتهاك أي قوانين دولية أو محلية.

الإنهاء
يجوز لنا إنهاء حسابك أو تعليقه فورًا، دون إشعار مسبق أو مسؤولية، لأي سبب.

إخلاء المسؤولية
يتم تقديم المعلومات على هذا التطبيق "كما هي". ننفي صراحة جميع الضمانات.

معلومات الاتصال
يمكن إرسال الأسئلة حول شروط الخدمة إلينا عبر legal@yourapp.com`,
      },
    },
    errors: {
      updateFailed: {
        title: "خطأ",
        message: "فشل في تحديث الإعداد. يرجى المحاولة مرة أخرى.",
      },
    },
    visibility: {
      title: "رؤية الملف الشخصي",
      description: "تحكم في من يمكنه العثور على ملفك الشخصي ورؤيته",
      searchable: "الظهور في نتائج البحث",
      showOnlineStatus: "إظهار حالة الاتصال",
      showLastSeen: "إظهار آخر ظهور",
      options: {
        public: "عام",
        friends: "الأصدقاء فقط",
        private: "خاص",
      },
    },
  },

  // Notifications section
  notifications: {
    title: "الإشعارات",
    description: "إدارة تفضيلات الإشعارات",
    masterNotifications: {
      title: "تفعيل الإشعارات",
      description: "السماح للتطبيق بإرسال إشعارات فورية",
    },
    testNotification: {
      title: "اختبار الإشعار",
      description: "معاينة شكل الإشعارات",
      alertTitle: "🏟️ اختبار الإشعار",
      alertMessage: "تذكير الحجز: يبدأ حجز ملعبك خلال ساعة واحدة. استعد للعب!",
      alertDismiss: "إغلاق",
      alertViewBooking: "عرض الحجز",
      disabledMessage: "يرجى تفعيل الإشعارات أولاً.",
    },
    booking: {
      title: "إشعارات الحجز",
      description: "البقاء على اطلاع بحجوزات الملاعب",
      reminders: {
        title: "تذكيرات الحجز",
        description: "تلقي تذكير قبل بدء الحجز",
      },
      reminderTime: {
        title: "توقيت التذكير",
        description: "متى يتم تذكيرك قبل الحجوزات",
        options: {
          "15": "قبل ١٥ دقيقة",
          "30": "قبل ٣٠ دقيقة",
          "60": "قبل ساعة واحدة",
          "120": "قبل ساعتين",
          "1440": "قبل يوم واحد",
        },
      },
      confirmations: {
        title: "تأكيدات الحجز",
        description: "تلقي إشعار عند تأكيد الحجوزات",
      },
      updates: {
        title: "تحديثات الحجز",
        description: "تغييرات الملعب، تحديثات الوقت، تنبيهات الطقس",
      },
      cancellations: {
        title: "الإلغاءات",
        description: "عند إلغاء الحجوزات أو إعادة جدولتها",
      },
    },
    social: {
      title: "إشعارات اجتماعية",
      description: "البقاء على تواصل مع الأصدقاء والفرق",
      friendRequests: {
        title: "طلبات الصداقة",
        description: "طلبات صداقة جديدة وقبولها",
      },
      gameInvitations: {
        title: "دعوات الألعاب",
        description: "دعوات للانضمام إلى المباريات",
      },
      teamInvitations: {
        title: "دعوات الفريق",
        description: "دعوات للانضمام إلى الفرق",
      },
      friendActivity: {
        title: "نشاط الأصدقاء",
        description: "عندما يحجز الأصدقاء ملاعب أو ينضمون لألعاب",
      },
    },
    messages: {
      title: "الرسائل",
      description: "إشعارات الدردشة والاتصالات",
      directMessages: {
        title: "الرسائل المباشرة",
        description: "رسائل فردية من مستخدمين آخرين",
      },
      groupMessages: {
        title: "رسائل المجموعة",
        description: "رسائل في دردشات الفرق والمجموعات",
      },
      emailNotifications: {
        title: "إشعارات البريد الإلكتروني",
        description: "تلقي تحديثات مهمة عبر البريد الإلكتروني",
      },
    },
    system: {
      title: "النظام والأمان",
      description: "إشعارات التطبيق والحساب المهمة",
      securityAlerts: {
        title: "تنبيهات الأمان",
        description: "محاولات تسجيل الدخول وتحذيرات الأمان",
      },
      appUpdates: {
        title: "تحديثات التطبيق",
        description: "ميزات جديدة وتحديثات الإصدار",
      },
    },
    push: {
      title: "الإشعارات الفورية",
      description: "تلقي الإشعارات على جهازك",
      enabled: "مفعل",
      disabled: "معطل",
      types: {
        bookings: "تحديثات الحجوزات",
        messages: "رسائل جديدة",
        gameInvites: "دعوات الألعاب",
        friendRequests: "طلبات الصداقة",
        promotions: "العروض والترويج",
        reminders: "تذكيرات الأحداث",
      },
    },
    email: {
      title: "إشعارات البريد الإلكتروني",
      description: "تلقي الإشعارات عبر البريد الإلكتروني",
      frequency: "تكرار البريد الإلكتروني",
      frequencies: {
        immediately: "فورًا",
        daily: "ملخص يومي",
        weekly: "ملخص أسبوعي",
        never: "أبدًا",
      },
      types: {
        bookingConfirmations: "تأكيدات الحجز",
        cancellations: "الإلغاءات",
        receipts: "إيصالات الدفع",
        newsletter: "النشرة الإخبارية",
        updates: "تحديثات التطبيق",
      },
    },
    sound: {
      title: "الصوت والاهتزاز",
      description: "تخصيص أصوات الإشعارات",
      sound: "صوت الإشعار",
      vibration: "الاهتزاز",
      silent: "الوضع الصامت",
    },
    alerts: {
      disableNotifications: {
        title: "الإشعارات معطلة",
        message:
          "يمكنك إعادة تفعيل الإشعارات في أي وقت من هذه الشاشة أو إعدادات جهازك.",
      },
      enableNotifications: {
        title: "تفعيل الإشعارات",
        message:
          "لتلقي الإشعارات الفورية، يرجى تفعيلها في إعدادات جهازك إذا طُلب ذلك.",
        cancel: "إلغاء",
        openSettings: "فتح الإعدادات",
      },
      settingsError: {
        title: "خطأ",
        message: "تعذر فتح إعدادات الجهاز",
      },
    },
  },

  // Appearance section
  appearance: {
    title: "المظهر",
    description: "تخصيص مظهر التطبيق",
    theme: {
      title: "مظهر التطبيق",
      description: "اختر المظهر المفضل لديك",
      current: "المظهر الحالي: {{theme}}",
      options: {
        light: "الوضع الفاتح",
        dark: "الوضع الداكن",
        system: "تتبع النظام",
      },
    },
    display: {
      title: "العرض",
      fontSize: "حجم الخط",
      compactMode: "الوضع المضغوط",
      showIcons: "إظهار الأيقونات",
      fontSizes: {
        small: "صغير",
        medium: "متوسط",
        large: "كبير",
        extraLarge: "كبير جدًا",
      },
    },
  },

  // Language & Region section
  language: {
    title: "اللغة والمنطقة",
    description: "تغيير اللغة والإعدادات الإقليمية",
    appLanguage: {
      title: "لغة التطبيق",
      description: "اختر لغتك المفضلة",
      current: "الحالية: {{language}}",
      changing: "جاري تغيير اللغة...",
      changed: "تم تغيير اللغة بنجاح",
      error: "فشل في تغيير اللغة",
    },
    region: {
      title: "المنطقة",
      description: "حدد موقعك للحصول على توصيات أفضل",
      current: "الحالية: {{region}}",
      detect: "كشف تلقائي",
    },
    dateTime: {
      title: "التاريخ والوقت",
      format: "تنسيق التاريخ",
      timeZone: "المنطقة الزمنية",
      use24Hour: "استخدام تنسيق ٢٤ ساعة",
    },
  },

  // Payment & Billing section
  payment: {
    title: "طرق الدفع",
    description: "إدارة طرق الدفع والفوترة",
    securePaymentsTitle: "مدفوعات آمنة",
    securePaymentsDescription:
      "معلومات الدفع الخاصة بك مشفرة وآمنة. لا نقوم بتخزين تفاصيل بطاقتك الكاملة أبدًا.",
    addMethodTitle: "إضافة طريقة دفع",
    addMethodDescription: "بطاقة ائتمان، بطاقة خصم، أو محفظة رقمية",
    addMethodMessage: "اختر كيفية الدفع",
    yourMethodsTitle: "طرق الدفع الخاصة بك",
    settingsTitle: "إعدادات الدفع",
    billingHistoryTitle: "تاريخ الفواتير",
    billingHistoryDescription: "عرض معاملاتك وإيصالاتك السابقة",
    autoPayTitle: "إعدادات الدفع التلقائي",
    autoPayDescription: "إدارة تفضيلات الدفع التلقائي",
    defaultLabel: "افتراضي",
    expires: "ينتهي في",
    optionsTitle: "خيارات طريقة الدفع",
    optionsMessage: "ماذا تريد أن تفعل؟",
    setDefault: "تعيين كافتراضي",
    deleteMethodTitle: "حذف طريقة الدفع",
    deleteMethodMessage: "هل أنت متأكد من إزالة طريقة الدفع هذه؟",
    cardTypes: {
      visa: "فيزا",
      mastercard: "ماستركارد",
      paypal: "بايبال",
      apple_pay: "آبل باي",
      card: "بطاقة",
      creditDebit: "بطاقة ائتمان/خصم",
    },
    methods: {
      title: "طرق الدفع",
      description: "إضافة وإدارة طرق الدفع",
      addNew: "إضافة طريقة جديدة",
      default: "افتراضي",
      expired: "منتهي الصلاحية",
    },
    billing: {
      title: "تاريخ الفواتير",
      description: "عرض تاريخ معاملاتك",
      downloadReceipt: "تحميل الإيصال",
      refund: "طلب استرداد",
    },
    subscription: {
      title: "الاشتراك",
      description: "إدارة خطة اشتراكك",
      current: "الخطة الحالية",
      upgrade: "ترقية الخطة",
      cancel: "إلغاء الاشتراك",
      renewsOn: "يتجدد في {{date}}",
    },
  },

  // Help & Support section
  help: {
    title: "المساعدة والدعم",
    description: "الحصول على المساعدة والدعم",
    searchPlaceholder: "البحث في مقالات المساعدة...",
    errors: {
      email: "تعذر فتح تطبيق البريد الإلكتروني",
      phone: "تعذر فتح تطبيق الهاتف",
    },
    supportOptions: {
      title: "تواصل مع الدعم",
      liveChat: {
        title: "الدردشة المباشرة",
        description: "تواصل مع فريق الدعم في الوقت الفعلي",
        message:
          "الدردشة المباشرة متاحة من الإثنين إلى الجمعة، من الساعة ٩ صباحًا حتى ٦ مساءً بتوقيت EST. هل تود بدء جلسة دردشة؟",
        start: "بدء الدردشة",
      },
      email: {
        title: "دعم البريد الإلكتروني",
        description: "أرسل لنا بريدًا إلكترونيًا وسنرد خلال ٢٤ ساعة",
        subject: "طلب دعم سبورتي زون",
      },
      phone: {
        title: "دعم الهاتف",
        description: "اتصل بخط الدعم الساخن لدينا للمشكلات العاجلة",
      },
      bug: {
        title: "الإبلاغ عن خطأ",
        description: "ساعدنا في التحسين من خلال الإبلاغ عن المشكلات الفنية",
      },
    },
    faqs: {
      title: "الأسئلة الشائعة",
      empty: "لم يتم العثور على أي أسئلة شائعة تطابق بحثك",
      bookVenue: {
        question: "كيف يمكنني حجز مكان رياضي؟",
        answer:
          "يمكنك حجز مكان من خلال تصفح المواقع المتاحة، اختيار الوقت المفضل لديك، وإكمال عملية الدفع. يتم تأكيد جميع الحجوزات فورًا.",
      },
      cancelBooking: {
        question: "هل يمكنني إلغاء حجزي؟",
        answer:
          "نعم، يمكنك إلغاء الحجز قبل ٢٤ ساعة من الوقت المحدد لاسترداد المبلغ بالكامل. قد تتكبد الإلغاءات خلال ٢٤ ساعة رسومًا.",
      },
      changePassword: {
        question: "كيف يمكنني تغيير كلمة المرور؟",
        answer:
          "انتقل إلى الإعدادات > تغيير كلمة المرور. ستحتاج إلى إدخال كلمة المرور الحالية وتعيين كلمة مرور جديدة.",
      },
      paymentMethods: {
        question: "ما هي طرق الدفع التي تقبلونها؟",
        answer:
          "نقبل جميع بطاقات الائتمان الرئيسية (فيزا، ماستركارد، أمريكان إكسبريس)، بايبال، وآبل باي. تتم معالجة جميع المدفوعات بشكل آمن.",
      },
      reportIssue: {
        question: "كيف يمكنني الإبلاغ عن مشكلة في مكان؟",
        answer:
          "يمكنك الإبلاغ عن المشكلات من خلال صفحة تفاصيل المكان أو التواصل مع فريق الدعم مباشرة. سنتحقق ونرد خلال ٢٤ ساعة.",
      },
    },
    resources: {
      title: "موارد إضافية",
      userGuide: {
        title: "دليل المستخدم",
        description: "دليل شامل حول كيفية استخدام سبورتي زون",
      },
      terms: {
        title: "شروط الخدمة",
        description: "اقرأ شروطنا وأحكامنا",
      },
      privacy: {
        title: "سياسة الخصوصية",
        description: "تعرف على كيفية حمايتنا لخصوصيتك",
      },
    },
    contact: {
      title: "ما زلت بحاجة إلى مساعدة؟",
      description:
        "فريق الدعم لدينا متاح على مدار الساعة لمساعدتك في أي أسئلة أو مشكلات.",
    },
    helpCenter: {
      title: "مركز المساعدة",
      description: "تصفح الأسئلة الشائعة",
    },
    feedback: {
      title: "إرسال تعليقات",
      description: "ساعدنا في تحسين التطبيق",
      bugReport: "الإبلاغ عن خطأ",
      featureRequest: "طلب ميزة",
      general: "تعليقات عامة",
    },
    about: {
      title: "حول",
      description:
        "سبورت كونكت هو تطبيق الحجز الرياضي المثالي الخاص بك. ابحث عن الملاعب والمرافق وحجزها بسهولة بالقرب منك.",
      version: "الإصدار {{version}}",
      copyright: "© ٢٠٢٥ سبورت كونكت",
      termsOfService: "شروط الخدمة",
      privacyPolicy: "سياسة الخصوصية",
      licenses: "تراخيص المصدر المفتوح",
    },
  },

  // Advanced section
  advanced: {
    title: "متقدم",
    description: "إعدادات متقدمة للمستخدمين المحترفين",
    storage: {
      title: "التخزين والذاكرة المؤقتة",
      description: "إدارة تخزين التطبيق والذاكرة المؤقتة",
      cacheSize: "حجم الذاكرة المؤقتة: {{size}}",
      clearCache: "مسح الذاكرة المؤقتة",
      offlineData: "البيانات غير المتصلة",
      autoDownload: "تحميل المحتوى تلقائيًا",
    },
    developer: {
      title: "خيارات المطور",
      description: "إعدادات للمطورين والاختبار",
      debugMode: "وضع التصحيح",
      testMode: "وضع الاختبار",
      apiEndpoint: "نقطة نهاية API",
    },
    reset: {
      title: "إعادة تعيين الإعدادات",
      description: "إعادة تعيين التطبيق للإعدادات الافتراضية",
      resetAll: "إعادة تعيين جميع الإعدادات",
      resetConfirm:
        "هل أنت متأكد من إعادة تعيين جميع الإعدادات؟ لا يمكن التراجع عن هذا الإجراء.",
      resetSuccess: "تم إعادة تعيين الإعدادات بنجاح",
    },
  },

  // Actions
  actions: {
    save: "حفظ التغييرات",
    saving: "جاري الحفظ...",
    saved: "تم حفظ الإعدادات",
    cancel: "إلغاء",
    reset: "إعادة تعيين",
    apply: "تطبيق",
    enable: "تفعيل",
    disable: "تعطيل",
    change: "تغيير",
    update: "تحديث",
    delete: "حذف",
    confirm: "تأكيد",
    back: "رجوع",
    close: "إغلاق",
    ok: "موافق",
    error: "خطأ",
  },

  // States
  states: {
    loading: "جاري تحميل الإعدادات...",
    saving: "جاري حفظ التغييرات...",
    error: "فشل في تحميل الإعدادات",
    saved: "تم حفظ التغييرات بنجاح",
    resetRequired: "مطلوب إعادة تشغيل التطبيق",
  },

  // Validation
  validation: {
    passwordWeak: "ضعيف",
    passwordMedium: "متوسط",
    passwordGood: "جيد",
    passwordStrong: "قوي",
    currentPasswordRequired: "كلمة المرور الحالية مطلوبة",
    newPasswordRequired: "كلمة المرور الجديدة مطلوبة",
    passwordMinLength: "يجب أن تكون كلمة المرور ٨ أحرف على الأقل",
    confirmPasswordRequired: "يرجى تأكيد كلمة المرور",
    passwordsDoNotMatch: "كلمتا المرور غير متطابقتين",
    newPasswordDifferent: "يجب أن تكون كلمة المرور الجديدة مختلفة عن الحالية",
    emailRequired: "البريد الإلكتروني مطلوب",
    emailInvalid: "يرجى إدخال عنوان بريد إلكتروني صالح",
  },

  // Language toggle
  languageToggle: {
    english: "الإنجليزية",
    arabic: "العربية",
    selectLanguage: "اختيار اللغة",
    currentLanguage: "اللغة الحالية",
    switchLanguage: "تبديل اللغة",
  },

  // Logout
  logout: {
    title: "تسجيل الخروج",
    confirm: "هل أنت متأكد من تسجيل الخروج؟",
    button: "تسجيل الخروج",
  },

  // About section
  about: {
    title: "حول",
    description:
      "SportyZone هو تطبيقك المثالي لحجز الملاعب الرياضية. اكتشف الملاعب والمرافق القريبة منك وحجزها بسهولة وسرعة.",
    version: "الإصدار {{version}}",
    copyright: "© SportyZone ٢٠٢٥",
  },
};
