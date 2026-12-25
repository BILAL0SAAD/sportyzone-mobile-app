// utils/profile/imageUtils.ts
import * as FileSystem from "expo-file-system";
import { manipulateAsync, SaveFormat } from "expo-image-manipulator";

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
