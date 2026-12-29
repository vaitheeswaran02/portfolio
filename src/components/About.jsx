import { Box, Typography, Button } from "@mui/material";
import { keyframes } from "@emotion/react";
import TechStack from "./TechStack";

const skills = [
  {
    number: "01",
    title: "MERN Stack Development",
    description: "Responsive and modern web applications.",
  },
  {
    number: "02",
    title: "AI / Machine Learning",
    description:
      "Practical machine learning projects and intelligent solutions.",
  },
  {
    number: "03",
    title: "IoT Development",
    description: "Hardware-connected systems, automation and monitoring.",
  },
  {
    number: "04",
    title: "Java Development",
    description: "Object-oriented programming and software development.", 
  },
  {
    number: "05",
    title: "Version Control",
    description: "Using Git and GitHub for collaborative development.",
  },
  {
    number: "06",
    title: "App Development",
    description:
      "Mobile and application development using modern technologies.",
  },
];

const verticalMarquee = keyframes`
  from {
    transform: translateY(0);
  }

  to {
    transform: translateY(-50%);
  }
`;

const marqueeSkills = [...skills, ...skills];

function About() {
  return (
    <Box
      id="about"
      sx={{
        borderTop: 1,
        borderColor: "divider",
        width: "92%",
        maxWidth: "1180px",
        mx: "auto",
        py: { xs: 10, md: 15 },
      }}
    >
      <Typography
        component="h2"
        sx={{
          fontSize: {
            xs: 45,
            md: 72,
          },
          fontWeight: 800,
          letterSpacing: "-0.06em",
        }}
      >
        About Me
      </Typography>

      <Box
        sx={{
          mt: 8,
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1fr 1fr",
          },
          gap: { xs: 6, md: 10 },
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: 22,
              lineHeight: 1.45,
              fontWeight: 500,
            }}
          >
            I’m Vaitheeswaran S, also known as Vaithesh. I’m a final-year
            Computer Science and Engineering (CSE) student at Government College
            of Technology (GCT), Coimbatore.
          </Typography>

          <Typography
            sx={{
              mt: 3,
              color: "text.secondary",
              fontSize: 15,
            }}
          >
            I build web apps and connected devices, from a motorcycle parts store
            to an RFID attendance system. My machine learning projects explore
            car prices and credit card fraud detection.
          </Typography>

          <Button
            variant="text"
            href="#contact"
            sx={{
              mt: 3,
              px: 0,
              color: "text.accent",
              borderBottom: "2px solid #D4A017",
              borderRadius: 0,
              fontWeight: 700,
              "&:hover": {
                backgroundColor: "transparent",
                color: "secondary.main",
              },
            }}
          >
            Let's Work Together ↗
          </Button>
        </Box>

        {/* VERTICAL SKILLS MARQUEE */}
        <Box
          sx={{
            mt: {
              xs: 0,
              md: -17,
            },
            height: {
              xs: "auto",
              md: 480,
            },
            overflow: {
              xs: "visible",
              md: "hidden",
            },
          }}
        >
          <Box
            sx={{
              animation: {
                xs: "none",
                md: `${verticalMarquee} 18s linear infinite`,
              },
              "&:hover": {
                animationPlayState: "paused",
              },
            }}
          >
            {marqueeSkills.map((skill, index) => (
              <Box
                key={`${skill.number}-${index}`}
                aria-hidden={index >= skills.length || undefined}
                sx={{
                  py: 3,
                  borderTop: 1,
                  borderColor: "divider",
                  display: {
                    xs: index >= skills.length ? "none" : "grid",
                    md: "grid",
                  },
                  gridTemplateColumns: "50px 1fr",
                }}
              >
                <Typography
                  sx={{
                    color: "text.accent",
                    fontWeight: 700,
                    fontSize: 11,
                  }}
                >
                  {skill.number}
                </Typography>

                <Box>
                  <Typography fontWeight={700}>{skill.title}</Typography>

                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontSize: 13,
                      mt: 0.5,
                    }}
                  >
                    {skill.description}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      <TechStack />
    </Box>
  );
}

export default About;
