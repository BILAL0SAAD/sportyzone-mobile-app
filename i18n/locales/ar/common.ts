// locales/ar/common.ts - FIXED WITH ALL MISSING KEYS
// ============================================================================
export const common = {
  // Direct access keys (for backward compatibility)
  continue: "متابعة",
  back: "رجوع",
  next: "التالي",
  cancel: "إلغاء",
  ok: "موافق",
  viewAll: "عرض الكل", // Added missing key
  manage: "إدارة", // Added missing key
  today: "اليوم", // Added missing key
  tomorrow: "غداً", // Added missing key
  loading: "جاري التحميل...", // ✅ Add this missing key
  error: "خطأ", // ✅ Add this missing key
  success: "نجح", // ✅ Add this missing key

  // Basic actions
  actions: {
    cancel: "إلغاء",
    ok: "موافق",
    continue: "متابعة",
    back: "رجوع",
    next: "التالي",
    save: "حفظ",
    delete: "حذف",
    edit: "تعديل",
    share: "مشاركة",
    close: "إغلاق",
    search: "بحث",
    filter: "تصفية",
    select: "اختيار",
    confirm: "تأكيد",
    retry: "إعادة المحاولة",
    submit: "إرسال",
    reset: "إعادة تعيين",
    clear: "مسح",
    apply: "تطبيق",
    dismiss: "تجاهل",
    proceed: "المتابعة",
    update: "تحديث",
    remove: "إزالة",
    add: "إضافة",
    done: "تم",
    skip: "تخطي",
    viewAll: "عرض الكل",
    manage: "إدارة",
  },

  // States
  states: {
    loading: "جاري التحميل...",
    error: "خطأ",
    success: "نجح",
    warning: "تحذير",
    info: "معلومات",
    yes: "نعم",
    no: "لا",
    all: "الكل",
    none: "لا شيء",
    active: "نشط",
    inactive: "غير نشط",
    enabled: "مفعل",
    disabled: "معطل",
  },

  // Priority levels
  priority: {
    low: "منخفض",
    medium: "متوسط",
    high: "عالي",
    urgent: "عاجل",
  },

  // Time-related
  time: {
    now: "الآن",
    today: "اليوم",
    tomorrow: "غداً",
    yesterday: "أمس",
    thisWeek: "هذا الأسبوع",
    nextWeek: "الأسبوع القادم",
    thisMonth: "هذا الشهر",
    nextMonth: "الشهر القادم",
  },

  // Language
  language: {
    english: "الإنجليزية (EN)",
    arabic: "العربية (AR)",
    switchTo: "التبديل إلى {{language}}",
    currentLanguage: "اللغة الحالية",
    selectLanguage: "اختيار اللغة",
    languageChanged: "تم تغيير اللغة بنجاح",
    languageChangeError: "فشل في تغيير اللغة",
  },

  // Language Toggle (specific keys that components are looking for)
  languageToggle: {
    english: "English",
    arabic: "العربية",
    selectLanguage: "اختيار اللغة",
  },
};
