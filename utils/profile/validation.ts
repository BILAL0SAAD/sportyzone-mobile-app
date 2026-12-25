// utils/profile/validation.ts
import { PasswordChangeData, ProfileUpdateData } from "../../types/profile";

export class ProfileValidation {
  // Email validation
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Phone validation
  static isValidPhone(phone: string): boolean {
    // Remove all non-digit characters
    const digitsOnly = phone.replace(/\D/g, "");

    // Check if it's a valid international format or local format
    const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone) && digitsOnly.length >= 10;
  }

  // URL validation
  static isValidURL(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  // Password strength validation
  static validatePasswordStrength(password: string): {
    isValid: boolean;
    strength: number;
    errors: string[];
  } {
    const errors: string[] = [];
    let strength = 0;

    if (password.length < 6) {
      errors.push("Password must be at least 6 characters");
    } else {
      strength++;
    }

    if (password.length >= 8) strength++;

    if (/[A-Z]/.test(password)) {
      strength++;
    } else {
      errors.push("Password must contain at least one uppercase letter");
    }

    if (/[a-z]/.test(password)) {
      strength++;
    } else {
      errors.push("Password must contain at least one lowercase letter");
    }

    if (/[0-9]/.test(password)) {
      strength++;
    } else {
      errors.push("Password must contain at least one number");
    }

    if (/[^A-Za-z0-9]/.test(password)) {
      strength++;
    }

    return {
      isValid: errors.length === 0 && strength >= 4,
      strength,
      errors,
    };
  }

  // Profile data validation
  static validateProfileData(data: ProfileUpdateData): {
    isValid: boolean;
    errors: Record<string, string>;
  } {
    const errors: Record<string, string> = {};

    // First name validation
    if (data.firstName !== undefined) {
      if (!data.firstName.trim()) {
        errors.firstName = "First name is required";
      } else if (data.firstName.length > 50) {
        errors.firstName = "First name must be less than 50 characters";
      }
    }

    // Last name validation
    if (data.lastName !== undefined) {
      if (!data.lastName.trim()) {
        errors.lastName = "Last name is required";
      } else if (data.lastName.length > 50) {
        errors.lastName = "Last name must be less than 50 characters";
      }
    }

    // Display name validation
    if (data.displayName !== undefined && data.displayName.length > 100) {
      errors.displayName = "Display name must be less than 100 characters";
    }

    // Phone validation
    if (data.phoneNumber && !this.isValidPhone(data.phoneNumber)) {
      errors.phoneNumber = "Please enter a valid phone number";
    }

    // Bio validation
    if (data.bio && data.bio.length > 500) {
      errors.bio = "Bio must be less than 500 characters";
    }

    // Website validation
    if (data.website && !this.isValidURL(data.website)) {
      errors.website = "Please enter a valid website URL";
    }

    // Location validation
    if (data.location && data.location.length > 100) {
      errors.location = "Location must be less than 100 characters";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }

  // Password change validation
  static validatePasswordChange(data: PasswordChangeData): {
    isValid: boolean;
    errors: Record<string, string>;
  } {
    const errors: Record<string, string> = {};

    if (!data.currentPassword) {
      errors.currentPassword = "Current password is required";
    }

    if (!data.newPassword) {
      errors.newPassword = "New password is required";
    } else {
      const passwordValidation = this.validatePasswordStrength(
        data.newPassword
      );
      if (!passwordValidation.isValid) {
        errors.newPassword = passwordValidation.errors[0];
      }
    }

    if (!data.confirmPassword) {
      errors.confirmPassword = "Please confirm your new password";
    } else if (data.newPassword !== data.confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }

    if (data.currentPassword === data.newPassword && data.currentPassword) {
      errors.newPassword =
        "New password must be different from current password";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }

  // Date validation (for date of birth)
  static isValidDate(dateString: string): boolean {
    const date = new Date(dateString);
    const now = new Date();

    // Check if date is valid
    if (isNaN(date.getTime())) {
      return false;
    }

    // Check if date is not in the future
    if (date > now) {
      return false;
    }

    // Check if person is not older than 120 years
    const maxAge = new Date();
    maxAge.setFullYear(maxAge.getFullYear() - 120);
    if (date < maxAge) {
      return false;
    }

    return true;
  }

  // Sanitize input text
  static sanitizeText(text: string): string {
    return text
      .trim()
      .replace(/\s+/g, " ") // Replace multiple spaces with single space
      .replace(/[<>]/g, ""); // Remove potential HTML characters
  }
}
