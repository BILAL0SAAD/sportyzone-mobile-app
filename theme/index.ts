import { ColorScheme, darkColors, lightColors } from "./colors";
import { borderRadius, spacing } from "./spacing";
import { typography } from "./typography";

export interface Theme {
  icons: any;
  borderWidth: any;
  colors: ColorScheme;
  typography: typeof typography;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  isDark: boolean;
}

export const lightTheme: Theme = {
  colors: lightColors,
  typography,
  spacing,
  borderRadius,
  isDark: false,
  icons: undefined,
  borderWidth: undefined,
};

export const darkTheme: Theme = {
  colors: darkColors,
  typography,
  spacing,
  borderRadius,
  isDark: true,
  icons: undefined,
  borderWidth: undefined,
};

export * from "./colors";
export * from "./spacing";
export * from "./typography";
