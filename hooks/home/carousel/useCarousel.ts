// hooks/carousel/useCarousel.ts
import { useCallback, useEffect, useRef, useState } from "react";
import { Dimensions, ScrollView } from "react-native";

const { width: WINDOW_WIDTH } = Dimensions.get("window");

interface UseCarouselParams {
  itemCount: number;
  autoScrollInterval: number;
  cardWidthRatio: number;
}

export const useCarousel = ({
  itemCount,
  autoScrollInterval = 4000,
  cardWidthRatio = 0.85,
}: UseCarouselParams) => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const autoScrollTimer = useRef<number | null>(null);

  const CARD_WIDTH = WINDOW_WIDTH * cardWidthRatio;
  const CARD_SPACING = 20;

  const startAutoScroll = useCallback(() => {
    if (autoScrollTimer.current) {
      clearInterval(autoScrollTimer.current);
    }

    autoScrollTimer.current = setInterval(() => {
      setActiveIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % itemCount;
        scrollViewRef.current?.scrollTo({
          x: nextIndex * (CARD_WIDTH + CARD_SPACING),
          animated: true,
        });
        return nextIndex;
      });
    }, autoScrollInterval);
  }, [itemCount, autoScrollInterval, CARD_WIDTH]);

  const stopAutoScroll = useCallback(() => {
    if (autoScrollTimer.current) {
      clearInterval(autoScrollTimer.current);
      autoScrollTimer.current = null;
    }
  }, []);

  const handleScroll = useCallback(
    (event: any) => {
      const scrollPosition = event.nativeEvent.contentOffset.x;
      const currentIndex = Math.round(
        scrollPosition / (CARD_WIDTH + CARD_SPACING)
      );

      if (
        currentIndex !== activeIndex &&
        currentIndex >= 0 &&
        currentIndex < itemCount
      ) {
        setActiveIndex(currentIndex);
      }
    },
    [activeIndex, itemCount, CARD_WIDTH]
  );

  const handleDotPress = useCallback(
    (index: number) => {
      setActiveIndex(index);
      scrollViewRef.current?.scrollTo({
        x: index * (CARD_WIDTH + CARD_SPACING),
        animated: true,
      });
      startAutoScroll();
    },
    [startAutoScroll, CARD_WIDTH]
  );

  const handleScrollBeginDrag = useCallback(() => {
    stopAutoScroll();
  }, [stopAutoScroll]);

  const handleScrollEndDrag = useCallback(() => {
    setTimeout(() => {
      startAutoScroll();
    }, 1000);
  }, [startAutoScroll]);

  useEffect(() => {
    startAutoScroll();
    return stopAutoScroll;
  }, [startAutoScroll, stopAutoScroll]);

  return {
    scrollViewRef,
    activeIndex,
    CARD_WIDTH,
    CARD_SPACING,
    WINDOW_WIDTH,
    handleScroll,
    handleDotPress,
    handleScrollBeginDrag,
    handleScrollEndDrag,
  };
};
