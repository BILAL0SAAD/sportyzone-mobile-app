// components/profile/edit-profile/UploadPhoto.tsx - FIXED CANCELLATION HANDLING
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActionSheetIOS,
  ActivityIndicator,
  Alert,
  Animated,
  Image,
  Platform,
  Text,
  TouchableOpacity,
  View,
  useColorScheme,
} from "react-native";

import { SupabaseStorageService } from "@/supabase/storageService";
import { darkColors, lightColors } from "@/theme/colors";

interface UploadPhotoProps {
  currentPhotoURL?: string | null;
  uid: string;
  onPhotoUpdate: (photoURL: string | null) => void;
  size?: number;
}

export const UploadPhoto: React.FC<UploadPhotoProps> = ({
  currentPhotoURL,
  uid,
  onPhotoUpdate,
  size = 140,
}) => {
  const { t } = useTranslation();
  const colorScheme = useColorScheme();
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [pulseAnim] = useState(new Animated.Value(1));

  const isDark = colorScheme === "dark";
  const colors = isDark ? darkColors : lightColors;

  // Pulse animation for the camera button
  const startPulseAnimation = () => {
    Animated.sequence([
      Animated.timing(pulseAnim, {
        toValue: 1.1,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const pickImage = async () => {
    try {
      setIsUploading(true);
      console.log("📷 Starting image picker for UID:", uid);

      const photoURL = await SupabaseStorageService.pickAndUploadImage(uid);

      if (photoURL === null) {
        console.log("ℹ️ User cancelled image selection - this is normal");
        return; // User cancelled, no error needed
      }

      console.log("✅ Photo uploaded successfully:", photoURL);
      onPhotoUpdate(photoURL);

      Alert.alert(
        t("profile.photo.uploadSuccess", "Success"),
        t(
          "profile.photo.uploadSuccessMessage",
          "Profile photo updated successfully!"
        )
      );
    } catch (error) {
      console.error("❌ Error picking image:", error);
      Alert.alert(
        t("profile.error.photoUploadFailed", "Upload Failed"),
        error instanceof Error ? error.message : String(error)
      );
    } finally {
      setIsUploading(false);
    }
  };

  const takePhoto = async () => {
    try {
      setIsUploading(true);
      console.log("📸 Starting camera for UID:", uid);

      const photoURL = await SupabaseStorageService.takeCameraPhoto(uid);

      if (photoURL === null) {
        console.log("ℹ️ User cancelled photo capture - this is normal");
        return; // User cancelled, no error needed
      }

      console.log("✅ Photo taken successfully:", photoURL);
      onPhotoUpdate(photoURL);

      Alert.alert(
        t("profile.photo.uploadSuccess", "Success"),
        t(
          "profile.photo.uploadSuccessMessage",
          "Profile photo updated successfully!"
        )
      );
    } catch (error) {
      console.error("❌ Error taking photo:", error);
      Alert.alert(
        t("profile.error.photoUploadFailed", "Upload Failed"),
        error instanceof Error ? error.message : String(error)
      );
    } finally {
      setIsUploading(false);
    }
  };

  const removePhoto = async () => {
    Alert.alert(
      t("profile.photo.removeTitle", "Remove Photo"),
      t(
        "profile.photo.removeMessage",
        "Are you sure you want to remove your profile photo?"
      ),
      [
        { text: t("common.cancel", "Cancel"), style: "cancel" },
        {
          text: t("profile.photo.remove", "Remove"),
          style: "destructive",
          onPress: async () => {
            try {
              setIsDeleting(true);
              console.log("🗑️ Starting photo deletion for UID:", uid);

              // Delete from Supabase
              await SupabaseStorageService.deleteProfilePhoto(uid);

              console.log("✅ Photo deleted from Supabase");

              // Update local state
              onPhotoUpdate(null);

              Alert.alert(
                t("profile.photo.deleteSuccess", "Success"),
                t(
                  "profile.photo.deleteSuccessMessage",
                  "Profile photo removed successfully!"
                )
              );
            } catch (error) {
              console.error("❌ Error deleting photo:", error);
              Alert.alert(
                t("profile.error.photoDeleteFailed", "Delete Failed"),
                error instanceof Error
                  ? error.message
                  : "Failed to remove photo"
              );
            } finally {
              setIsDeleting(false);
            }
          },
        },
      ]
    );
  };

  const showImageOptions = () => {
    startPulseAnimation();

    const options = [
      t("profile.photo.camera", "Take Photo"),
      t("profile.photo.gallery", "Choose from Library"),
      ...(currentPhotoURL ? [t("profile.photo.remove", "Remove Photo")] : []),
      t("common.cancel", "Cancel"),
    ];

    const destructiveButtonIndex = currentPhotoURL ? 2 : -1;
    const cancelButtonIndex = options.length - 1;

    if (Platform.OS === "ios") {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options,
          destructiveButtonIndex,
          cancelButtonIndex,
          title: t("profile.photo.selectSource", "Update Profile Photo"),
        },
        (buttonIndex) => {
          if (buttonIndex === 0) {
            takePhoto();
          } else if (buttonIndex === 1) {
            pickImage();
          } else if (buttonIndex === destructiveButtonIndex) {
            removePhoto();
          }
          // No action needed for cancel button - user just cancelled
        }
      );
    } else {
      // Android Alert
      Alert.alert(
        t("profile.photo.selectSource", "Update Profile Photo"),
        t(
          "profile.photo.selectSourceMessage",
          "Choose how you'd like to update your profile photo"
        ),
        [
          { text: t("profile.photo.camera", "Take Photo"), onPress: takePhoto },
          {
            text: t("profile.photo.gallery", "Choose from Library"),
            onPress: pickImage,
          },
          ...(currentPhotoURL
            ? [
                {
                  text: t("profile.photo.remove", "Remove Photo"),
                  onPress: removePhoto,
                  style: "destructive" as const,
                },
              ]
            : []),
          { text: t("common.cancel", "Cancel"), style: "cancel" as const },
        ]
      );
    }
  };

  const isLoading = isUploading || isDeleting;

  return (
    <View style={{ alignItems: "center", paddingVertical: 8 }}>
      {/* Photo Container */}
      <View style={{ position: "relative", marginBottom: 24 }}>
        <TouchableOpacity
          onPress={showImageOptions}
          disabled={isLoading}
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: colors.background.tertiary,
            shadowColor: colors.text.primary,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.15,
            shadowRadius: 16,
            elevation: 8,
            overflow: "hidden",
            borderWidth: 4,
            borderColor: currentPhotoURL
              ? colors.brand.primary
              : colors.border.secondary,
          }}
          activeOpacity={0.9}
        >
          {currentPhotoURL ? (
            <Image
              source={{
                uri: SupabaseStorageService.getOptimizedImageUrl(
                  currentPhotoURL
                ),
              }}
              style={{ width: "100%", height: "100%" }}
              resizeMode="cover"
              onError={(error) => {
                console.error("❌ Image load error:", error);
              }}
            />
          ) : (
            <View
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: colors.background.secondary,
              }}
            >
              <View
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  backgroundColor: colors.brand.primaryLight,
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 8,
                }}
              >
                <Ionicons
                  name="person"
                  size={30}
                  color={colors.brand.primary}
                />
              </View>
              <Text
                style={{
                  fontSize: 12,
                  color: colors.text.secondary,
                  fontWeight: "600",
                  textAlign: "center",
                  paddingHorizontal: 16,
                }}
              >
                Add Photo
              </Text>
            </View>
          )}

          {/* Upload/Delete Overlay */}
          {isLoading && (
            <View
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(0, 0, 0, 0.7)",
              }}
            >
              <ActivityIndicator size="large" color="white" />
              <Text
                style={{
                  color: "white",
                  fontSize: 14,
                  fontWeight: "600",
                  marginTop: 8,
                }}
              >
                {isUploading ? "Uploading..." : "Removing..."}
              </Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Camera Button */}
        <Animated.View
          style={{
            position: "absolute",
            bottom: 8,
            right: 8,
            transform: [{ scale: pulseAnim }],
          }}
        >
          <TouchableOpacity
            onPress={showImageOptions}
            disabled={isLoading}
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: colors.brand.primary,
              shadowColor: colors.brand.primary,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 4,
              borderWidth: 3,
              borderColor: colors.background.primary,
            }}
            activeOpacity={0.8}
          >
            <Ionicons
              name={isLoading ? "hourglass" : "camera"}
              size={22}
              color="white"
            />
          </TouchableOpacity>
        </Animated.View>

        {/* Status Badge */}
        {currentPhotoURL && !isLoading && (
          <View
            style={{
              position: "absolute",
              top: 8,
              right: 8,
              paddingHorizontal: 8,
              paddingVertical: 4,
              backgroundColor: colors.status.success,
              borderRadius: 12,
              shadowColor: colors.status.success,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.3,
              shadowRadius: 4,
              elevation: 2,
            }}
          >
            <Text
              style={{
                fontSize: 10,
                color: "white",
                fontWeight: "700",
                letterSpacing: 0.5,
              }}
            >
              ✓
            </Text>
          </View>
        )}
      </View>

      {/* Action Buttons */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <TouchableOpacity
          onPress={showImageOptions}
          disabled={isLoading}
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderRadius: 24,
            backgroundColor: isLoading
              ? colors.background.tertiary
              : colors.brand.primary,
            shadowColor: colors.brand.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: isLoading ? 0 : 0.3,
            shadowRadius: 8,
            elevation: isLoading ? 0 : 4,
            minWidth: 140,
            justifyContent: "center",
            opacity: isLoading ? 0.6 : 1,
          }}
          activeOpacity={0.8}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color={colors.text.secondary} />
          ) : (
            <>
              <Ionicons
                name={currentPhotoURL ? "refresh" : "add"}
                size={18}
                color="white"
                style={{ marginRight: 8 }}
              />
              <Text
                style={{
                  fontWeight: "700",
                  fontSize: 15,
                  color: "white",
                  letterSpacing: 0.5,
                }}
              >
                {currentPhotoURL
                  ? t("profile.photo.change", "Change Photo")
                  : t("profile.photo.add", "Add Photo")}
              </Text>
            </>
          )}
        </TouchableOpacity>

        {currentPhotoURL && !isLoading && (
          <TouchableOpacity
            onPress={removePhoto}
            style={{
              paddingHorizontal: 16,
              paddingVertical: 12,
              borderRadius: 24,
              backgroundColor: colors.background.secondary,
              borderWidth: 2,
              borderColor: colors.status.error,
              alignItems: "center",
              justifyContent: "center",
            }}
            activeOpacity={0.8}
          >
            <Ionicons
              name="trash-outline"
              size={18}
              color={colors.status.error}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
