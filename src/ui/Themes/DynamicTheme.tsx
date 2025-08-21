import { ThemeProvider } from "@emotion/react";
import { CssBaseline } from "@mui/material";
import { ThemeDynamicPalette } from "./components/ThemeDynamicPalette";
import type { DynamicThemeProps } from "../interfaces/DynamicThemeProps";
export const DynamicTheme = ({ children }: DynamicThemeProps) => {
  const palette = ThemeDynamicPalette;
  return (
    <ThemeProvider theme={palette}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};