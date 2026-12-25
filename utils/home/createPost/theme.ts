// utils/createPost/theme.ts
export const getContrastColor = (
  backgroundColor: string,
  theme: any
): string => {
  const darkBackgrounds = [
    theme.colors.brand.primary,
    theme.colors.brand.secondary,
    theme.colors.brand.accent,
    theme.colors.background.primary,
  ];
  return darkBackgrounds.includes(backgroundColor)
    ? theme.colors.text.inverse
    : theme.colors.text.primary;
};
