// hooks/home/postCard/useTextDirection.ts
import { useLanguage } from "../../../contexts/LanguageContext";

export const useTextDirection = () => {
  const { isRTL } = useLanguage();

  const containsArabic = (text: string) => {
    return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(
      text
    );
  };

  const getTextDirection = (text: string) => {
    return containsArabic(text) ? "rtl" : "ltr";
  };

  const getTextAlign = (
    text: string,
    forceAlign?: "left" | "right" | "center"
  ) => {
    if (forceAlign) return forceAlign;
    if (containsArabic(text)) return "right";
    return isRTL ? "right" : "left";
  };

  const getFlexDirection = (reverse = false) => {
    const base = isRTL ? "row-reverse" : "row";
    if (reverse) {
      return isRTL ? "row" : "row-reverse";
    }
    return base;
  };

  const getHorizontalMargin = (position: "left" | "right", value: number) => {
    if (position === "left") {
      return { marginLeft: isRTL ? 0 : value, marginRight: isRTL ? value : 0 };
    }
    return { marginRight: isRTL ? 0 : value, marginLeft: isRTL ? value : 0 };
  };

  return {
    containsArabic,
    getTextDirection,
    getTextAlign,
    getFlexDirection,
    getHorizontalMargin,
    isRTL,
  };
};
