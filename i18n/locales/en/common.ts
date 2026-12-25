// locales/en/common.ts - FIXED WITH ALL MISSING KEYS
// ============================================================================
export const common = {
  // Direct access keys (for backward compatibility)
  continue: "Continue",
  back: "Back",
  next: "Next",
  cancel: "Cancel",
  ok: "OK",
  viewAll: "View All", // Added missing key
  manage: "Manage", // Added missing key
  today: "Today", // Added missing key
  tomorrow: "Tomorrow", // Added missing key
  loading: "Loading...", // ✅ Add this missing key
  error: "Error", // ✅ Add this missing key
  success: "Success", // ✅ Add this missing key

  // Basic actions
  actions: {
    cancel: "Cancel",
    ok: "OK",
    continue: "Continue",
    back: "Back",
    next: "Next",
    save: "Save",
    delete: "Delete",
    edit: "Edit",
    share: "Share",
    close: "Close",
    search: "Search",
    filter: "Filter",
    select: "Select",
    confirm: "Confirm",
    retry: "Retry",
    submit: "Submit",
    reset: "Reset",
    clear: "Clear",
    apply: "Apply",
    dismiss: "Dismiss",
    proceed: "Proceed",
    update: "Update",
    remove: "Remove",
    add: "Add",
    done: "Done",
    skip: "Skip",
    viewAll: "View All",
    manage: "Manage",
  },

  // States
  states: {
    loading: "Loading...",
    error: "Error",
    success: "Success",
    warning: "Warning",
    info: "Info",
    yes: "Yes",
    no: "No",
    all: "All",
    none: "None",
    active: "Active",
    inactive: "Inactive",
    enabled: "Enabled",
    disabled: "Disabled",
  },

  // Priority levels
  priority: {
    low: "Low",
    medium: "Medium",
    high: "High",
    urgent: "Urgent",
  },

  // Time-related
  time: {
    now: "Now",
    today: "Today",
    tomorrow: "Tomorrow",
    yesterday: "Yesterday",
    thisWeek: "This Week",
    nextWeek: "Next Week",
    thisMonth: "This Month",
    nextMonth: "Next Month",
  },

  // Language
  language: {
    english: "English (EN)",
    arabic: "Arabic (AR)",
    switchTo: "Switch to {{language}}",
    currentLanguage: "Current Language",
    selectLanguage: "Select Language",
    languageChanged: "Language changed successfully",
    languageChangeError: "Failed to change language",
  },

  // Language Toggle (specific keys that components are looking for)
  languageToggle: {
    english: "English",
    arabic: "العربية",
    selectLanguage: "Select Language",
  },
};
