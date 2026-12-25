// locales/ar/home.ts - FIXED WITH MISSING KEY
// ============================================================================
export const home = {
  // Header
  header: {
    goodMorning: "صباح الخير",
    goodAfternoon: "مساء الخير",
    goodEvening: "مساء الخير",
    welcomePlayer: "مرحباً أيها اللاعب",
    welcomeBack: "مرحباً بعودتك",
    shortWelcome: "أهلاً بك!",
    defaultLocation: "موقعك",
  },

  // Refresh
  refresh: {
    refreshing: "جاري تحديث المحتوى...",
    refreshComplete: "تم تحديث المحتوى بنجاح",
    refreshError: "فشل في تحديث المحتوى",
    pullToRefresh: "اسحب لأسفل للتحديث",
    release: "اتركه للتحديث",
  },

  // Sports
  sports: {
    football: "كرة القدم",
    basketball: "كرة السلة",
    volleyball: "الكرة الطائرة",
    tennis: "التنس",
    cricket: "الكريكت",
    swimming: "السباحة",
    badminton: "الريشة الطائرة",
    tabletennis: "تنس الطاولة",
    running: "الجري",
    cycling: "ركوب الدراجات",
    baseball: "البيسبول",
    hockey: "الهوكي",
    rugby: "الرغبي",
    golf: "الجولف",
    pickYourSport: "اختر رياضتك",
    selectSport: "اختيار رياضة",
    allSports: "جميع الرياضات",
  },

  // Skill Levels
  skillLevels: {
    beginner: {
      label: "مبتدئ",
      description: "بداية الطريق أو تعلم الأساسيات",
    },
    intermediate: {
      label: "متوسط",
      description: "لديه بعض الخبرة ومعرفة باللعبة",
    },
    advanced: {
      label: "متقدم",
      description: "لاعب ماهر وذو خبرة عالية",
    },
    any: {
      label: "أي مستوى",
      description: "جميع مستويات المهارة مرحب بها",
    },
  },

  // Post Creation
  createPost: {
    placeholder: "ما هي لعبتك القادمة؟",
    whatIsYourGame: "ما هي لعبتك؟",
    choosePostType: "أي نوع من المنشورات تريد إنشاؤه؟",

    // Main action - ADD THIS LINE TO FIX THE MISSING KEY
    createPost: "إنشاء منشور",

    // Form fields
    gameDetails: "تفاصيل اللعبة",
    tellUsMore: "أخبرنا المزيد عن لعبة {{sport}}",
    describeGame: "صف لعبتك",
    gamePlaceholder: "أخبر الجميع عن لعبتك! ماذا يجب أن يتوقع اللاعبون؟",
    addMoreDetails: "أضف المزيد من التفاصيل لجذب اللاعبين المناسبين",
    lookingGood: "يبدو جيداً!",
    howManyPlayers: "كم عدد اللاعبين الذين تحتاجهم؟",
    skillLevel: "ما هو مستوى المهارة المطلوب؟",
    player: "لاعب",
    players: "لاعبين",

    // Booking related
    selectBooking: "اختر الحجز",
    linkVenueBooking: "ربط حجز الملعب بمنشورك",
    noBookingsFound: "لم يتم العثور على حجوزات لـ {{sport}}",
    createBookingPrompt: "قم بإنشاء حجز جديد للملعب",
    createNewBooking: "إنشاء حجز جديد",
    bookVenue: "احجز ملعب",

    actions: {
      createPost: "إنشاء منشور",
      creating: "جاري إنشاء منشورك...",
      discardPost: "تجاهل المنشور؟",
      discardConfirm: "هل أنت متأكد من تجاهل هذا المنشور؟ ستفقد كل تقدمك.",
      discard: "تجاهل",
      keepEditing: "متابعة التحرير",
    },

    validation: {
      selectPostType: "يرجى اختيار نوع المنشور",
      selectSport: "يرجى اختيار رياضة",
      describeGameRequired: "يرجى وصف لعبتك",
      specifyPlayers: "يرجى تحديد عدد اللاعبين المطلوبين",
      selectSkillLevel: "يرجى اختيار مستوى المهارة",
    },

    success: {
      postCreated: "تم إنشاء منشورك بنجاح!",
      postPublished: "تم نشر المنشور! يمكن للاعبين الآخرين رؤيته الآن.",
    },

    errors: {
      postCreationFailed:
        "فشل في إنشاء المنشور. يرجى التحقق من شبكتك والمحاولة مرة أخرى.",
      validationError: "يرجى التحقق من البيانات المدخلة",
    },
  },

  // Post Types
  postTypes: {
    needPlayer: {
      label: "البحث عن لاعبين",
      shortLabel: "لاعبين",
      description: "ابحث عن لاعبين للانضمام إلى لعبتك أو فريقك",
    },
    teamChallenge: {
      label: "تحدي فريق",
      shortLabel: "تحدي",
      description: "تحدى فريقاً آخر في مباراة",
    },
    openMatch: {
      label: "مباراة مفتوحة",
      shortLabel: "لعبة مفتوحة",
      description: "يمكن لأي شخص الانضمام إلى هذه اللعبة العادية",
    },
  },

  // Filters
  filters: {
    title: "العثور على لاعبين وألعاب",
    location: "الموقع",
    allLocations: "جميع المواقع",
    nearby: "قريب (2كم)",
    inCity: "في المدينة (10كم)",
    inRegion: "في المنطقة (25كم)",
    activeFilters: "{{count}} مرشحات نشطة",
    clearFilters: "مسح الكل",
    selectLocation: "اختر الموقع",
    withinRadius: "ضمن دائرة نصف قطرها {{radius}} كم",
    allSports: "جميع الرياضات",

    // Post type filters
    postTypes: {
      all: "جميع الأنواع",
      players: "البحث عن لاعبين",
      teams: "تحديات الفرق",
      matches: "المباريات المفتوحة",
    },
  },

  // Posts Display
  posts: {
    time: {
      now: "الآن",
      minutesAgo_one: "منذ دقيقة واحدة",
      minutesAgo_two: "منذ دقيقتين",
      minutesAgo_few: "منذ {{count}} دقائق",
      minutesAgo_many: "منذ {{count}} دقيقة",
      minutesAgo_other: "منذ {{count}} دقيقة",
      hoursAgo_one: "منذ ساعة واحدة",
      hoursAgo_two: "منذ ساعتين",
      hoursAgo_few: "منذ {{count}} ساعات",
      hoursAgo_many: "منذ {{count}} ساعة",
      hoursAgo_other: "منذ {{count}} ساعة",
      daysAgo_one: "منذ يوم واحد",
      daysAgo_two: "منذ يومين",
      daysAgo_few: "منذ {{count}} أيام",
      daysAgo_many: "منذ {{count}} يوماً",
      daysAgo_other: "منذ {{count}} يوم",
    },

    interactions: {
      like: "إعجاب",
      likes: "{{count}} إعجاب",
      share: "مشاركة",
      contact: "تواصل",
      interested: "مهتم",
      interestedCount: "{{count}} مهتم",
    },

    venue: {
      outdoor: "خارجي",
      indoor: "داخلي",
      facilities: "المرافق",
    },

    weather: {
      sunny: "مشمس",
      cloudy: "غائم",
      rainy: "ممطر",
      clear: "صافي",
      "partly cloudy": "غائم جزئياً",
    },

    emptyState: {
      title: "لم يتم العثور على منشورات",
      description:
        "لا توجد منشورات تطابق المرشحات الحالية. جرب تعديل معايير البحث أو أنشئ منشوراً جديداً.",
      createPost: "إنشاء منشور",
    },
  },
};
