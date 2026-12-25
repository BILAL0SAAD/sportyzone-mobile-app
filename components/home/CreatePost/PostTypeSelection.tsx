// components/CreatePost/PostTypeSelection.tsx - RTL-AWARE VERSION
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import {
  getPostTypesConfig,
  getSportsConfig,
} from "../../../constants/home/createPost/index";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useTheme } from "../../../hooks/useTheme";
import { getContrastColor } from "../../../utils/home/createPost/theme";
import { PostType, Sport } from "./types";

interface PostTypeSelectionProps {
  postType: PostType;
  selectedSport: Sport;
  onPostTypeChange: (type: PostType) => void;
  onSportChange: (sport: Sport) => void;
  onNext: () => void;
}

export const PostTypeSelection = React.memo<PostTypeSelectionProps>(
  ({ postType, selectedSport, onPostTypeChange, onSportChange, onNext }) => {
    const { t } = useTranslation();
    const { isRTL } = useLanguage();
    const theme = useTheme();

    const postTypes = getPostTypesConfig(t, theme);
    const sports = getSportsConfig(t, theme);

    return (
      <View style={{ flex: 1 }}>
        <ScrollView
          style={{
            flex: 1,
            paddingHorizontal: theme.spacing.lg,
            paddingTop: theme.spacing.lg,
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
              {t("home.createPost.whatIsYourGame")}
            </Text>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.lg,
                color: theme.colors.text.secondary,
                textAlign: isRTL ? "right" : "left", // RTL support
              }}
            >
              {t("home.createPost.choosePostType")}
            </Text>
          </View>

          {/* Post Types */}
          <View style={{ marginBottom: theme.spacing["2xl"] }}>
            {postTypes.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={{
                  borderRadius: theme.borderRadius.xl,
                  overflow: "hidden",
                  marginBottom: theme.spacing.md,
                  transform:
                    postType === type.id ? [{ scale: 1.02 }] : [{ scale: 1 }],
                  shadowColor:
                    postType === type.id
                      ? type.gradient[0]
                      : theme.colors.border.primary,
                  shadowOffset: {
                    width: 0,
                    height: postType === type.id ? 8 : 4,
                  },
                  shadowOpacity: postType === type.id ? 0.3 : 0.1,
                  shadowRadius: postType === type.id ? 16 : 8,
                  elevation: postType === type.id ? 12 : 4,
                }}
                onPress={() => onPostTypeChange(type.id)}
                activeOpacity={0.9}
              >
                <View
                  style={{
                    padding: theme.spacing.lg,
                    backgroundColor:
                      postType === type.id
                        ? type.gradient[0]
                        : theme.colors.background.card,
                    borderWidth: postType === type.id ? 0 : 2,
                    borderColor: theme.colors.border.secondary,
                  }}
                >
                  <View
                    style={{
                      flexDirection: isRTL ? "row-reverse" : "row", // RTL support
                      alignItems: "center",
                    }}
                  >
                    <View
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: theme.borderRadius.md,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor:
                          postType === type.id
                            ? "rgba(255, 255, 255, 0.2)"
                            : theme.colors.background.secondary,
                      }}
                    >
                      <Ionicons
                        name={type.icon as any}
                        size={28}
                        color={
                          postType === type.id
                            ? getContrastColor(type.gradient[0], theme)
                            : type.gradient[0]
                        }
                      />
                    </View>
                    <View
                      style={{
                        marginLeft: isRTL ? 0 : theme.spacing.md, // RTL support
                        marginRight: isRTL ? theme.spacing.md : 0, // RTL support
                        flex: 1,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: theme.typography.fontSizes.xl,
                          fontWeight: theme.typography.fontWeights.bold,
                          marginBottom: theme.spacing.xs,
                          color:
                            postType === type.id
                              ? getContrastColor(type.gradient[0], theme)
                              : theme.colors.text.primary,
                          textAlign: isRTL ? "right" : "left", // RTL support
                        }}
                      >
                        {type.label}
                      </Text>
                      <Text
                        style={{
                          fontSize: theme.typography.fontSizes.base,
                          color:
                            postType === type.id
                              ? getContrastColor(type.gradient[0], theme)
                              : theme.colors.text.secondary,
                          textAlign: isRTL ? "right" : "left", // RTL support
                        }}
                      >
                        {type.description}
                      </Text>
                    </View>
                    {postType === type.id && (
                      <Ionicons
                        name="checkmark-circle"
                        size={28}
                        color={getContrastColor(type.gradient[0], theme)}
                      />
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Sports Selection */}
          <View style={{ marginBottom: theme.spacing.lg }}>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.xl,
                fontWeight: theme.typography.fontWeights.bold,
                color: theme.colors.text.primary,
                marginBottom: theme.spacing.md,
                textAlign: isRTL ? "right" : "left", // RTL support
              }}
            >
              {t("home.sports.pickYourSport")}
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ marginBottom: theme.spacing.md }}
            >
              {sports.map((sport) => (
                <TouchableOpacity
                  key={sport.id}
                  style={{
                    marginRight: isRTL ? 0 : theme.spacing.md, // RTL support
                    marginLeft: isRTL ? theme.spacing.md : 0, // RTL support
                    paddingHorizontal: theme.spacing.lg,
                    paddingVertical: theme.spacing.md,
                    borderRadius: theme.borderRadius.md,
                    alignItems: "center",
                    minWidth: 90,
                    backgroundColor:
                      selectedSport === sport.id
                        ? theme.colors.brand.primary
                        : theme.colors.background.tertiary,
                    shadowColor:
                      selectedSport === sport.id
                        ? theme.colors.border.primary
                        : "transparent",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.2,
                    shadowRadius: 8,
                    elevation: selectedSport === sport.id ? 8 : 0,
                  }}
                  onPress={() => onSportChange(sport.id)}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={sport.icon as any}
                    size={28}
                    color={
                      selectedSport === sport.id
                        ? getContrastColor(theme.colors.brand.primary, theme)
                        : sport.color
                    }
                  />
                  <Text
                    style={{
                      marginTop: theme.spacing.sm,
                      fontWeight: theme.typography.fontWeights.semibold,
                      fontSize: theme.typography.fontSizes.sm,
                      color:
                        selectedSport === sport.id
                          ? getContrastColor(theme.colors.brand.primary, theme)
                          : theme.colors.text.secondary,
                      textAlign: "center",
                    }}
                  >
                    {sport.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </ScrollView>

        {/* Continue Button */}
        <View
          style={{
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: theme.spacing.lg,
            backgroundColor: theme.colors.background.card,
            borderTopWidth: 1,
            borderColor: theme.colors.border.secondary,
          }}
        >
          <TouchableOpacity
            style={{
              backgroundColor: theme.colors.brand.primary,
              paddingVertical: 16,
              paddingHorizontal: theme.spacing.lg,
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
                fontSize: 18,
                fontWeight: theme.typography.fontWeights.bold,
                marginRight: isRTL ? 0 : theme.spacing.sm, // RTL support
                marginLeft: isRTL ? theme.spacing.sm : 0, // RTL support
              }}
            >
              {t("common.continue")}
            </Text>
            <Ionicons
              name="arrow-forward"
              size={20}
              color={getContrastColor(theme.colors.brand.primary, theme)}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  }
);

PostTypeSelection.displayName = "PostTypeSelection";
