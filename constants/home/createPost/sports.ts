// constants/home/createPost/sports.ts
import { SportConfig } from "../../../components/home/CreatePost/types";

export const getSportsConfig = (t: any, theme: any): SportConfig[] => [
  {
    id: "football",
    label: t("home.sports.football"),
    icon: "football",
    color: theme.colors.brand.primary,
  },
  {
    id: "basketball",
    label: t("home.sports.basketball"),
    icon: "basketball",
    color: theme.colors.brand.accent,
  },
  {
    id: "volleyball",
    label: t("home.sports.volleyball"),
    icon: "baseball",
    color: theme.colors.status.error,
  },
  {
    id: "tennis",
    label: t("home.sports.tennis"),
    icon: "tennisball",
    color: theme.colors.brand.secondary,
  },
  {
    id: "cricket",
    label: t("home.sports.cricket"),
    icon: "golf",
    color: theme.colors.status.info,
  },
];
