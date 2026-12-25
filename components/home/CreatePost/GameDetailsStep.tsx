// components/CreatePost/GameDetailsStep.tsx - RTL-AWARE VERSION
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  getSkillLevelsConfig,
  getSportsConfig,
} from "../../../constants/home/createPost/index";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useTheme } from "../../../hooks/useTheme";
import { getContrastColor } from "../../../utils/home/createPost/theme";
import { PostType, SkillLevel, Sport } from "./types";

interface GameDetailsStepProps {
  postType: PostType;
  selectedSport: Sport;
  content: string;
  playersNeeded: string;
  skillLevel: SkillLevel;
  onContentChange: (content: string) => void;
  onPlayersNeededChange: (players: string) => void;
  onSkillLevelChange: (level: SkillLevel) => void;
  onBack: () => void;
  onNext: () => void;
}

export const GameDetailsStep = React.memo<GameDetailsStepProps>(
  ({
    postType,
    selectedSport,
    content,
    playersNeeded,
    skillLevel,
    onContentChange,
    onPlayersNeededChange,
    onSkillLevelChange,
    onBack,
    onNext,
  }) => {
    const { t } = useTranslation();
    const { isRTL } = useLanguage();
    const theme = useTheme();

    const sports = getSportsConfig(t, theme);
    const skillLevels = getSkillLevelsConfig(t);

    const getPlayerText = (num: string) => {
      return num === "1"
        ? t("home.createPost.player")
        : t("home.createPost.players");
    };

    return (
      <View style={{ flex: 1 }}>
        <ScrollView
          style={{
            flex: 1,
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: theme.spacing.lg,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={{ marginBottom: theme.spacing["2xl"] }}>
            <Text
              style={{
                fontSize: theme.typography.fontSizes["3xl"],
                fontWeight: theme.typography.fontWeights.black,
                color: theme.colors.text.primary,
                marginBottom: theme.spacing.md,
                textAlign: isRTL ? "right" : "left", // RTL support
              }}
            >
              {t("home.createPost.gameDetails")}
            </Text>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.lg,
                color: theme.colors.text.secondary,
                textAlign: isRTL ? "right" : "left", // RTL support
              }}
            >
              {t("home.createPost.tellUsMore", {
                sport:
                  sports
                    .find((s) => s.id === selectedSport)
                    ?.label?.toLowerCase() || selectedSport,
              })}
            </Text>
          </View>

          {/* Content Input */}
          <View style={{ marginBottom: theme.spacing["2xl"] }}>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.xl,
                fontWeight: theme.typography.fontWeights.bold,
                color: theme.colors.text.primary,
                marginBottom: theme.spacing.md,
                textAlign: isRTL ? "right" : "left", // RTL support
              }}
            >
              {t("home.createPost.describeGame")}
            </Text>
            <View
              style={{
                backgroundColor: theme.colors.background.secondary,
                borderRadius: theme.borderRadius.md,
                borderWidth: 2,
                borderColor: theme.colors.border.secondary,
                padding: theme.spacing.md,
              }}
            >
              <TextInput
                style={{
                  fontSize: theme.typography.fontSizes.base,
                  color: theme.colors.text.primary,
                  minHeight: 120,
                  textAlignVertical: "top",
                  textAlign: isRTL ? "right" : "left", // RTL support
                }}
                placeholder={t("home.createPost.gamePlaceholder")}
                placeholderTextColor={theme.colors.text.placeholder}
                multiline
                value={content}
                onChangeText={onContentChange}
                maxLength={500}
              />
              <View
                style={{
                  flexDirection: isRTL ? "row" : "row",
                  justifyContent: "space-between",
                  alignItems: "flex-start", // Changed from "center" to "flex-start"
                  marginTop: theme.spacing.md,
                  paddingTop: theme.spacing.md,
                  borderTopWidth: 1,
                  borderTopColor: theme.colors.border.secondary,
                  flexWrap: "wrap", // Add this to allow wrapping
                }}
              >
                <Text
                  style={{
                    fontSize: theme.typography.fontSizes.sm,
                    color: theme.colors.text.secondary,
                    fontWeight: theme.typography.fontWeights.medium,
                    textAlign: isRTL ? "right" : "left",
                    flex: 1, // Add this to allow text to take available space
                    marginRight: isRTL ? 40 : theme.spacing.sm, // Add some spacing
                    marginLeft: isRTL ? theme.spacing.sm : 0,
                  }}
                >
                  {content.length < 20
                    ? t("home.createPost.addMoreDetails")
                    : t("home.createPost.lookingGood")}
                </Text>
                <Text
                  style={{
                    fontSize: theme.typography.fontSizes.sm,
                    fontWeight: theme.typography.fontWeights.bold,
                    color:
                      content.length > 400
                        ? theme.colors.status.error
                        : content.length > 300
                        ? theme.colors.status.warning
                        : theme.colors.text.secondary,
                    minWidth: 60, // Add this to ensure minimum width for counter
                  }}
                >
                  {content.length}/500
                </Text>
              </View>
            </View>
          </View>

          {/* Players Needed (only for need_player type) */}
          {postType === "need_player" && (
            <View style={{ marginBottom: theme.spacing["2xl"] }}>
              <Text
                style={{
                  fontSize: theme.typography.fontSizes.xl,
                  fontWeight: theme.typography.fontWeights.bold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.md,
                  textAlign: isRTL ? "right" : "left", // RTL support
                }}
              >
                {t("home.createPost.howManyPlayers")}
              </Text>
              <View
                style={{
                  flexDirection: isRTL ? "row-reverse" : "row", // RTL support
                  flexWrap: "wrap",
                }}
              >
                {["1", "2", "3", "4", "5+"].map((num) => (
                  <TouchableOpacity
                    key={num}
                    style={{
                      marginRight: isRTL ? 0 : theme.spacing.md, // RTL support
                      marginLeft: isRTL ? theme.spacing.md : 0, // RTL support
                      marginBottom: theme.spacing.md,
                      paddingHorizontal: theme.spacing.lg,
                      paddingVertical: theme.spacing.md,
                      borderRadius: theme.borderRadius.md,
                      minWidth: 80,
                      alignItems: "center",
                      backgroundColor:
                        playersNeeded === num
                          ? theme.colors.brand.primary
                          : theme.colors.background.secondary,
                      shadowColor:
                        playersNeeded === num
                          ? theme.colors.border.primary
                          : "transparent",
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.1,
                      shadowRadius: 4,
                      elevation: playersNeeded === num ? 4 : 0,
                    }}
                    onPress={() => onPlayersNeededChange(num)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={{
                        fontWeight: theme.typography.fontWeights.bold,
                        fontSize: theme.typography.fontSizes.lg,
                        color:
                          playersNeeded === num
                            ? getContrastColor(
                                theme.colors.brand.primary,
                                theme
                              )
                            : theme.colors.text.secondary,
                      }}
                    >
                      {num}
                    </Text>
                    <Text
                      style={{
                        fontSize: theme.typography.fontSizes.sm,
                        marginTop: theme.spacing.sm,
                        color:
                          playersNeeded === num
                            ? getContrastColor(
                                theme.colors.brand.primary,
                                theme
                              )
                            : theme.colors.text.secondary,
                        textAlign: "center",
                      }}
                    >
                      {getPlayerText(num)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Skill Level */}
          <View style={{ marginBottom: theme.spacing["2xl"] }}>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.xl,
                fontWeight: theme.typography.fontWeights.bold,
                color: theme.colors.text.primary,
                marginBottom: theme.spacing.md,
                textAlign: isRTL ? "right" : "left", // RTL support
              }}
            >
              {t("home.createPost.skillLevel")}
            </Text>
            <View>
              {skillLevels.map((level) => (
                <TouchableOpacity
                  key={level.id}
                  style={{
                    padding: theme.spacing.md,
                    borderRadius: theme.borderRadius.md,
                    borderWidth: 2,
                    borderColor:
                      skillLevel === level.id
                        ? theme.colors.brand.primary
                        : theme.colors.border.secondary,
                    backgroundColor: theme.colors.background.card,
                    marginBottom: theme.spacing.md,
                    shadowColor:
                      skillLevel === level.id
                        ? theme.colors.border.primary
                        : "transparent",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: skillLevel === level.id ? 2 : 0,
                  }}
                  onPress={() => onSkillLevelChange(level.id as SkillLevel)}
                  activeOpacity={0.8}
                >
                  <View
                    style={{
                      flexDirection: isRTL ? "row-reverse" : "row", // RTL support
                      alignItems: "center",
                    }}
                  >
                    <View
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: theme.borderRadius.lg,
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: isRTL ? 0 : theme.spacing.md, // RTL support
                        marginLeft: isRTL ? theme.spacing.md : 0, // RTL support
                        backgroundColor:
                          skillLevel === level.id
                            ? theme.colors.brand.primary
                            : theme.colors.background.tertiary,
                      }}
                    >
                      <Ionicons
                        name={level.icon as any}
                        size={20}
                        color={
                          skillLevel === level.id
                            ? getContrastColor(
                                theme.colors.brand.primary,
                                theme
                              )
                            : theme.colors.text.secondary
                        }
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text
                        style={{
                          fontWeight: theme.typography.fontWeights.bold,
                          fontSize: theme.typography.fontSizes.lg,
                          color:
                            skillLevel === level.id
                              ? theme.colors.text.primary
                              : theme.colors.text.secondary,
                          textAlign: isRTL ? "right" : "left", // RTL support
                        }}
                      >
                        {level.label}
                      </Text>
                      <Text
                        style={{
                          color: theme.colors.text.secondary,
                          textAlign: isRTL ? "right" : "left", // RTL support
                        }}
                      >
                        {level.description}
                      </Text>
                    </View>
                    {skillLevel === level.id && (
                      <Ionicons
                        name="checkmark-circle"
                        size={24}
                        color={theme.colors.brand.primary}
                      />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

        {/* Navigation Buttons */}
        <View
          style={{
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: theme.spacing.lg,
            backgroundColor: theme.colors.background.card,
            borderTopWidth: 1,
            borderColor: theme.colors.border.secondary,
          }}
        >
          <View
            style={{
              flexDirection: isRTL ? "row-reverse" : "row", // RTL support
              gap: theme.spacing.md,
            }}
          >
            <TouchableOpacity
              style={{
                flex: 1,
                paddingVertical: 16,
                paddingHorizontal: theme.spacing.lg,
                backgroundColor: theme.colors.background.tertiary,
                borderRadius: theme.borderRadius.md,
                alignItems: "center",
              }}
              onPress={onBack}
              activeOpacity={0.8}
            >
              <Text
                style={{
                  fontWeight: theme.typography.fontWeights.bold,
                  color: theme.colors.text.secondary,
                  fontSize: 18,
                }}
              >
                {t("common.back")}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flex: 1,
                paddingVertical: 16,
                paddingHorizontal: theme.spacing.lg,
                backgroundColor: theme.colors.brand.primary,
                borderRadius: theme.borderRadius.md,
                flexDirection: isRTL ? "row-reverse" : "row", // RTL support
                alignItems: "center",
                justifyContent: "center",
                shadowColor: theme.colors.border.primary,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 8,
              }}
              onPress={onNext}
              activeOpacity={0.9}
            >
              <Text
                style={{
                  color: getContrastColor(theme.colors.brand.primary, theme),
                  fontWeight: theme.typography.fontWeights.bold,
                  fontSize: 18,
                  marginRight: isRTL ? 0 : theme.spacing.sm, // RTL support
                  marginLeft: isRTL ? theme.spacing.sm : 0, // RTL support
                }}
              >
                {t("common.next")}
              </Text>
              <Ionicons
                name="arrow-forward"
                size={20}
                color={getContrastColor(theme.colors.brand.primary, theme)}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }
);

GameDetailsStep.displayName = "GameDetailsStep";
