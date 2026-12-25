// constants/createPost/postTypes.ts
import { PostTypeConfig } from "../../../components/home/CreatePost/types";

export const getPostTypesConfig = (t: any, theme: any): PostTypeConfig[] => [
  {
    id: "need_player",
    label: t("home.postTypes.needPlayer.label"),
    description: t("home.postTypes.needPlayer.description"),
    icon: "person-add",
    gradient: [theme.colors.brand.primary, theme.colors.brand.primaryDark],
  },
  {
    id: "team_vs_team",
    label: t("home.postTypes.teamChallenge.label"),
    description: t("home.postTypes.teamChallenge.description"),
    icon: "people",
    gradient: [theme.colors.brand.secondary, theme.colors.brand.secondary],
  },
  {
    id: "open_match",
    label: t("home.postTypes.openMatch.label"),
    description: t("home.postTypes.openMatch.description"),
    icon: "trophy",
    gradient: [theme.colors.brand.accent, theme.colors.brand.accent],
  },
];
