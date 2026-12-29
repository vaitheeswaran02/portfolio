import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  cssVariables: { colorSchemeSelector: "class" },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: "#D4A017", light: "#E5B633", dark: "#C48E10", contrastText: "#191919" },
        secondary: { main: "#252525" },
        background: {
          default: "#F4F3EF",
          paper: "#FFFFFF",
          card: "#FFFFFF",
          nav: "rgba(244, 243, 239, 0.86)",
          contact: "#252525",
          preview: "#252525",
        },
        text: { primary: "#181818", secondary: "#626262", body: "#414141", accent: "#815B00" },
        divider: "#DCDAD2",
      },
    },
    dark: {
      palette: {
        primary: { main: "#F0BB44", light: "#FFCE62", dark: "#DCA127", contrastText: "#191919" },
        secondary: { main: "#F7F6F2" },
        background: {
          default: "#161616",
          paper: "#1C1C1C",
          card: "#242424",
          nav: "rgba(22, 22, 22, 0.9)",
          contact: "#202020",
          preview: "#151515",
        },
        text: { primary: "#F7F6F2", secondary: "#C0BEB8", body: "#DEDDD8", accent: "#F0BD52" },
        divider: "#43413B",
      },
    },
  },

  typography: {
    fontFamily: "Inter, Arial, sans-serif",

    h1: {
      fontWeight: 800,
      letterSpacing: "-0.06em",
    },

    h2: {
      fontWeight: 800,
      letterSpacing: "-0.06em",
      
    },

    h3: {
      fontWeight: 700,
      
    },
  },

  shape: {
    borderRadius: 0,
    
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "999px",
          textTransform: "uppercase",
          fontWeight: 700,
          letterSpacing: "0.08em",
          padding: "12px 24px",
          
        },
      },
    },
  },
});

export default theme;
