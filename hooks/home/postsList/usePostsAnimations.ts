// hooks/home/postsList/usePostsAnimations.ts
import { useEffect, useRef } from "react";
import { Animated } from "react-native";
import { Post } from "../../../components/home/PostsList/types";

export const usePostsAnimations = (posts: Post[]) => {
  const animatedValues = useRef(new Map<number, Animated.Value>()).current;

  useEffect(() => {
    if (posts.length === 0) return;

    posts.forEach((_, index) => {
      if (!animatedValues.has(index)) {
        animatedValues.set(index, new Animated.Value(0));
      }
    });

    const animations = posts.map((_, index) =>
      Animated.timing(animatedValues.get(index) || new Animated.Value(0), {
        toValue: 1,
        duration: 500,
        delay: index * 100,
        useNativeDriver: true,
      })
    );

    Animated.stagger(100, animations).start();
  }, [posts, animatedValues]);

  const getAnimatedValue = (index: number): Animated.Value => {
    return animatedValues.get(index) || new Animated.Value(1);
  };

  return { getAnimatedValue };
};
