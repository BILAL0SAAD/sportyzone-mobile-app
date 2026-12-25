// supabase/storageService.ts - IMPROVED ERROR HANDLING
import { decode } from "base64-arraybuffer";
import * as FileSystem from "expo-file-system";
import * as ImagePicker from "expo-image-picker";
import { supabase } from "./config";

export class SupabaseStorageService {
  private static BUCKET_NAME = "profile-photos";

  static async uploadProfilePhoto(
    uid: string,
    imageUri: string
  ): Promise<string> {
    try {
      console.log("🔥 Starting upload for UID:", uid);

      // Step 1: Always delete old files first
      try {
        console.log("🔥 Step 1: Deleting old files...");
        const { data: oldFiles } = await supabase.storage
          .from(this.BUCKET_NAME)
          .list(`${uid}/`);

        if (oldFiles && oldFiles.length > 0) {
          console.log(`🔥 Found ${oldFiles.length} old files to delete`);

          for (const file of oldFiles) {
            console.log(`🔥 Deleting: ${uid}/${file.name}`);
            await supabase.storage
              .from(this.BUCKET_NAME)
              .remove([`${uid}/${file.name}`]);
          }
          console.log("✅ Old files deleted");
        } else {
          console.log("🔥 No old files found");
        }
      } catch (deleteError) {
        console.log("⚠️ Delete error (continuing anyway):", deleteError);
      }

      // Step 2: Upload new file
      console.log("🔥 Step 2: Uploading new file...");

      const base64 = await FileSystem.readAsStringAsync(imageUri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      const arrayBuffer = decode(base64);
      const fileExt = imageUri.split(".").pop()?.toLowerCase() || "jpg";

      // Use timestamp to ensure unique filename
      const timestamp = Date.now();
      const fileName = `${uid}/avatar-${timestamp}.${fileExt}`;

      console.log("🔥 Uploading:", fileName);

      const { data, error } = await supabase.storage
        .from(this.BUCKET_NAME)
        .upload(fileName, arrayBuffer, {
          contentType: `image/${fileExt}`,
          upsert: false, // Don't upsert, create new file
        });

      if (error) {
        console.error("❌ Upload failed:", error);
        throw new Error(`Upload failed: ${error.message}`);
      }

      const { data: urlData } = supabase.storage
        .from(this.BUCKET_NAME)
        .getPublicUrl(fileName);

      console.log("✅ Upload successful:", urlData.publicUrl);

      // Step 3: Verify final state
      const { data: finalFiles } = await supabase.storage
        .from(this.BUCKET_NAME)
        .list(`${uid}/`);

      console.log(`🔥 Final file count: ${finalFiles?.length || 0}`);

      return urlData.publicUrl;
    } catch (error) {
      console.error("❌ Upload error:", error);
      throw error;
    }
  }

  static async deleteProfilePhoto(uid: string): Promise<void> {
    try {
      console.log("🗑️ Deleting all photos for UID:", uid);

      const { data: files } = await supabase.storage
        .from(this.BUCKET_NAME)
        .list(`${uid}/`);

      if (files && files.length > 0) {
        console.log(`🗑️ Found ${files.length} files to delete`);

        for (const file of files) {
          console.log(`🗑️ Deleting: ${uid}/${file.name}`);
          await supabase.storage
            .from(this.BUCKET_NAME)
            .remove([`${uid}/${file.name}`]);
        }

        console.log("✅ All photos deleted");
      } else {
        console.log("ℹ️ No photos to delete");
      }
    } catch (error) {
      console.error("❌ Delete error:", error);
      throw error;
    }
  }

  static async pickAndUploadImage(uid: string): Promise<string | null> {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      throw new Error("Permission to access photo library is required");
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
      base64: false,
    });

    if (!result.canceled && result.assets[0]) {
      return await this.uploadProfilePhoto(uid, result.assets[0].uri);
    }

    // Return null for cancellation instead of throwing error
    console.log("ℹ️ User cancelled image selection");
    return null;
  }

  static async takeCameraPhoto(uid: string): Promise<string | null> {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      throw new Error("Camera permission is required");
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      return await this.uploadProfilePhoto(uid, result.assets[0].uri);
    }

    // Return null for cancellation instead of throwing error
    console.log("ℹ️ User cancelled photo capture");
    return null;
  }

  static getOptimizedImageUrl(originalUrl: string): string {
    return originalUrl;
  }
}
