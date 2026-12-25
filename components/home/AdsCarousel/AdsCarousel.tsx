// components/AdsCarousel/AdsCarousel.tsx
import React from "react";
import { ScrollView, View } from "react-native";
import {
  useCarousel,
  useCarouselAnimations,
} from "../../../hooks/home/carousel/index";
import { CarouselCard } from "./CarouselCard";
import { CarouselDots } from "./CarouselDots";
import { Ad, AdsCarouselProps } from "./types";

// Default ads data
const DEFAULT_ADS: Ad[] = [
  {
    id: "1",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop",
  },
  {
    id: "2",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop",
  },
  {
    id: "3",
    image:
      "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&h=400&fit=crop",
  },
];

const AdsCarousel: React.FC<AdsCarouselProps> = ({
  onAdPress,
  ads = DEFAULT_ADS,
  autoScrollInterval = 4000,
  cardWidthRatio = 0.85,
}) => {
  const {
    scrollViewRef,
    activeIndex,
    CARD_WIDTH,
    CARD_SPACING,
    WINDOW_WIDTH,
    handleScroll,
    handleDotPress,
    handleScrollBeginDrag,
    handleScrollEndDrag,
  } = useCarousel({
    itemCount: ads.length,
    autoScrollInterval,
    cardWidthRatio,
  });

  const { animatedValues, dotAnimations } = useCarouselAnimations(
    ads,
    activeIndex
  );

  if (!ads.length) return null;

  return (
    <View style={{ marginBottom: 8 }}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + CARD_SPACING}
        snapToAlignment="start"
        decelerationRate="fast"
        onScroll={handleScroll}
        onScrollBeginDrag={handleScrollBeginDrag}
        onScrollEndDrag={handleScrollEndDrag}
        scrollEventThrottle={16}
        contentContainerStyle={{
          paddingLeft: (WINDOW_WIDTH - CARD_WIDTH) / 2,
          paddingRight: (WINDOW_WIDTH - CARD_WIDTH) / 2,
        }}
      >
        {ads.map((ad, index) => {
          const animatedValue = animatedValues.get(ad.id);
          return animatedValue ? (
            <CarouselCard
              key={ad.id}
              ad={ad}
              animatedValue={animatedValue}
              width={CARD_WIDTH}
              spacing={CARD_SPACING}
              onPress={onAdPress}
            />
          ) : null;
        })}
      </ScrollView>

      <CarouselDots
        count={ads.length}
        activeIndex={activeIndex}
        dotAnimations={dotAnimations}
        onDotPress={handleDotPress}
      />
    </View>
  );
};

export default AdsCarousel;
