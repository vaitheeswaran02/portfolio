import { useEffect, useRef, useState } from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
  
} from "@mui/material";

import ThemeToggle from "./ThemeToggle";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const links = [
  { name: "Home", id: "home" },
  { name: "About Me", id: "about" },
  { name: "Projects", id: "projects" },
  { name: "Certificates", id: "certificates" },
  { name: "Contact Me", id: "contact" },
];

function ScrollProgress() {
  const bar = useRef(null);

  useEffect(() => {
    const element = bar.current;
    const page = document.scrollingElement || document.documentElement;

    // Keep scroll updates out of React's render cycle.
    const update = () => {
      const distance = page.scrollHeight - page.clientHeight;
      const fraction = distance > 0 ? Math.min(1, Math.max(0, page.scrollTop / distance)) : 0;
      element.style.transform = "scaleX(" + fraction + ")";
      element.setAttribute("aria-valuenow", Math.round(fraction * 100));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
      
    };
  }, []);

  return (
    <Box
      ref={bar}
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      sx={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "3px",
        bgcolor: "primary.main",
        transformOrigin: "left",
        transform: "scaleX(0)",
        pointerEvents: "none",
      }}
    />
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    // A link opened directly can reach the browser before React mounts the target.
    if (window.location.hash && window.scrollY === 0) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }

    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting);

        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (event, id) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const section = document.getElementById(id);

    if (section) {
      const navbarHeight = 80;
      const position =
        section.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight;

      window.scrollTo({
        top: position,
        behavior: "smooth",
      });

      setActiveSection(id);
    }

    setOpen(false);
  };

  return (
    <AppBar
      position="fixed"
      enableColorOnDark
      elevation={0}
      sx={{
        bgcolor: "background.nav",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        color: "secondary.main",
        boxShadow: "none",
        height: "70px",
        justifyContent: "center",
      }}
    >
      <ScrollProgress />
      <Toolbar
        sx={{
          width: "92%",
          maxWidth: "1180px",
          mx: "auto",
          minHeight: "64px !important",
          height: "64px",
          px: "0 !important",
          justifyContent: "flex-start",
        }}
      >
        <Typography
          component="a"
          href="#home"
          onClick={(event) => scrollToSection(event, "home")}
          sx={{
            textDecoration: "none",
            fontSize: {
              xs: "22px",
              md: "24px",
            },
            fontWeight: 800,
            letterSpacing: "-2px",
            color: "secondary.main",
            cursor: "pointer",
            transition: "all 0.3s ease",
            "&:hover": {
              color: "text.accent",
            },
          }}
        >
          VAITHESH
        </Typography>

        {/* DESKTOP NAVIGATION */}
        <Box
          component="nav"
          aria-label="Main navigation"
          sx={{
            display: {
              xs: "none",
              md: "flex",
            },
            alignItems: "center",
            ml: "auto",
            gap: 2.5,
          }}
        >
          {links.map((link) => {
            const isActive = activeSection === link.id;
            const isContact = link.id === "contact";

            return (
              <Button
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) => scrollToSection(event, link.id)}
                sx={{
                  minWidth: isContact ? "120px" : "auto",
                  height: isContact ? "40px" : "36px",
                  px: isContact ? 2.5 : 1.5,
                  borderRadius: isContact ? "22px" : "8px",
                  color: isContact
                    ? "primary.contrastText"
                    : isActive ? "text.accent" : "secondary.main",
                  fontSize: "11px",
                  fontWeight: isContact ? 700 : 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  bgcolor: isContact
                    ? isActive ? "primary.light" : "primary.main"
                    : isActive ? "rgba(212,160,23,0.12)" : "transparent",
                  borderBottom: !isContact && isActive
                    ? "2px solid #D4A017"
                    : "2px solid transparent",
                  boxShadow: isContact
                    ? "0 3px 8px rgba(212,160,23,0.18)"
                    : "none",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    bgcolor: isContact ? "primary.light" : "rgba(212,160,23,0.08)",
                    color: isContact ? "primary.contrastText" : "text.accent",
                    transform: "translateY(-1px)",
                    boxShadow: isContact
                      ? "0 5px 12px rgba(212,160,23,0.25)"
                      : "none",
                  },
                }}
              >
                {link.name}
              </Button>
            );
          })}
        </Box>

        <ThemeToggle />

        {/* MOBILE MENU BUTTON */}
        <IconButton
          onClick={() => setOpen(true)}
          aria-label="Open navigation menu"
          sx={{
            display: {
              xs: "flex",
              md: "none",
            },
            color: "secondary.main",
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            "&:hover": {
              color: "text.accent",
              backgroundColor: "rgba(212,160,23,0.08)",
            },
          }}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      {/* MOBILE DRAWER */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: { xs: 280, sm: 320 },
              bgcolor: "background.default",
              backgroundImage: "none",
            },
          },
        }}
      >
        <Box sx={{ width: "100%", p: 2 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              mb: 1,
            }}
          >
            <IconButton
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              sx={{
                color: "secondary.main",
                "&:hover": {
                  color: "text.accent",
                  backgroundColor: "rgba(212,160,23,0.08)",
                },
              }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          <List>
            {links.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <ListItem
                  key={link.id}
                  disablePadding
                  sx={{ mb: 0.5 }}
                >
                  <ListItemButton
                    href={`#${link.id}`}
                    onClick={(event) => scrollToSection(event, link.id)}
                    sx={{
                      borderRadius: "10px",
                      py: 1.3,
                      color: isActive ? "text.accent" : "secondary.main",
                      backgroundColor: isActive
                        ? "rgba(212,160,23,0.12)"
                        : "transparent",
                      borderLeft: isActive
                        ? "3px solid #D4A017"
                        : "3px solid transparent",
                      "&:hover": {
                        backgroundColor: "rgba(212,160,23,0.08)",
                        color: "text.accent",
                        transform: "translateX(4px)",
                      },
                    }}
                  >
                    <ListItemText
                      primary={link.name}
                      slotProps={{
                        primary: {
                          sx: {
                            fontSize: "14px",
                            fontWeight: isActive ? 700 : 600,
                            letterSpacing: "0.04em",
                          },
                        },
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}

export default Navbar;
