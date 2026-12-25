// hooks/carousel/useCarouselAnimations.ts
import { Ad } from "@/components/home/AdsCarousel/types";
import { useEffect, useRef } from "react";
import { Animated } from "react-native";

export const useCarouselAnimations = (ads: Ad[], activeIndex: number) => {
  const animatedValues = useRef(new Map<string, Animated.Value>()).current;
  const dotAnimations = useRef(new Map<number, Animated.Value>()).current;

  // Initialize animated values for ads
  useEffect(() => {
    ads.forEach((ad, index) => {
      if (!animatedValues.has(ad.id)) {
        animatedValues.set(ad.id, new Animated.Value(index === 0 ? 1 : 0.8));
      }
    });

    // Animate first ad to ensure it starts at full size
    const firstAdValue = animatedValues.get(ads[0]?.id);
    if (firstAdValue) {
      Animated.spring(firstAdValue, {
        toValue: 1,
        useNativeDriver: true,
        tension: 80,
        friction: 10,
      }).start();
    }
  }, [ads, animatedValues]);

  // Initialize and animate dot animations
  useEffect(() => {
    ads.forEach((_, index) => {
      if (!dotAnimations.has(index)) {
        dotAnimations.set(index, new Animated.Value(index === 0 ? 1.2 : 1));
      }
      const dotAnim = dotAnimations.get(index);
      if (dotAnim) {
        Animated.spring(dotAnim, {
          toValue: index === activeIndex ? 1.2 : 1,
          useNativeDriver: true,
          tension: 60,
          friction: 8,
        }).start();
      }
    });
  }, [activeIndex, ads, dotAnimations]);

  // Update animations when activeIndex changes
  useEffect(() => {
    ads.forEach((ad, index) => {
      const animatedValue = animatedValues.get(ad.id);
      if (animatedValue) {
        Animated.spring(animatedValue, {
          toValue: index === activeIndex ? 1 : 0.8,
          useNativeDriver: true,
          tension: 80,
          friction: 10,
        }).start();
      }
    });
  }, [activeIndex, ads, animatedValues]);

  return {
    animatedValues,
    dotAnimations,
  };
};
