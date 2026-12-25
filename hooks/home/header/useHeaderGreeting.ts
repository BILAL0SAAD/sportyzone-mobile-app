// hooks/home/header/useHeaderGreeting.ts
import { useTranslation } from "react-i18next";

export const useHeaderGreeting = () => {
  const { t } = useTranslation();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t("home.header.goodMorning");
    if (hour < 17) return t("home.header.goodAfternoon");
    return t("home.header.goodEvening");
  };

  const getGreetingEmoji = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "🌞";
    if (hour < 17) return "☀️";
    return "🌙";
  };

  return { getGreeting, getGreetingEmoji };
};
