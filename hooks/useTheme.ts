// useTheme.ts - ENHANCED VERSION
import { useSelector } from "react-redux";
import { RootState } from "../store";
import { darkTheme, lightTheme, Theme } from "../theme";

export const useTheme = (): Theme => {
  const { isDark } = useSelector((state: RootState) => state.theme);
  return isDark ? darkTheme : lightTheme;
};

export const useIsDark = (): boolean => {
  return useSelector((state: RootState) => state.theme.isDark);
};

// New hook to check if theme is initialized
export const useIsThemeInitialized = (): boolean => {
  return useSelector((state: RootState) => state.theme.isInitialized);
};

// Enhanced hook that provides all theme-related state
export const useThemeState = () => {
  const themeState = useSelector((state: RootState) => state.theme);
  const theme = themeState.isDark ? darkTheme : lightTheme;

  return {
    ...themeState,
    theme,
  };
};
