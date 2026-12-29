import { Box, Typography, Card, CardMedia, CardContent, Button } from "@mui/material";

import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";

const certificates = [
  {
    title: "Oracle Cloud Infrastructure Foundations",
    issuer: "Oracle",
    image: "/certificates/certificate2.jpeg",
  },
  
  {
    title: "UI/UX Design",
    issuer: "Great Learning",
    image: "/certificates/certificate3.jpeg",
  },
  {
    title: "HTML, CSS",
    issuer: "Coursera",
    image: "/certificates/certificate4.jpg",
  },
  { title: "Prompt Engineering", issuer: "IBM" },
];

function CertificateCard({ certificate, duplicate }) {
  return (
    <Card
      aria-hidden={duplicate || undefined}
      sx={{
        flex: {
          xs: "0 0 calc(100vw - 30px)",
          sm: "0 0 calc((100vw - 40px) / 2)",
          lg: "0 0 360px",
        },

        minHeight: 450,

        border: 1,
        borderColor: "divider",
        borderRadius: 0,

        bgcolor: "background.card",
        backgroundImage: "none",

        overflow: "hidden",

        transition: "all 0.3s ease",

        "&:hover": {
          transform: "translateY(-6px)",
          borderColor: "primary.main",
          boxShadow:
            "0 15px 30px rgba(0,0,0,0.08)",
        },
      }}
    >
      {certificate.image ? (
        <CardMedia
          component="img"
          image={certificate.image}
          loading="lazy"
          alt={`${certificate.title} certificate from ${certificate.issuer}`}
          sx={{ width: "100%", aspectRatio: "1.4 / 1", objectFit: "cover", borderBottom: "3px solid #D4A017" }}
        />
      ) : (
        <Box
          aria-hidden="true"
          sx={{
            display: "grid", placeItems: "center", aspectRatio: "1.4 / 1",
            bgcolor: "background.preview", color: "primary.main", borderBottom: "3px solid",
          }}
        >
          <WorkspacePremiumOutlinedIcon sx={{ fontSize: 88 }} />
        </Box>
      )}
      <CardContent sx={{ padding: 3 }}>
        <Typography
          sx={{
            marginTop: 1.5,
            fontSize: 20,
            lineHeight: 1.15,
            fontWeight: 700,
            color: "secondary.main",
          }}
        >
          {certificate.title}
        </Typography>

        <Typography
          sx={{
            marginTop: 0.7,
            color: "text.secondary",
            fontSize: 12,
          }}
        >
          {certificate.issuer}
        </Typography>

        {certificate.image && (
          <Button
            href={certificate.image}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={duplicate ? -1 : undefined}
            aria-label={`View certificate for ${certificate.title}`}
            sx={{
              mt: 2, p: 0, color: "secondary.main", borderBottom: "2px solid #D4A017",
              borderRadius: 0, "&:hover": { color: "text.accent", background: "transparent" },
            }}
          >
            View Certificate ↗
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

function Certificates() {

  /*
   * Duplicate certificates to create
   * a seamless infinite marquee.
   */
  const marqueeCertificates = [
    ...certificates,
    ...certificates,
  ];

  return (
    <Box
      id="certificates"
      sx={{
        width: "100%",
        py: {
          xs: 10,
          md: 15,
        },

        bgcolor: "background.default",

        borderTop: 1,
        borderColor: "divider",

        overflow: "hidden",
      }}
    >
      
      {/* HEADING */}

      <Box
        sx={{
          width: "92%",
          maxWidth: "1180px",
          margin: "0 auto",
        }}
      >
        <Typography component="h2"
          sx={{
            marginTop: 2,

            fontSize: {
              xs: 50,
              md: 78,
            },

            lineHeight: 0.95,

            fontWeight: 800,

            letterSpacing: "-0.06em",

            color: "secondary.main",
          }}
        >
          Certificates
        </Typography>
      </Box>
      

      {/* MARQUEE */}

      <Box
        sx={{
          width: "100%",

          marginTop: 8,

          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            display: "flex",

            gap: "20px",

            width: "max-content",

            animation:
              "certificateMarquee 30s linear infinite",

            "&:hover": {
              animationPlayState: "paused",
            },

            "@keyframes certificateMarquee": {

              from: {
                transform: "translateX(0)",
              },

              to: {
                transform:
                  "translateX(calc(-50% - 10px))",
              },
            },

            "@media (max-width: 650px)": {

              animationDuration: "24s",
            },

            "@media (prefers-reduced-motion: reduce)": {

              animation: "none",
            },
          }}
        >

          {marqueeCertificates.map(
            (certificate, index) => (
              <CertificateCard
                key={`${certificate.title}-${index}`}
                duplicate={index >= certificates.length}
                certificate={certificate}
              />
            )
          )}

        </Box>
      </Box>
    </Box>
  );
}

export default Certificates;
