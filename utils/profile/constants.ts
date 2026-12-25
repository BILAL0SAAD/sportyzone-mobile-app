// utils/profile/validation.ts
import { PasswordChangeData, ProfileUpdateData } from "../../types/profile";

// utils/profile/imageUtils.ts
import * as FileSystem from "expo-file-system";
import { manipulateAsync, SaveFormat } from "expo-image-manipulator";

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

export class ImageUtils {
  static readonly MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2MB
  static readonly MAX_DIMENSION = 1024;
  static readonly COMPRESSION_QUALITY = 0.8;

  // Compress and resize image
  static async processImage(imageUri: string): Promise<string> {
    try {
      // Get image info
      const imageInfo = await FileSystem.getInfoAsync(imageUri);

      if (!imageInfo.exists) {
        throw new Error("Image file does not exist");
      }

      // Check file size
      const fileSizeInMB = (imageInfo.size || 0) / (1024 * 1024);
      console.log(`Original image size: ${fileSizeInMB.toFixed(2)}MB`);

      // Process image if it's too large
      if ((imageInfo.size || 0) > this.MAX_IMAGE_SIZE) {
        const processedImage = await manipulateAsync(
          imageUri,
          [
            {
              resize: {
                width: this.MAX_DIMENSION,
                height: this.MAX_DIMENSION,
              },
            },
          ],
          {
            compress: this.COMPRESSION_QUALITY,
            format: SaveFormat.JPEG,
          }
        );

        console.log("Image compressed and resized");
        return processedImage.uri;
      }

      return imageUri;
    } catch (error) {
      console.error("Error processing image:", error);
      throw new Error("Failed to process image");
    }
  }

  // Validate image format
  static isValidImageFormat(uri: string): boolean {
    const validFormats = [".jpg", ".jpeg", ".png", ".webp"];
    const lowerUri = uri.toLowerCase();
    return validFormats.some((format) => lowerUri.includes(format));
  }

  // Get image dimensions
  static async getImageDimensions(
    uri: string
  ): Promise<{ width: number; height: number }> {
    try {
      const result = await manipulateAsync(uri, [], {
        format: SaveFormat.JPEG,
      });
      return { width: result.width, height: result.height };
    } catch (error) {
      console.error("Error getting image dimensions:", error);
      throw new Error("Failed to get image dimensions");
    }
  }

  // Create thumbnail
  static async createThumbnail(
    imageUri: string,
    size: number = 200
  ): Promise<string> {
    try {
      const thumbnail = await manipulateAsync(
        imageUri,
        [
          {
            resize: {
              width: size,
              height: size,
            },
          },
        ],
        {
          compress: 0.7,
          format: SaveFormat.JPEG,
        }
      );

      return thumbnail.uri;
    } catch (error) {
      console.error("Error creating thumbnail:", error);
      throw new Error("Failed to create thumbnail");
    }
  }

  // Convert image to base64
  static async imageToBase64(imageUri: string): Promise<string> {
    try {
      const base64 = await FileSystem.readAsStringAsync(imageUri, {
        encoding: FileSystem.EncodingType.Base64,
      });
      return base64;
    } catch (error) {
      console.error("Error converting image to base64:", error);
      throw new Error("Failed to convert image to base64");
    }
  }

  // Get file extension from URI
  static getFileExtension(uri: string): string {
    const extension = uri.split(".").pop()?.toLowerCase();
    return extension || "jpg";
  }

  // Generate unique filename
  static generateFileName(userId: string, extension?: string): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2);
    const ext = extension || "jpg";
    return `${userId}_${timestamp}_${random}.${ext}`;
  }

  // Validate image size
  static async validateImageSize(uri: string): Promise<boolean> {
    try {
      const info = await FileSystem.getInfoAsync(uri);
      return (info.size || 0) <= this.MAX_IMAGE_SIZE;
    } catch (error) {
      console.error("Error validating image size:", error);
      return false;
    }
  }
}

// utils/profile/constants.ts
export const PROFILE_CONSTANTS = {
  // Form limits
  MAX_BIO_LENGTH: 500,
  MAX_NAME_LENGTH: 50,
  MAX_LOCATION_LENGTH: 100,
  MAX_WEBSITE_LENGTH: 200,

  // Image constraints
  MAX_IMAGE_SIZE_MB: 2,
  MAX_IMAGE_DIMENSION: 1024,
  SUPPORTED_IMAGE_FORMATS: [".jpg", ".jpeg", ".png", ".webp"],

  // Password requirements
  MIN_PASSWORD_LENGTH: 6,
  MAX_PASSWORD_LENGTH: 128,

  // Phone number
  MIN_PHONE_LENGTH: 10,
  MAX_PHONE_LENGTH: 15,

  // Date constraints
  MIN_AGE_YEARS: 13,
  MAX_AGE_YEARS: 120,
} as const;

// Export validation messages
export const VALIDATION_MESSAGES = {
  REQUIRED: "This field is required",
  INVALID_EMAIL: "Please enter a valid email address",
  INVALID_PHONE: "Please enter a valid phone number",
  INVALID_URL: "Please enter a valid URL",
  TEXT_TOO_LONG: (max: number) => `Must be less than ${max} characters`,
  PASSWORD_TOO_SHORT: (min: number) =>
    `Password must be at least ${min} characters`,
  PASSWORDS_DONT_MATCH: "Passwords do not match",
  PASSWORD_SAME_AS_CURRENT:
    "New password must be different from current password",
  INVALID_DATE: "Please enter a valid date",
  IMAGE_TOO_LARGE: (maxMB: number) => `Image must be less than ${maxMB}MB`,
  UNSUPPORTED_FORMAT: "Unsupported image format",
} as const;
