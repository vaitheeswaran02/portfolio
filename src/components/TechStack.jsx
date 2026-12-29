import { Box, Typography } from "@mui/material";
import { FaFileExcel, FaJava } from "react-icons/fa6";
import {
  SiAxios, SiEspressif, SiExpress, SiJsonwebtokens, SiMysql, SiNodedotjs,
  SiPython, SiReact, SiSpringboot, SiStreamlit,
} from "react-icons/si";
import { LuArrowDownRight, LuCable, LuChartNoAxesCombined, LuMonitor, LuNfc, LuPlug, LuTrees } from "react-icons/lu";
import TechArtwork from "./TechArtwork";

const groups = [
  {
    
    title: "Web Development",
    artwork: "web",
    project: "biker-spare-parts",
    tools: [
      ["React", SiReact],
      ["Node.js", SiNodedotjs],
      ["Express", SiExpress],
      ["Axios", SiAxios],
      ["JWT", SiJsonwebtokens],
    ],
  },
  {
    title: "Java & Databases",
    artwork: "database",
    project: "vip-bank",
    tools: [
      ["Java", FaJava],
      ["Spring Boot", SiSpringboot],
      ["MySQL", SiMysql],
      ["RESTful API", LuPlug],
    ],
  },
  {
    
    title: "Machine Learning",
    artwork: "learning",
    project: "car-price-prediction",
    tools: [
      ["Python", SiPython],
      ["Streamlit", SiStreamlit],
      ["Random Forest", LuTrees],
      ["Linear Regression", LuChartNoAxesCombined],
      ["Logistic Regression", LuChartNoAxesCombined],
    ],
  },
  {
    title: "IoT & Data Logging",
    artwork: "hardware",
    project: "rfid-attendance",
    tools: [
      ["ESP32", SiEspressif],
      ["I2C LCD", LuMonitor],
      ["PySerial", LuCable],
      ["Microsoft Excel", FaFileExcel],
      ["MFRC522 RFID Reader", LuNfc],
    ],
  },
];

const cardStyles = {
  display: "flex",
  flexDirection: "column",
  minWidth: 0,
  containerType: "inline-size",
  borderRadius: "16px",
  overflow: "hidden",
  bgcolor: "background.card",
  border: 1,
  borderColor: "divider",
  boxShadow: "0 4px 16px rgba(26, 22, 10, .035)",
  "& .illustration": { overflow: "hidden" },
  "&:is(:hover, :focus-within)": {
    borderColor: "primary.main",
    boxShadow: "0 12px 26px rgba(26, 22, 10, .1)",
    "& .signal": { filter: "drop-shadow(0 0 4px #ffbd38)" },
  },
  "@media (prefers-reduced-motion: no-preference)": {
    transition: "border-color 220ms, box-shadow 220ms",
    "& .illustration svg, & a svg": { transition: "transform 350ms ease" },
    "& .signal": { transition: "filter 300ms ease" },
    "&:is(:hover, :focus-within) .illustration svg": { transform: "scale(1.07)" },
    "& a:is(:hover, :focus-visible) svg": { transform: "translate(2px, 2px)" },
  },
};

function TechGroup({ group }) {
  const { title, artwork, tools, project } = group;

  return (
    <Box sx={cardStyles}>
      <Box
        className="illustration"
        sx={{
          display: "grid",
          placeItems: "center",
          color: "#ffd269",
          bgcolor: "#191917",
          backgroundImage: [
            "radial-gradient(ellipse at center, #f4ac281c, transparent 70%)",
            "radial-gradient(circle, #ffdfa326 0.8px, transparent 1px)",
          ].join(","),
          backgroundSize: "100% 100%, 13px 13px",
          "& svg": { width: "100%", height: "clamp(94px, 53cqi, 164px)" },
        }}
      >
        <TechArtwork type={artwork} />
      </Box>

      <Box
        sx={{
          display: "flex", flexDirection: "column", flex: 1,
          px: "clamp(12px, 8cqi, 24px)", pt: "clamp(16px, 8cqi, 24px)", pb: 0.75,
        }}
      >
        <Typography
          component="h3"
          sx={{
            fontSize: "clamp(16px, 8cqi, 22px)", fontWeight: 800,
            letterSpacing: "-0.035em", lineHeight: 1.15,
            color: "secondary.main", textWrap: "balance",
            "@container (width < 192px)": { minHeight: "2.3em" },
          }}
        >
          {title}
        </Typography>
        <Box
          
          component="ul"
          sx={{
            listStyle: "none", p: 0, mt: 2.5, mb: 2.5,
            display: "grid", gap: 1.6, color: "text.body",
            fontSize: "clamp(13px, 6.2cqi, 15px)", lineHeight: 1.4,
            "& li": { display: "flex", gap: "clamp(7px, 4cqi, 12px)", alignItems: "center" },
            "& svg": { flexShrink: 0, color: "text.accent", fontSize: "clamp(16px, 8cqi, 21px)" },
          }}
        >
          {tools.map(([name, Icon]) => (
            <li key={name}>
              <Icon aria-hidden="true" />
              {name}
            </li>
          ))}
        </Box>
        <Box
          component="a"
          href={`#${project}`}
          aria-label={`View project for ${title}`}
          sx={{
            mt: "auto", display: "flex", justifyContent: "space-between",
            alignItems: "center", minHeight: 50, borderTop: 1, borderColor: "divider",
            textDecoration: "none", fontWeight: 700, fontSize: "clamp(12px, 6cqi, 14px)",
            color: "text.accent",
            "&:hover": { color: "secondary.main" },
            "&:focus-visible": { outline: "2px solid", outlineOffset: -2 },
          }}
        >
          View project
          <LuArrowDownRight size={18} aria-hidden="true" />
        </Box>
      </Box>
    </Box>
  );
}

export default function TechStack() {
  return (
    <Box
      component="section"
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      sx={{ mt: { xs: 7, md: 10 }, scrollMarginTop: "110px" }}
    >
      <Typography
        component="h2"
        id="tech-stack-heading"
        sx={{
          fontSize: { xs: "clamp(42px, 12vw, 50px)", sm: 65, md: 76 },
          fontWeight: 800, lineHeight: 1, letterSpacing: "-0.06em",
          color: "secondary.main", mb: { xs: 3.5, md: 5 },
        }}
      >
        Tech Stack
      </Typography>
      <Box
        sx={{
          display: "grid", gap: { xs: 1.5, sm: 3 },
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          "@media (max-width: 309px)": { gridTemplateColumns: "minmax(0, 1fr)" },
          "@media (min-width: 1000px)": {
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "clamp(16px, 1.6vw, 24px)",
          },
        }}
      >
        {groups.map(group => <TechGroup key={group.title} group={group} />)}
      </Box>
    </Box>
  );
}
