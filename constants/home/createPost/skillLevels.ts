// constants/home/createPost/skillLevels.ts
import { SkillLevelConfig } from "../../../components/home/CreatePost/types";
export const getSkillLevelsConfig = (t: any): SkillLevelConfig[] => [
  {
    id: "beginner",
    label: t("home.skillLevels.beginner.label"),
    description: t("home.skillLevels.beginner.description"),
    icon: "leaf",
  },
  {
    id: "intermediate",
    label: t("home.skillLevels.intermediate.label"),
    description: t("home.skillLevels.intermediate.description"),
    icon: "trophy",
  },
  {
    id: "advanced",
    label: t("home.skillLevels.advanced.label"),
    description: t("home.skillLevels.advanced.description"),
    icon: "flame",
  },
  {
    id: "any",
    label: t("home.skillLevels.any.label"),
    description: t("home.skillLevels.any.description"),
    icon: "people",
  },
];
