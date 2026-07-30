"use client";
import { createTheme, ThemeProvider } from "@mui/material";
import { useModeContext } from "./cotext/mode_context";
import { ReactNode } from "react";
import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface TypeBackground {
    blurBg: string;
  }
}

export default function ThemeMode({ children }: { children: ReactNode }) {
  const context = useModeContext();
  const { mode } = context || {};

  const theme = createTheme({
    palette: {
      mode,
      background: {
        default: mode === "dark" ? "#000000" : "#ffffff",
        paper: mode === "dark" ? "#0f132a" : "#fbf8fd",
        blurBg: mode === "dark" ? "#1e222fcf" : "rgba(255, 255, 255, 0.87)",
      },
      secondary: { main: mode === "light" ? "#000000" : "#ffffff" },
      primary: { main: mode === "dark" ? "#2578e3" : "#2b6fc8" },

      text: {
        secondary: mode === "dark" ? "#000000" : "#ffffff",
        primary: mode === "light" ? "#000000" : "#ffffff",
        disabled: "#b8b8b8",
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            color: "#ffffff",
            textTransform: "none",
          },
        },
      },
      MuiTypography: {
        styleOverrides: {
          root: {
            color: mode === "light" ? "#000000" : "#ffffff",
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            color: mode === "light" ? "#000000" : "#ffffff",
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            color: mode === "light" ? "#000000" : "#ffffff",
          },
        },
      },
    },
  });

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
