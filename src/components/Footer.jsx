import { Box, Button, Typography } from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";

function Footer() {
  
  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        padding: "28px 4%",
        background: "#1A1A1A",
        color: "#AAAAAA",

        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",

        fontSize: "11px",

        "@media (max-width: 600px)": {
          flexDirection: "column",
          gap: 2,
          textAlign: "center",
        },
        
      }}
    >
      
      <Typography
        sx={{
          color: "#D4A017",
          fontWeight: 800,
          fontSize: "18px",
        }}
      >
        Vaithesh
      </Typography>

      <Typography fontSize="11px">
        © 2026 Vaitheeswaran. All rights reserved.
      </Typography>

      <Button
        type="button"
        onClick={() => window.scrollTo({ top: 0 })}
        variant="contained"
        disableElevation
        endIcon={<ArrowUpwardIcon />}
        sx={{
          minHeight: 44,
          px: 2.5,
          borderRadius: "7px",
          backgroundColor: "#D4A017",
          color: "#1A1A1A",
          fontSize: "13px",
          fontWeight: 700,
          textTransform: "none",
          "&:hover": { backgroundColor: "#E5B633" },
          "&:focus-visible": { outline: "2px solid white", outlineOffset: 3 },
        }}
      >
        Back to Top
      </Button>
    </Box>
  );
}

export default Footer;
