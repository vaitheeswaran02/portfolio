import { useEffect, useRef } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import AccountBalanceRoundedIcon from "@mui/icons-material/AccountBalanceRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

const projects = [
  {
    id: "biker-spare-parts",
    title: "Biker Spare Parts",
    liveUrl: "https://bikespare.vercel.app/",
    image: "/assets/biker.jpg",
    aspectRatio: 2.47,
    imagePosition: "center top",
    features:
      "A motorcycle parts store with a saved shopping cart and stock limits. An admin dashboard lets staff manage products, categories and orders.",
    github: "https://github.com/vaitheeswaran02/E-commerce-",
    
  },
  {
    id: "rfid-attendance",
    title: "RFID Smart Attendance System",
    image: "/assets/project4.jpeg",
    aspectRatio: 2.47,
    imagePosition: "center",
    features:
      "RFID-based attendance tracking, automatic student identification, real-time attendance recording, serial communication, LCD display and Excel data storage.",
    github:
      "https://github.com/vaitheeswaran02/Embedded/tree/main/project",
  },
  {
    id: "car-price-prediction",
    title: "Car Price Prediction",
    image: "/assets/project3.png",
    features:
      "Car price prediction using supervised learning models, data preprocessing, feature encoding, model evaluation and an interactive Streamlit interface.",
    github:
      "https://github.com/vaitheeswaran02/MlProject.git",
    
  },
  {
    title: "Credit Card Fraud Detection",
    image: "/assets/project2.png",
    features:
      "Credit card fraud detection using machine learning models, data preprocessing, feature engineering, model evaluation and an interactive Streamlit interface.",
    github:
      "https://github.com/vaitheeswaran02/MlProject.git",
  },
  {
    id: "vip-bank",
    title: "VIP Bank",
    aspectRatio: 2.15,
    features:
      "Bank management system with user authentication, account management, transaction processing, and a web-based interface.",
    github:
      "https://github.com/vaitheeswaran02",
    
  },
];

const cardStyles = {
  display: "grid",
  gridTemplateAreas: '"title" "preview" "details"',
  gridTemplateRows: "auto auto 1fr",
  gridTemplateColumns: "minmax(0, 1fr)",
  minWidth: 0,
  scrollMarginTop: "94px",
  gap: { xs: 1.5, md: 2 },
  p: { xs: 2, sm: 2.5, lg: 2.75 },
  border: 1,
  borderColor: "divider",
  borderRadius: "16px",
  bgcolor: "background.card",
  textAlign: "left",
  "&:focus-within": { borderColor: "primary.main" },
  "&:target:focus": { outline: "2px solid", outlineColor: "text.accent", outlineOffset: 3 },
  "@media (hover: hover)": {
    "&:hover": {
      borderColor: "primary.main",
      boxShadow: "0 10px 30px rgba(40,32,12,0.08)",
    },
  },
  "@media (prefers-reduced-motion: no-preference)": {
    transition: "border-color 240ms ease, box-shadow 240ms ease",
    "&[data-revealed]": { animation: "projectReveal 450ms ease-out" },
    "@keyframes projectReveal": {
      from: { opacity: 0.2, transform: "translateY(14px)" },
      to: { opacity: 1, transform: "translateY(0)" },
    },
    "@media (hover: hover)": {
      "& img": { transition: "transform 400ms ease" },
      "&:hover img": { transform: "scale(1.03)" },
    },
  },
  // When the last row has one project, put its preview beside its details.
  "&:last-child:nth-of-type(odd)": {
    gridColumn: "1 / -1",
    gridTemplateAreas: { md: '"preview title" "preview details"' },
    gridTemplateColumns: {
      md: "repeat(2, minmax(0, 1fr))",
      lg: "501px minmax(0, 1fr)",
    },
    gridTemplateRows: { md: "auto 1fr" },
    columnGap: { md: 4 },
  },
};

function ProjectCard({ project, number }) {
  return (
    <Box
      component="article"
      id={project.id}
      aria-label={project.title}
      tabIndex={-1}
      sx={cardStyles}
    >
      <Stack
        direction="row"
        sx={{
          gridArea: "title",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
        }}
      >
        <Typography
          component="h3"
          sx={{
            color: "secondary.main",
            fontSize: { xs: 22, sm: 24, md: "clamp(21px, 2vw, 26px)" },
            lineHeight: 1.15,
            fontWeight: 800,
            letterSpacing: "-0.04em",
          }}
        >
          {project.title}
        </Typography>
        <Typography aria-hidden="true" sx={{ fontSize: 14, fontWeight: 700, color: "text.accent" }}>
          {String(number).padStart(2, "0")}
        </Typography>
      </Stack>

      <Box
        sx={{
          gridArea: "preview",
          overflow: "hidden",
          borderRadius: "10px",
          aspectRatio: project.aspectRatio ?? 2.2,
          width: "100%",
          alignSelf: "center",
          bgcolor: "background.default",
        }}
      >
        {project.image ? (
          <Box
            component="img"
            src={project.image}
            alt={project.title}
            loading="lazy"
            sx={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: project.imagePosition ?? "center 20%",
            }}
          />
        ) : (
          <Box
            aria-hidden="true"
            sx={{
              display: "grid",
              placeItems: "center",
              height: "100%",
              color: "primary.main",
              bgcolor: "background.preview",
              backgroundImage: "repeating-radial-gradient(circle at center, transparent 0 28px, #D4A01720 29px, transparent 30px)",
            }}
          >
            <AccountBalanceRoundedIcon sx={{ fontSize: "clamp(64px, 8vw, 100px)" }} />
          </Box>
        )}
      </Box>

      <Box sx={{ gridArea: "details", display: "flex", flexDirection: "column", gap: 2 }}>
        <Typography sx={{ fontSize: 15, lineHeight: 1.6, color: "text.body" }}>
          {project.features}
        </Typography>
        <Stack
          direction="row"
          sx={{
            mt: "auto", gap: 1.5, flexWrap: "wrap",
            "& a": {
              flex: "1 1 110px", minHeight: 44, px: 1, py: 1.25,
              fontSize: 13, textTransform: "none", letterSpacing: "0.02em",
              fontWeight: 700, borderRadius: "7px", whiteSpace: "nowrap",
            },
            "& a:focus-visible": { outline: "2px solid", outlineColor: "secondary.main", outlineOffset: 3 },
          }}
        >
          <Button
            href={project.github}
            aria-label={`GitHub for ${project.title}`}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<GitHubIcon />}
            endIcon={!project.liveUrl && <ArrowOutwardIcon />}
            variant="outlined"
            sx={{ color: "text.accent", borderColor: "primary.main" }}
          >
            GitHub
          </Button>
          {project.liveUrl && (
            <Button
              href={project.liveUrl}
              aria-label={`Live site for ${project.title}`}
              target="_blank"
              rel="noopener noreferrer"
              endIcon={<ArrowOutwardIcon />}
              variant="contained"
              disableElevation
              sx={{ color: "primary.contrastText", "&:hover": { bgcolor: "primary.light" } }}
            >
              Live Site
            </Button>
          )}
        </Stack>
      </Box>
    </Box>
  );
}

export default function Projects() {
  const grid = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-revealed", "");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });

    for (const card of grid.current.children) observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      component="section"
      id="projects"
      aria-labelledby="projects-heading"
      sx={{
        bgcolor: "background.paper",
        scrollMarginTop: "70px",
        pt: { xs: 5, md: 8 },
        pb: { xs: 8, md: 12 },
      }}
    >
      <Box sx={{ width: "92%", maxWidth: 1180, mx: "auto" }}>
        <Typography
          id="projects-heading"
          component="h2"
          sx={{
            fontSize: { xs: 50, sm: 65, md: 78 },
            lineHeight: 0.95,
            fontWeight: 800,
            letterSpacing: "-0.06em",
            color: "secondary.main",
            mb: { xs: 4, md: 5 },
          }}
        >
          Projects
        </Typography>
        <Box
          ref={grid}
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" },
            gap: { xs: 3, md: 4 },
          }}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} number={index + 1} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}
