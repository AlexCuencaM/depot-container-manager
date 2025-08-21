import { createTheme } from "@mui/material/styles";
const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
export const ThemeDynamicPalette = createTheme({
    palette: {
      mode: prefersDarkMode ? "dark" : "light",
    },
  });
  