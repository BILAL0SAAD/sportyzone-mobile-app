// locales/en/validation.ts
// ============================================================================
export const validation = {
  // General
  required: "This field is required",
  invalid: "Invalid format",
  tooShort: "Too short",
  tooLong: "Too long",

  // Email
  emailRequired: "Email address is required",
  emailInvalid: "Please enter a valid email address",
  emailTaken: "This email is already registered",
  //username
  usernameRequired: "Username is required",
  usernameMinLength: "Username must be at least {{min}} characters",
  usernameMaxLength: "Username must be no more than {{max}} characters",
  usernameInvalid:
    "Username can only contain letters, numbers, and underscores",
  usernameTaken: "This username is already taken",
  // Password
  passwordRequired: "Password is required",
  passwordMinLength: "Password must be at least {{min}} characters",
  passwordMaxLength: "Password cannot exceed {{max}} characters",
  passwordUppercase: "Password must contain at least one uppercase letter",
  passwordLowercase: "Password must contain at least one lowercase letter",
  passwordNumber: "Password must contain at least one number",
  passwordsDoNotMatch: "Passwords do not match",
  currentPasswordRequired: "Current password is required",
  currentPasswordIncorrect: "Current password is incorrect",

  // Phone
  phoneRequired: "Phone number is required",
  phoneInvalid: "Please enter a valid phone number",

  // Names
  firstNameRequired: "First name is required",
  lastNameRequired: "Last name is required",

  // Other
  bioTooLong: "Bio cannot exceed {{max}} characters",
  websiteInvalid: "Please enter a valid website URL",
  termsRequired: "You must agree to the terms and conditions",

  // Network errors
  networkError: "Network connection error",
  serverError: "Server error, please try again",
  tooManyAttempts: "Too many failed attempts. Please try again later",
};
