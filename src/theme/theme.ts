import { createTheme, type ThemeOptions } from "@mui/material/styles";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";

const fontFamily = "'Plus Jakarta Sans', system-ui, sans-serif";

export const designTokens = {
  maxWidth: 1120,
  sidePadding: 22,
  sectionPadding: 78,
  breakpoint: 860,
  bodyFontSize: 16,
  bodyLineHeight: 1.65,
};

export const darkPalette = {
  bg: "#0b0d14",
  bg2: "#121520",
  card: "#161a27",
  ink: "#f1f3f8",
  muted: "#a4abbe",
  line: "#262b3d",
  a: "#7a66ff", // coral
  b: "#4aa8f0", // blue
  c: "#3ccf91", // ok
  gradient: "linear-gradient(90deg,#7a5cff,#3fb2f2)",
  glow: 0.35,
};

export const lightPalette = {
  bg: "#ffffff",
  bg2: "#f3f4fa",
  card: "#ffffff",
  ink: "#12141d",
  muted: "#4e5568",
  line: "#dde0ec",
  a: "#5b45e6", // coral
  b: "#1f7ac4", // blue
  c: "#178a5c", // ok
  gradient: "linear-gradient(90deg,#5b3df0,#1f8fd0)",
  glow: 0.14,
};

const buildTheme = (mode: "dark" | "light"): ThemeOptions => {
  const p = mode === "dark" ? darkPalette : lightPalette;
  return {
    palette: {
      mode,
      primary: {
        main: p.a,
        // @ts-ignore - custom property
        gradient: p.gradient,
      },
      secondary: {
        main: p.b,
      },
      success: {
        main: p.c,
      },
      background: {
        default: p.bg,
        paper: p.card,
      },
      text: {
        primary: p.ink,
        secondary: p.muted,
      },
      divider: p.line,
      // @ts-ignore - custom property
      glow: p.glow,
    },
    shape: {
      borderRadius: 22,
    },
    typography: {
      fontFamily,
      fontSize: designTokens.bodyFontSize,
      body1: {
        fontSize: designTokens.bodyFontSize,
        lineHeight: designTokens.bodyLineHeight,
        color: p.ink,
      },
      body2: {
        fontSize: 17,
        lineHeight: 1.65,
        color: p.muted,
      },
      h1: {
        fontSize: "clamp(36px,5.2vw,62px)",
        fontWeight: 800,
        lineHeight: 1.04,
        letterSpacing: "-.03em",
        color: p.ink,
      },
      h2: {
        fontSize: "clamp(28px,3.4vw,40px)",
        fontWeight: 800,
        lineHeight: 1.08,
        letterSpacing: "-.025em",
        color: p.ink,
      },
      h3: {
        fontSize: 19,
        fontWeight: 700,
        lineHeight: 1.25,
        letterSpacing: "-.015em",
        color: p.ink,
      },
      h4: {
        fontSize: 19,
        fontWeight: 700,
        lineHeight: 1.25,
        color: p.ink,
      },
      button: {
        fontSize: 15,
        fontWeight: 600,
        textTransform: "none",
      },
      overline: {
        fontSize: 14,
        fontWeight: 700,
        color: p.b,
        textTransform: "none",
        letterSpacing: 0,
        lineHeight: 1,
      },
    },
    breakpoints: {
      values: {
        xs: 0,
        sm: 480,
        md: designTokens.breakpoint,
        lg: 1100,
        xl: 1440,
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            scrollBehavior: "smooth",
          },
          body: {
            backgroundColor: p.bg,
            color: p.ink,
            fontFamily,
            fontSize: designTokens.bodyFontSize,
            lineHeight: designTokens.bodyLineHeight,
            WebkitFontSmoothing: "antialiased",
            MozOsxFontSmoothing: "grayscale",
          },
          "a, a:visited": {
            color: p.a,
            textDecoration: "none",
          },
          "a:hover": {
            textDecoration: "underline",
          },
          "*:focus-visible": {
            outline: `3px solid ${p.b}`,
            outlineOffset: 2,
          },
          "::-webkit-scrollbar": {
            width: 10,
            height: 10,
          },
          "::-webkit-scrollbar-track": {
            background: p.bg2,
          },
          "::-webkit-scrollbar-thumb": {
            background: p.line,
            borderRadius: 5,
          },
          "::-webkit-scrollbar-thumb:hover": {
            background: p.muted,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            padding: "0 26px",
            minHeight: 52,
            fontWeight: 700,
            fontSize: 16,
            textTransform: "none",
            gap: 10,
          },
        },
        variants: [
          {
            props: { variant: "contained", color: "primary" },
            style: {
              background: p.gradient,
              color: "#fff",
              boxShadow: `0 10px 30px -10px ${mode === "dark" ? "#6a5cff" : "#5b3df0"}`,
              border: "none",
              "&:hover": {
                filter: "brightness(1.08)",
                background: p.gradient,
              },
              "& .MuiTypography-root, &": {
                color: mode === 'dark' ? "#fff !important" : "#0b0d14 !important",
              },
            },
          },
          {
            props: { variant: "outlined", color: "secondary" },
            style: {
              borderColor: p.line,
              color: p.ink,
              backgroundColor: `color-mix(in srgb, ${p.card} 60%, transparent)`,
              "&:hover": {
                borderColor: p.b,
                backgroundColor: `color-mix(in srgb, ${p.card} 80%, transparent)`,
              },
            },
          },
        ],
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 12,
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: "outlined",
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
    },
  };
};

export const darkTheme = createTheme(buildTheme("dark"));
export const lightTheme = createTheme(buildTheme("light"));

export const tokens = {
  design: designTokens,
  dark: darkPalette,
  light: lightPalette,
};
