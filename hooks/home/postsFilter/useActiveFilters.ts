// hooks/home/postsFilter/useActiveFilters.ts
import { useMemo } from "react";
import { useFilterData } from "./useFilterData";

export const useActiveFilters = (
  activeFilter: string,
  activeSport: string,
  activeLocation: string
) => {
  const { filters, sports, locations } = useFilterData();

  const hasActiveFilters = useMemo(() => {
    return (
      activeFilter !== "all" ||
      activeSport !== "all" ||
      activeLocation !== "all"
    );
  }, [activeFilter, activeSport, activeLocation]);

  const activeFiltersText = useMemo(() => {
    return [
      activeFilter !== "all" &&
        filters.find((f) => f.id === activeFilter)?.label,
      activeSport !== "all" && sports.find((s) => s.id === activeSport)?.label,
      activeLocation !== "all" &&
        locations.find((l) => l.id === activeLocation)?.label,
    ]
      .filter(Boolean)
      .join(" • ");
  }, [activeFilter, activeSport, activeLocation, filters, sports, locations]);

  return {
    hasActiveFilters,
    activeFiltersText,
  };
};
