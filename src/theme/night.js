import { createTheme } from "@mui/material/styles";
const nightTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#1f252c",
      paper: "#191f26",
    },
    primary: {
      main: "#64b5f6",
      light: "#90caf9",
      dark: "#4fc3f7",
    },
    secondary: {
      main: "#ffd54f",
      dark: "#ffca28",
    },
    success: {
      main: "#aed581",
      light: "#dcedc8",
    },
    text: {
      primary: "#f1f5f9",
      secondary: "#9aa8b8",
    },
    divider: "rgba(255, 255, 255, 0.06)",
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    h1: { fontWeight: 700, letterSpacing: "-0.04em" },
    h2: { fontWeight: 700, letterSpacing: "-0.02em" },
    h6: { fontWeight: 600, fontSize: "0.95rem" },
    body2: { color: "#9aa8b8" },
  },
  shape: {
    borderRadius: 24,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#1f252c",
          backgroundImage:
            "radial-gradient(circle at 15% 0%, #26303c 0%, #1f252c 48%, #181e24 100%)",
          minHeight: "100vh",
          color: "#f1f5f9",
          WebkitFontSmoothing: "antialiased",
          transition: "background-color 0.45s ease, color 0.3s ease",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#191f26",
          backgroundImage: "none",
          border: "1px solid rgba(255, 255, 255, 0.06)",
          borderRadius: 24,
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.22)",
          transition:
            "background-color 0.4s ease, border-color 0.35s ease, box-shadow 0.35s ease",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 600,
        },
      },
    },
  },
});
export default nightTheme;
