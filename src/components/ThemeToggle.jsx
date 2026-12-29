import { IconButton } from "@mui/material";
import { useColorScheme } from "@mui/material/styles";

const arc = "M14 36a24 24 0 0 1 48 0";

function Sun() {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
      <circle r="3.6" />
      <path d="M0 -8v1.7M0 8V6.3M-8 0h1.7M8 0H6.3M-5.66 -5.66l1.2 1.2M5.66 5.66l-1.2 -1.2M-5.66 5.66l1.2 -1.2M5.66 -5.66l-1.2 1.2" />
    </g>
  );
}


function Moon() {
  return (
    <path
      d="M7 2.4A7.4 7.4 0 1 1 -2.4 -7C-4 -0.8 0.8 4 7 2.4Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  );
}

export default function ThemeToggle() {
  const { colorScheme, setMode } = useColorScheme();
  const dark = colorScheme === "dark";
  const next = dark ? "light" : "dark";

  return (
    <IconButton
      role="switch"
      aria-label="Dark mode"
      aria-checked={dark}
      title={"Switch to " + next + " mode"}
      onClick={() => setMode(next)}
      disableRipple
      sx={{
        ml: { xs: "auto", md: 2 },
        mr: { xs: 0.5, md: 0 },
        p: 0,
        flexShrink: 0,
        borderRadius: "12px",
        color: "secondary.main",
        "&:focus-visible": { outline: "2px solid", outlineColor: "text.accent", outlineOffset: 3 },
        "& .arc-fill, & .thumb": { color: "primary.main" },
        "&:hover .thumb": { color: "primary.light" },
        "& .endpoints": { fill: (theme) => theme.vars.palette.background.default, color: "text.secondary" },
        "& .orbit": { transformOrigin: "38px 36px", transform: dark ? "rotate(180deg)" : "rotate(0deg)" },
        "& .symbol": {
          color: "primary.contrastText",
          transformOrigin: "14px 36px",
          
          transform: dark ? "rotate(-180deg)" : "rotate(0deg)",
        },
        "@media (prefers-reduced-motion: no-preference)": {
          "--travel": "560ms cubic-bezier(0.4, 0, 0.15, 1)",
          "& .orbit, & .symbol": { transition: "transform var(--travel)" },
          "& .arc-fill": { transition: "stroke-dashoffset var(--travel)" },
          "& .symbol > g": { transition: "opacity 250ms ease 120ms" },
        },
      }}
    >
      <svg width="76" height="50" viewBox="0 0 76 50" aria-hidden="true" focusable="false">
        <g fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round">
          <path d={arc} opacity="0.2" />
          <path className="arc-fill" d={arc} pathLength="100" stroke="currentColor"
            strokeDasharray="100" strokeDashoffset={dark ? 0 : 100} />
        </g>
        <g className="endpoints">
          <g transform="translate(14 36)"><circle r="11.5" /><Sun /></g>
          <g transform="translate(62 36)"><circle r="11.5" /><Moon /></g>
        </g>
        {/* Rotate the thumb around the arc and counter-rotate its symbol to keep it upright. */}
        <g className="orbit">
          <circle className="thumb" cx="14" cy="36" r="12" fill="currentColor" />
          <g className="symbol">
            <g transform="translate(14 36)" opacity={dark ? 0 : 1}><Sun /></g>
            <g transform="translate(14 36)" opacity={dark ? 1 : 0}><Moon /></g>
          </g>
        </g>
      </svg>
    </IconButton>
  );
}
