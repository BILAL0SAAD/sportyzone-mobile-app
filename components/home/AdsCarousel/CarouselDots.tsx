// components/AdsCarousel/CarouselDots.tsx
import React from "react";
import { Animated, TouchableOpacity, View } from "react-native";
import { CarouselDotsProps } from "./types";

export const CarouselDots = React.memo<CarouselDotsProps>(
  ({ count, activeIndex, dotAnimations, onDotPress }) => (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 16,
      }}
    >
      {Array.from({ length: count }).map((_, index) => {
        const dotAnim = dotAnimations.get(index);
        return (
          <Animated.View
            key={index}
            style={{
              width: activeIndex === index ? 24 : 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: activeIndex === index ? "#05a759" : "#CBD5E1",
              marginHorizontal: 4,
              transform: [
                {
                  scale: dotAnim
                    ? dotAnim.interpolate({
                        inputRange: [1, 1.2],
                        outputRange: [1, 1.2],
                      })
                    : 1,
                },
              ],
              opacity: dotAnim
                ? dotAnim.interpolate({
                    inputRange: [1, 1.2],
                    outputRange: [0.5, 1],
                  })
                : 0.5,
            }}
          >
            <TouchableOpacity
              onPress={() => onDotPress(index)}
              accessibilityRole="button"
              accessibilityLabel={`Go to ad ${index + 1}`}
              style={{ width: "100%", height: "100%" }}
            />
          </Animated.View>
        );
      })}
    </View>
  )
);

CarouselDots.displayName = "CarouselDots";
