// components/CreatePost/CreatePost.tsx - RTL-AWARE VERSION
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  SafeAreaView,
  TouchableOpacity,
  View,
} from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import {
  useCreatePostForm,
  useCreatePostSubmit,
} from "../../../hooks/home/createPost/index";
import { useTheme } from "../../../hooks/useTheme";
import { BookingSelectionStep } from "./BookingSelectionStep";
import { CreatePostTrigger } from "./CreatePostTrigger";
import { GameDetailsStep } from "./GameDetailsStep";
import { PostTypeSelection } from "./PostTypeSelection";
import { CreatePostProps } from "./types";

const CreatePost: React.FC<CreatePostProps> = ({ onPostCreated }) => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const theme = useTheme();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [step, setStep] = useState(1);

  const {
    formData,
    setPostType,
    setSelectedSport,
    setContent,
    setSelectedBooking,
    setPlayersNeeded,
    setSkillLevel,
    resetForm,
  } = useCreatePostForm();

  const { submitPost, isLoading } = useCreatePostSubmit();

  const handleSubmit = async () => {
    const success = await submitPost(formData, () => {
      setIsModalVisible(false);
      setStep(1);
      resetForm();
      onPostCreated?.();
    });
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setStep(1);
    resetForm();
  };

  return (
    <>
      <CreatePostTrigger onPress={() => setIsModalVisible(true)} />

      <Modal
        visible={isModalVisible}
        animationType="slide"
        presentationStyle="fullScreen"
        onRequestClose={handleCloseModal}
      >
        <SafeAreaView
          style={{ flex: 1, backgroundColor: theme.colors.background.card }}
        >
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={{ flex: 1 }}
          >
            {/* Header with close button and step indicator */}
            <View
              style={{
                flexDirection: isRTL ? "row-reverse" : "row", // RTL support
                alignItems: "center",
                justifyContent: "space-between",
                paddingHorizontal: theme.spacing.lg,
                paddingVertical: theme.spacing.md,
                borderBottomWidth: 1,
                borderBottomColor: theme.colors.border.secondary,
              }}
            >
              <TouchableOpacity
                onPress={handleCloseModal}
                style={{
                  width: 44,
                  height: 44,
                  backgroundColor: theme.colors.background.tertiary,
                  borderRadius: theme.borderRadius.lg,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Ionicons
                  name="close"
                  size={24}
                  color={theme.colors.text.secondary}
                />
              </TouchableOpacity>

              <View
                style={{
                  flexDirection: isRTL ? "row-reverse" : "row", // RTL support
                  gap: theme.spacing.sm,
                }}
              >
                {[1, 2, 3].map((stepNum) => (
                  <View
                    key={stepNum}
                    style={{
                      width: 32,
                      height: 8,
                      borderRadius: theme.borderRadius.sm,
                      backgroundColor:
                        step >= stepNum
                          ? theme.colors.brand.primary
                          : theme.colors.border.secondary,
                    }}
                  />
                ))}
              </View>

              <View style={{ width: 44 }} />
            </View>

            {/* Steps */}
            {step === 1 && (
              <PostTypeSelection
                postType={formData.postType}
                selectedSport={formData.selectedSport}
                onPostTypeChange={setPostType}
                onSportChange={setSelectedSport}
                onNext={() => setStep(2)}
              />
            )}

            {step === 2 && (
              <GameDetailsStep
                postType={formData.postType}
                selectedSport={formData.selectedSport}
                content={formData.content}
                playersNeeded={formData.playersNeeded}
                skillLevel={formData.skillLevel}
                onContentChange={setContent}
                onPlayersNeededChange={setPlayersNeeded}
                onSkillLevelChange={setSkillLevel}
                onBack={() => setStep(1)}
                onNext={() => setStep(3)}
              />
            )}

            {step === 3 && (
              <BookingSelectionStep
                selectedSport={formData.selectedSport}
                selectedBooking={formData.selectedBooking}
                onBookingChange={setSelectedBooking}
                onBack={() => setStep(2)}
                onSubmit={handleSubmit}
                isLoading={isLoading}
                canSubmit={
                  !!formData.content.trim() && !!formData.selectedBooking
                }
              />
            )}
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
    </>
  );
};

export default CreatePost;
