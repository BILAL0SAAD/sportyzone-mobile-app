// components/home/PostCard/PostContent.tsx - RTL-AWARE
import React from "react";
import { ScrollView, Text, View } from "react-native";
import { useLanguage } from "../../../contexts/LanguageContext";
import { useTheme } from "../../../hooks/useTheme";

interface PostContentProps {
  content: string;
  tags?: string[];
}

export const PostContent: React.FC<PostContentProps> = ({ content, tags }) => {
  const theme = useTheme();
  const { isRTL } = useLanguage();

  const containsArabic = (text: string) => {
    return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(
      text
    );
  };

  const getTextDirection = (text: string) => {
    return containsArabic(text) ? "rtl" : "ltr";
  };

  const getTextAlign = (text: string) => {
    return containsArabic(text) ? "right" : "left";
  };

  const contentIsArabic = containsArabic(content);
  const tagsContainArabic = tags ? containsArabic(tags.join(" ")) : false;

  return (
    <View
      style={{
        paddingVertical: theme.spacing.md,
      }}
    >
      {/* Content Text */}
      <View
        style={{
          paddingHorizontal: theme.spacing.lg,
          marginBottom: tags && tags.length > 0 ? theme.spacing.lg : 0,
        }}
      >
        <Text
          style={{
            fontSize: theme.typography.fontSizes.base,
            lineHeight: theme.typography.fontSizes.base * 1.65,
            color: theme.colors.text.primary,
            textAlign: getTextAlign(content),
            fontWeight: theme.typography.fontWeights.medium,
            letterSpacing: 0.3,
          }}
        >
          {content}
        </Text>
      </View>

      {/* Tags Section */}
      {tags && tags.length > 0 && (
        <View
          style={{
            paddingHorizontal: theme.spacing.lg,
            marginBottom: theme.spacing.sm,
          }}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              flexDirection: isRTL ? "row" : "row",
              gap: theme.spacing.md,
              paddingVertical: 4,
              paddingHorizontal: 2,
            }}
          >
            {tags.map((tag, index) => (
              <View
                key={index}
                style={{
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  borderRadius: theme.borderRadius.full,
                  backgroundColor: `${theme.colors.brand.primary}12`,
                  borderWidth: 1.5,
                  borderColor: `${theme.colors.brand.primary}25`,
                  shadowColor: theme.colors.brand.primary,
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.15,
                  shadowRadius: 4,
                  elevation: 3,
                }}
              >
                <Text
                  style={{
                    fontSize: theme.typography.fontSizes.sm,
                    color: theme.colors.brand.primary,
                    fontWeight: theme.typography.fontWeights.bold,
                    textAlign: getTextAlign(tag),
                    letterSpacing: 0.4,
                  }}
                >
                  #{tag}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
};
