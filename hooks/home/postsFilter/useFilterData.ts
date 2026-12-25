// hooks/home/postsFilter/useFilterData.ts
import { useTranslation } from "react-i18next";
import {
  getFilterItems,
  getLocationItems,
  getSportItems,
} from "../../../constants/home/postsFilter/index";
import { useTheme } from "../../../hooks/useTheme";

export const useFilterData = () => {
  const { t } = useTranslation();
  const theme = useTheme();

  const filters = getFilterItems(t);
  const sports = getSportItems(t, theme);
  const locations = getLocationItems(t);

  const getActiveLocationLabel = (activeLocation: string) => {
    const location = locations.find((l) => l.id === activeLocation);
    return location?.label || t("home.filters.location");
  };

  return {
    filters,
    sports,
    locations,
    getActiveLocationLabel,
  };
};
