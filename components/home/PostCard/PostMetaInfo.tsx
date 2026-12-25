// components/home/PostCard/PostMetaInfo.tsx - Professional RTL-AWARE with Icon Options
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { usePostConfig } from "../../../hooks/home/postCard";
import { useTheme } from "../../../hooks/useTheme";
import { PostMetaInfoProps } from "./types";

export const PostMetaInfo = React.memo<PostMetaInfoProps>(
  ({ sport, level, sportIcon, levelIcon, levelColor }) => {
    const theme = useTheme();
    const { isRTL } = useLanguage();
    const { getSportLabel } = usePostConfig();

    const containsArabic = (text: string) => {
      return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(
        text
      );
    };

    const sportLabel = getSportLabel(sport);
    const sportIsArabic = containsArabic(sportLabel);
    const levelIsArabic = containsArabic(level);

    // Icon options for different styles
    const getIconStyle = (
      iconName: string,
      color: string,
      size: number = 16
    ) => {
      return <Ionicons name={iconName as any} size={size} color={color} />;
    };

    // Different icon options you can use:
    // SPORT ICONS:
    // "football" - Football/Soccer
    // "basketball" - Basketball
    // "tennis-ball" - Tennis
    // "american-football" - American Football
    // "golf" - Golf
    // "baseball" - Baseball
    // "bicycle" - Cycling
    // "fitness" - General Fitness
    // "barbell" - Weightlifting
    // "walk" - Walking/Running
    // "swimmer" - Swimming
    // "snow" - Winter Sports

    // LEVEL ICONS:
    // "star" - Star rating
    // "trophy" - Achievement
    // "medal" - Award
    // "ribbon" - Recognition
    // "flame" - Intensity
    // "flash" - Energy
    // "trending-up" - Progress
    // "cellular" - Signal bars
    // "speedometer" - Speed/Level
    // "diamond" - Premium
    // "shield" - Protection/Skill

    return (
      <View
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
          justifyContent: "flex-start",
          marginTop: theme.spacing.md,
          marginBottom: theme.spacing.sm,
          paddingHorizontal: theme.spacing.sm,
          gap: theme.spacing.md,
        }}
      >
        {/* Sport Info - Option 1: Simple Icon */}
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            backgroundColor: theme.colors.background.secondary,
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.sm,
            borderRadius: theme.borderRadius.lg,
            borderWidth: 1,
            borderColor: theme.colors.border.secondary,
            shadowColor: theme.colors.text.primary,
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 2,
            elevation: 1,
          }}
        >
          {/* Option 1: Simple icon */}
          <View
            style={{
              width: 20,
              height: 20,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {getIconStyle(sportIcon, theme.colors.brand.primary)}
          </View>

          {/* Option 2: Icon with background circle */}
          {/* <View
            style={{
              width: 24,
              height: 24,
              borderRadius: 12,
              backgroundColor: theme.colors.brand.primary,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {getIconStyle(sportIcon, "white", 14)}
          </View> */}

          {/* Option 3: Icon with colored background */}
          {/* <View
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              backgroundColor: `${theme.colors.brand.primary}15`,
              alignItems: "center",
              justifyContent: "center",
              borderWidth: 1,
              borderColor: `${theme.colors.brand.primary}30`,
            }}
          >
            {getIconStyle(sportIcon, theme.colors.brand.primary, 16)}
          </View> */}

          <Text
            style={{
              fontSize: theme.typography.fontSizes.sm,
              fontWeight: theme.typography.fontWeights.medium,
              color: theme.colors.text.primary,
              marginLeft: isRTL ? 0 : theme.spacing.sm,
              marginRight: isRTL ? theme.spacing.sm : 0,
              textAlign: sportIsArabic ? "right" : "left",
              letterSpacing: sportIsArabic ? 0 : 0.2,
            }}
          >
            {sportLabel}
          </Text>
        </View>

        {/* Separator - Multiple Options */}
        {/* Option 1: Simple dot */}
        <View
          style={{
            width: 4,
            height: 4,
            borderRadius: 2,
            backgroundColor: theme.colors.text.tertiary,
          }}
        />

        {/* Option 2: Vertical line */}
        {/* <View
          style={{
            width: 1,
            height: 16,
            backgroundColor: theme.colors.border.secondary,
          }}
        /> */}

        {/* Option 3: Diamond */}
        {/* <View
          style={{
            width: 6,
            height: 6,
            borderRadius: 1,
            backgroundColor: theme.colors.text.tertiary,
            transform: [{ rotate: '45deg' }],
          }}
        /> */}

        {/* Level Info - Different Icon Options */}
        <View
          style={{
            flexDirection: isRTL ? "row-reverse" : "row",
            alignItems: "center",
            backgroundColor: theme.colors.background.secondary,
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.sm,
            borderRadius: theme.borderRadius.lg,
            borderWidth: 1,
            borderColor: theme.colors.border.secondary,
            shadowColor: theme.colors.text.primary,
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 2,
            elevation: 1,
          }}
        >
          {/* Option 1: Colored dot */}
          <View
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: levelColor,
            }}
          />

          {/* Option 2: Level icon */}
          {/* <View
            style={{
              width: 16,
              height: 16,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {getIconStyle(levelIcon, levelColor, 14)}
          </View> */}

          {/* Option 3: Star rating style */}
          {/* <View
            style={{
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            {getIconStyle("star", levelColor, 12)}
          </View> */}

          {/* Option 4: Badge style */}
          {/* <View
            style={{
              width: 20,
              height: 20,
              borderRadius: 10,
              backgroundColor: `${levelColor}20`,
              alignItems: "center",
              justifyContent: "center",
              borderWidth: 1,
              borderColor: `${levelColor}40`,
            }}
          >
            {getIconStyle(levelIcon, levelColor, 12)}
          </View> */}

          <Text
            style={{
              fontSize: theme.typography.fontSizes.sm,
              fontWeight: theme.typography.fontWeights.medium,
              color: theme.colors.text.secondary,
              marginLeft: isRTL ? 0 : theme.spacing.sm,
              marginRight: isRTL ? theme.spacing.sm : 0,
              textAlign: levelIsArabic ? "right" : "left",
              letterSpacing: levelIsArabic ? 0 : 0.2,
            }}
          >
            {level}
          </Text>
        </View>
      </View>
    );
  }
);

PostMetaInfo.displayName = "PostMetaInfo";
