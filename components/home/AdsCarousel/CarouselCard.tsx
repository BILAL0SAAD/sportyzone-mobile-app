// components/AdsCarousel/CarouselCard.tsx
import React from "react";
import { Animated, Image, TouchableOpacity } from "react-native";
import { CarouselCardProps } from "./types";

export const CarouselCard = React.memo<CarouselCardProps>(
  ({ ad, animatedValue, width, spacing, onPress }) => (
    <Animated.View
      style={{
        transform: [
          { scale: animatedValue },
          {
            translateY: animatedValue.interpolate({
              inputRange: [0.8, 1],
              outputRange: [10, 0],
            }),
          },
        ],
        opacity: animatedValue.interpolate({
          inputRange: [0.8, 1],
          outputRange: [0.7, 1],
        }),
      }}
    >
      <TouchableOpacity
        onPress={() => onPress(ad)}
        activeOpacity={0.9}
        accessibilityRole="image"
        accessibilityLabel={`Ad image ${ad.id}`}
        style={{
          width,
          marginRight: spacing,
          borderRadius: 24,
          overflow: "hidden",
        }}
      >
        <Image
          source={{ uri: ad.image }}
          style={{
            width: "100%",
            height: 192, // h-48 equivalent
          }}
          resizeMode="cover"
        />
      </TouchableOpacity>
    </Animated.View>
  )
);

CarouselCard.displayName = "CarouselCard";
