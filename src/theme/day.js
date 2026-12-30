import { createTheme } from "@mui/material/styles";
const dayTheme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "#eaf1f8",
      paper: "#ffffff",
    },
    primary: {
      main: "#1e88e5",
      light: "#64b5f6",
      dark: "#1565c0",
    },
    secondary: {
      main: "#f59e0b",
      dark: "#d97706",
    },
    success: {
      main: "#558b2f",
      light: "#aed581",
    },
    text: {
      primary: "#0f172a",
      secondary: "#475569",
    },
    divider: "rgba(15, 23, 42, 0.08)",
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    h1: { fontWeight: 700, letterSpacing: "-0.04em" },
    h2: { fontWeight: 700, letterSpacing: "-0.02em" },
    h6: { fontWeight: 600, fontSize: "0.95rem" },
    body2: { color: "#475569" },
  },
  shape: {
    borderRadius: 24,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#eaf1f8",
          backgroundImage:
            "radial-gradient(circle at 12% 0%, #f8fbff 0%, #eaf1f8 52%, #dfe9f4 100%)",
          minHeight: "100vh",
          color: "#0f172a",
          WebkitFontSmoothing: "antialiased",
          transition: "background-color 0.45s ease, color 0.3s ease",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          backgroundImage: "none",
          border: "1px solid rgba(15, 23, 42, 0.08)",
          borderRadius: 24,
          boxShadow: "0 8px 24px rgba(15, 23, 42, 0.06)",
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
export default dayTheme;
