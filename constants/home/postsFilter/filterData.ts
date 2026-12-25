// constants/postsFilter/filterData.ts
import {
  FilterItem,
  LocationItem,
} from "../../../components/home/PostsFilter/types";

export const getFilterItems = (t: any): FilterItem[] => [
  {
    id: "all",
    label: t("home.filters.postTypes.all"),
    icon: "grid-outline",
    count: 24,
  },
  {
    id: "player",
    label: t("home.filters.postTypes.players"),
    icon: "person-add-outline",
    count: 12,
  },
  {
    id: "team",
    label: t("home.filters.postTypes.teams"),
    icon: "people-outline",
    count: 8,
  },
  {
    id: "match",
    label: t("home.filters.postTypes.matches"),
    icon: "trophy-outline",
    count: 4,
  },
];

export const getSportItems = (t: any, theme: any): FilterItem[] => [
  {
    id: "all",
    label: t("home.filters.allSports"),
    icon: "fitness-outline",
    color: theme.colors.brand.secondary,
  },
  {
    id: "football",
    label: t("home.sports.football"),
    icon: "football-outline",
    color: theme.colors.brand.primary,
  },
  {
    id: "basketball",
    label: t("home.sports.basketball"),
    icon: "basketball-outline",
    color: theme.colors.brand.accent,
  },
  {
    id: "volleyball",
    label: t("home.sports.volleyball"),
    icon: "baseball-outline",
    color: theme.colors.status.error,
  },
  {
    id: "tennis",
    label: t("home.sports.tennis"),
    icon: "tennisball-outline",
    color: theme.colors.brand.secondary,
  },
];

export const getLocationItems = (t: any): LocationItem[] => [
  { id: "all", label: t("home.filters.allLocations"), distance: null },
  { id: "nearby", label: t("home.filters.nearby"), distance: "2km" },
  { id: "city", label: t("home.filters.inCity"), distance: "10km" },
  { id: "region", label: t("home.filters.inRegion"), distance: "25km" },
];
