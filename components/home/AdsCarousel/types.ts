import { Animated } from "react-native";

// components/AdsCarousel/types.ts
export interface Ad {
  id: string;
  image: string;
  title?: string;
  url?: string;
}

export interface AdsCarouselProps {
  onAdPress: (ad: Ad) => void;
  ads?: Ad[];
  autoScrollInterval?: number;
  cardWidthRatio?: number;
}

export interface CarouselCardProps {
  ad: Ad;
  animatedValue: Animated.Value;
  width: number;
  spacing: number;
  onPress: (ad: Ad) => void;
}

export interface CarouselDotsProps {
  count: number;
  activeIndex: number;
  dotAnimations: Map<number, Animated.Value>;
  onDotPress: (index: number) => void;
}
