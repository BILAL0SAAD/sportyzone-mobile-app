// components/home/PostCard/PostTypeBadge.tsx - SUPER MINIMAL ICON ONLY
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { View } from "react-native";
import { useTextDirection } from "../../../hooks/home/postCard";
import { useTheme } from "../../../hooks/useTheme";

interface PostTypesBadgeProps {
  type: string;
  label: string;
  shortLabel: string;
  color: string;
  icon: string;
}

export const PostTypeBadge = React.memo<PostTypesBadgeProps>(
  ({ type, label, shortLabel, color, icon }) => {
    const theme = useTheme();
    const { isRTL } = useTextDirection();

    return (
      <View
        style={{
          alignItems: isRTL ? "flex-start" : "flex-end",
          marginBottom: theme.spacing.md,
        }}
      >
        <View
          style={{
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: color,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name={icon as any} size={18} color="white" />
        </View>
      </View>
    );
  }
);

PostTypeBadge.displayName = "PostTypeBadge";
