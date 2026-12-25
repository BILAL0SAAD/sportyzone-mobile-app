// hooks/home/postCard/usePostConfig.ts - FIXED WITH VALID IONICONS
import { useTranslation } from "react-i18next";
import { useTheme } from "../../../hooks/useTheme";

export const usePostConfig = () => {
  const { t } = useTranslation();
  const theme = useTheme();

  const getPostTypeConfig = () => ({
    player: {
      icon: "person-add-outline", // ✅ Valid Ionicon
      label: t("home.postTypes.needPlayer.label"),
      shortLabel: t("home.postTypes.needPlayer.shortLabel"), // Added short label
      color: theme.colors.brand.secondary,
    },
    team: {
      icon: "people-outline", // ✅ Valid Ionicon
      label: t("home.postTypes.teamChallenge.label"),
      shortLabel: t("home.postTypes.teamChallenge.shortLabel"), // Added short label
      color: theme.colors.status.warning,
    },
    match: {
      icon: "trophy-outline", // ✅ Valid Ionicon
      label: t("home.postTypes.openMatch.label"),
      shortLabel: t("home.postTypes.openMatch.shortLabel"), // Added short label
      color: theme.colors.status.success,
    },
  });

  const getLevelConfig = () => ({
    beginner: {
      icon: "star-outline", // ✅ Valid Ionicon
      label: t("home.skillLevels.beginner.label"),
      color: theme.colors.status.success,
    },
    intermediate: {
      icon: "star-half-outline", // ✅ Valid Ionicon
      label: t("home.skillLevels.intermediate.label"),
      color: theme.colors.brand.secondary,
    },
    advanced: {
      icon: "star", // ✅ Valid Ionicon
      label: t("home.skillLevels.advanced.label"),
      color: theme.colors.status.warning,
    },
    any: {
      icon: "infinite-outline", // ✅ Valid Ionicon
      label: t("home.skillLevels.any.label"),
      color: theme.colors.text.secondary,
    },
  });

  // ⚠️ FIXED: Updated with valid Ionicon names
  const getSportIcons = (): Record<string, string> => ({
    football: "football-outline", // ✅ Valid Ionicon
    basketball: "basketball-outline", // ✅ Valid Ionicon
    tennis: "tennisball-outline", // ✅ Valid Ionicon
    volleyball: "fitness-outline", // ✅ Valid Ionicon (volleyball doesn't exist)
    cricket: "baseball-outline", // ✅ Valid Ionicon (cricket doesn't exist, using baseball)
    badminton: "fitness-outline", // ✅ Valid Ionicon
    rugby: "american-football-outline", // ✅ Valid Ionicon
    hockey: "ice-cream-outline", // ✅ Valid Ionicon (no hockey icon, using alternative)
    swimming: "water-outline", // ✅ Valid Ionicon
    running: "walk-outline", // ✅ Valid Ionicon
    cycling: "bicycle-outline", // ✅ Valid Ionicon
    gym: "barbell-outline", // ✅ Valid Ionicon
    default: "fitness-outline", // ✅ Valid Ionicon fallback
  });

  // ✅ These are already correct
  const getWeatherIcons = (): Record<string, string> => ({
    sunny: "sunny-outline", // ✅ Valid Ionicon
    cloudy: "cloudy-outline", // ✅ Valid Ionicon
    rainy: "rainy-outline", // ✅ Valid Ionicon
    stormy: "thunderstorm-outline", // ✅ Valid Ionicon
    "partly cloudy": "partly-sunny-outline", // ✅ Valid Ionicon
    windy: "flag-outline", // ✅ Valid Ionicon
    snowy: "snow-outline", // ✅ Valid Ionicon
    foggy: "cloud-outline", // ✅ Valid Ionicon
    default: "sunny-outline", // ✅ Valid Ionicon fallback
  });

  const getSportLabel = (sport: string) => {
    const sportKey = `home.sports.${sport}` as const;
    return t(sportKey);
  };

  const getWeatherLabel = (condition: string) => {
    const weatherKey = `home.posts.weather.${condition}` as const;
    return t(weatherKey);
  };

  return {
    getPostTypeConfig,
    getLevelConfig,
    getSportIcons,
    getWeatherIcons,
    getSportLabel,
    getWeatherLabel,
  };
};

// Alternative: If you want more specific sport icons, create a mapping
export const useEnhancedPostConfig = () => {
  const { t } = useTranslation();
  const theme = useTheme();

  // Enhanced sport icons with better alternatives
  const getSportIcons = (): Record<string, string> => ({
    // Ball sports
    football: "football-outline",
    basketball: "basketball-outline",
    tennis: "tennisball-outline",
    volleyball: "ellipse-outline", // Alternative for volleyball

    // Racket sports
    badminton: "medal-outline", // Alternative
    squash: "fitness-outline",

    // Team sports
    cricket: "trophy-outline", // Alternative for cricket
    rugby: "american-football-outline",
    hockey: "medal-outline", // Alternative

    // Individual sports
    swimming: "water-outline",
    running: "walk-outline",
    cycling: "bicycle-outline",
    gym: "barbell-outline",
    fitness: "fitness-outline",

    // Combat sports
    boxing: "fitness-outline",
    martial_arts: "medal-outline",

    // Default fallback
    default: "fitness-outline",
  });

  return {
    getPostTypeConfig: () => ({
      player: {
        icon: "person-add-outline",
        label: t("home.postTypes.needPlayer.label"),
        color: theme.colors.brand.secondary,
      },
      team: {
        icon: "people-outline",
        label: t("home.postTypes.teamChallenge.label"),
        color: theme.colors.status.warning,
      },
      match: {
        icon: "trophy-outline",
        label: t("home.postTypes.openMatch.label"),
        color: theme.colors.status.success,
      },
    }),
    getLevelConfig: () => ({
      beginner: {
        icon: "star-outline",
        label: t("home.skillLevels.beginner.label"),
        color: theme.colors.status.success,
      },
      intermediate: {
        icon: "star-half-outline",
        label: t("home.skillLevels.intermediate.label"),
        color: theme.colors.brand.secondary,
      },
      advanced: {
        icon: "star",
        label: t("home.skillLevels.advanced.label"),
        color: theme.colors.status.warning,
      },
      any: {
        icon: "infinite-outline",
        label: t("home.skillLevels.any.label"),
        color: theme.colors.text.secondary,
      },
    }),
    getSportIcons,
    getWeatherIcons: () => ({
      sunny: "sunny-outline",
      cloudy: "cloudy-outline",
      rainy: "rainy-outline",
      stormy: "thunderstorm-outline",
      "partly cloudy": "partly-sunny-outline",
      default: "sunny-outline",
    }),
    getSportLabel: (sport: string) => t(`home.sports.${sport}`),
    getWeatherLabel: (condition: string) =>
      t(`home.posts.weather.${condition}`),
  };
};
