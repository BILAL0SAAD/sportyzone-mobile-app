// locales/ar/validation.ts
// ============================================================================
export const validation = {
  // General
  required: "هذا الحقل مطلوب",
  invalid: "تنسيق غير صالح",
  tooShort: "قصير جداً",
  tooLong: "طويل جداً",

  // Email
  emailRequired: "عنوان البريد الإلكتروني مطلوب",
  emailInvalid: "يرجى إدخال عنوان بريد إلكتروني صالح",
  emailTaken: "هذا البريد الإلكتروني مسجل بالفعل",

  //username
  usernameRequired: "اسم المستخدم مطلوب",
  usernameMinLength: "يجب أن يكون اسم المستخدم {{min}} أحرف على الأقل",
  usernameMaxLength: "يجب أن يكون اسم المستخدم {{max}} أحرف كحد أقصى",
  usernameInvalid:
    "اسم المستخدم يمكن أن يحتوي على أحرف وأرقام وشرطات سفلية فقط",
  usernameTaken: "اسم المستخدم هذا مأخوذ بالفعل",
  // Password
  passwordRequired: "كلمة المرور مطلوبة",
  passwordMinLength: "يجب أن تتكون كلمة المرور من {{min}} أحرف على الأقل",
  passwordMaxLength: "لا يمكن أن تتجاوز كلمة المرور {{max}} أحرف",
  passwordUppercase: "يجب أن تحتوي كلمة المرور على حرف كبير واحد على الأقل",
  passwordLowercase: "يجب أن تحتوي كلمة المرور على حرف صغير واحد على الأقل",
  passwordNumber: "يجب أن تحتوي كلمة المرور على رقم واحد على الأقل",
  passwordsDoNotMatch: "كلمتا المرور غير متطابقتين",
  currentPasswordRequired: "كلمة المرور الحالية مطلوبة",
  currentPasswordIncorrect: "كلمة المرور الحالية غير صحيحة",

  // Phone
  phoneRequired: "رقم الهاتف مطلوب",
  phoneInvalid: "يرجى إدخال رقم هاتف صالح",

  // Names
  firstNameRequired: "الاسم الأول مطلوب",
  lastNameRequired: "الاسم الأخير مطلوب",

  // Other
  bioTooLong: "لا يمكن أن تتجاوز النبذة {{max}} حرف",
  websiteInvalid: "يرجى إدخال رابط موقع صالح",
  termsRequired: "يجب أن توافق على الشروط والأحكام",

  // Network errors
  networkError: "خطأ في الاتصال بالشبكة",
  serverError: "خطأ في الخادم، يرجى المحاولة مرة أخرى",
  tooManyAttempts: "عدد كبير من المحاولات الفاشلة. يرجى المحاولة لاحقاً",
};
