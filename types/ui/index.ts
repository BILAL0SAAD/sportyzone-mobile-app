// types/ui/index.ts - UI COMPONENT TYPES
export interface BaseComponentProps {
  testID?: string;
  accessibilityLabel?: string;
  style?: any;
}

export interface ThemeColors {
  brand: {
    primary: string;
    secondary: string;
    accent: string;
    primaryLight: string;
    primaryDark: string;
  };
  status: {
    success: string;
    error: string;
    warning: string;
    info: string;
  };
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
    inverse: string;
    disabled: string;
    placeholder: string;
  };
  background: {
    primary: string;
    secondary: string;
    tertiary: string;
    card: string;
    disabled: string;
  };
  border: {
    primary: string;
    secondary: string;
  };
  interactive: {
    buttonBg: string;
  };
}

export interface Theme {
  colors: ThemeColors;
  spacing: Record<string, number>;
  typography: {
    fontSizes: Record<string, number>;
    fontWeights: Record<string, string>;
    lineHeights: Record<string, number>;
  };
  borderRadius: Record<string, number>;
  isDark: boolean;
}

// Filter and Form UI types
export interface FilterOption {
  id: string;
  label: string;
  icon?: string;
  count?: number;
  color?: string;
}

export interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "password" | "select" | "textarea";
  required?: boolean;
  placeholder?: string;
  options?: FilterOption[];
}
