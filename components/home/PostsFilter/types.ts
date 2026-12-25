// components/home/PostsFilter/types.ts
export interface PostsFilterProps {
  activeFilter: string;
  activeSport: string;
  activeLocation: string;
  onFilterChange: (filter: string) => void;
  onSportChange: (sport: string) => void;
  onLocationChange: (location: string) => void;
}

export interface FilterItem {
  id: string;
  label: string;
  icon: string;
  count?: number;
  color?: string;
}

export interface LocationItem {
  id: string;
  label: string;
  distance: string | null;
}

export interface FilterChipProps {
  item: FilterItem;
  isActive: boolean;
  onPress: () => void;
  showCount?: boolean;
}

export interface LocationSelectorProps {
  activeLocation: string;
  onLocationChange: (location: string) => void;
}

export interface LocationModalProps {
  visible: boolean;
  activeLocation: string;
  onLocationChange: (location: string) => void;
  onClose: () => void;
}

export interface ActiveFiltersIndicatorProps {
  activeFilter: string;
  activeSport: string;
  activeLocation: string;
  onClearFilters: () => void;
}
