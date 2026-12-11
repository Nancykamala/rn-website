import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { designTokens } from "../theme/theme";
import { hero } from "../content/siteContent";

const HubSvg = () => {
  const apps = [
    {
      name: "Outlook",
      c1: "#1a6fd1",
      c2: "#45a8ff",
      glyph: '<rect x="-17" y="-12" width="34" height="24" rx="3"/><path d="M-17 -10 L0 4 L17 -10"/>',
    },
    {
      name: "Teams",
      c1: "#4f53c4",
      c2: "#8b8ff2",
      glyph: '<circle cx="-6" cy="-8" r="6"/><circle cx="10" cy="-6" r="4.5"/><path d="M-17 14c0-9 5-12 11-12s11 3 11 12M8 4c5 0 9 3 9 9"/>',
    },
    {
      name: "To Do",
      c1: "#1f5fc9",
      c2: "#5ab0ff",
      glyph: '<path d="M-14 1 L-4 11 L15 -11"/>',
    },
    {
      name: "Power BI",
      c1: "#d79a00",
      c2: "#f6cf3a",
      glyph: '<path d="M-11 14V2M-1 14V-6M9 14V-14"/>',
    },
    {
      name: "SharePoint",
      c1: "#027d80",
      c2: "#36c5cf",
      glyph: '<circle cx="-4" cy="-4" r="10"/><circle cx="7" cy="7" r="7"/>',
    },
    {
      name: "OneNote",
      c1: "#7319a6",
      c2: "#b552e6",
      glyph: '<rect x="-13" y="-17" width="26" height="34" rx="3"/><path d="M-6 8V-8L6 8V-8"/>',
    },
  ];

  const cx = 260,
    cy = 260,
    R = 178;
  const rad = (d: number) => (d * Math.PI) / 180;
  const pt = (a: number, r: number) => [
    (cx + r * Math.cos(rad(a))).toFixed(1),
    (cy + r * Math.sin(rad(a))).toFixed(1),
  ];

  let defs = `
    <marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="var(--mute)"/>
    </marker>
    <linearGradient id="hubg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3fb2f2"/><stop offset=".5" stop-color="#6a5cff"/><stop offset="1" stop-color="#c06bf0"/>
    </linearGradient>
    <radialGradient id="glow">
      <stop offset="0" stop-color="#6a5cff" stop-opacity=".45"/><stop offset="1" stop-color="#6a5cff" stop-opacity="0"/>
    </radialGradient>
  `;

  let links = "";
  let tiles = "";

  apps.forEach((app, k) => {
    const a = -90 + k * 60;
    defs += `
      <linearGradient id="g${k}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${app.c2}"/><stop offset="1" stop-color="${app.c1}"/>
      </linearGradient>
    `;

    const [s1x, s1y] = pt(a + 17, R),
      [s2x, s2y] = pt(a + 43, R);
    links += `<path d="M ${s1x} ${s1y} A ${R} ${R} 0 0 1 ${s2x} ${s2y}" fill="none" stroke="var(--line)" stroke-width="2.4" marker-start="url(#ah)" marker-end="url(#ah)"/>`;

    const [l1x, l1y] = pt(a, 86),
      [l2x, l2y] = pt(a, 128);
    links += `<line x1="${l1x}" y1="${l1y}" x2="${l2x}" y2="${l2y}" stroke="var(--line)" stroke-width="2.2" marker-start="url(#ah)" marker-end="url(#ah)"/>`;

    const [tx, ty] = pt(a, R);
    const c = Math.cos(rad(a));
    const anc = Math.abs(c) < 0.1 ? "middle" : c > 0 ? "start" : "end";
    const [lx, ly0] = pt(a, R + 48);
    const ly = (parseFloat(ly0) + 5).toFixed(1);

    tiles += `
      <g transform="translate(${tx} ${ty})">
        <rect x="-36" y="-36" width="72" height="72" rx="18" fill="url(#g${k})"/>
        <rect x="-36" y="-36" width="72" height="72" rx="18" fill="#fff" opacity=".12"/>
        <g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${app.glyph}</g>
      </g>
      <text x="${lx}" y="${ly}" text-anchor="${anc}" font-size="18" font-weight="700" fill="currentColor">${app.name}</text>
    `;
  });

  return (
    <Box
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: "28px",
        backgroundColor: (theme) =>
          theme.palette.mode === "dark" ? "rgba(22, 26, 39, 0.75)" : "rgba(255, 255, 255, 0.75)",
        p: { xs: 1.2, sm: 2, md: 2.75 },
        boxShadow: (theme) =>
          theme.palette.mode === "dark"
            ? "0 40px 80px -40px rgba(80,70,220,.55)"
            : "0 40px 80px -40px rgba(80,70,220,.2)",
      }}
    >
      <Box
        component="svg"
        viewBox="-75 0 670 520"
        sx={{
          width: "100%",
          height: "auto",
          display: "block",
          "--mute": (theme: any) => theme.palette.text.secondary,
          "--line": (theme: any) => theme.palette.divider,
          "& text": {
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fill: (theme: any) => theme.palette.text.primary,
          },
        }}
      >
        <defs dangerouslySetInnerHTML={{ __html: defs }} />
        <circle cx={cx} cy={cy} r="120" fill="url(#glow)" />
        <g transform={`translate(${cx} ${cy})`}>
          <rect
            x="-64"
            y="-64"
            width="128"
            height="128"
            rx="36"
            fill="url(#hubg)"
          />
          <rect
            x="-64"
            y="-64"
            width="128"
            height="128"
            rx="36"
            fill="#fff"
            opacity=".1"
          />
          <text
            y="-4"
            textAnchor="middle"
            fontSize="17"
            fontWeight="800"
            fill="#fff"
          >
            Microsoft
          </text>
          <text
            y="22"
            textAnchor="middle"
            fontSize="22"
            fontWeight="800"
            fill="#fff"
          >
            365
          </text>
        </g>
        <Box
          component="circle"
          className="spin"
          cx={cx}
          cy={cy}
          r={R + 46}
          fill="none"
          stroke="var(--line)"
          strokeWidth="2"
          strokeDasharray="2 10"
          sx={{
            transformOrigin: `${cx}px ${cy}px`,
            animation: "spin 60s linear infinite",
            "@keyframes spin": {
              to: { transform: "rotate(360deg)" },
            },
            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
            },
          }}
        />
        <g dangerouslySetInnerHTML={{ __html: links + tiles }} />
      </Box>
    </Box>
  );
};

const Hero = () => {
  return (
    <Box
      component="section"
      id="top"
      sx={{
        background: (theme) =>
          theme.palette.mode === "dark"
            ? `radial-gradient(60% 70% at 8% 10%, rgba(98, 70, 220, 0.38), transparent 70%), 
               radial-gradient(50% 70% at 100% 15%, rgba(20, 150, 160, 0.30), transparent 70%), 
               ${theme.palette.background.default}`
            : `radial-gradient(60% 70% at 8% 10%, rgba(98, 70, 220, 0.14), transparent 70%), 
               radial-gradient(50% 70% at 100% 15%, rgba(20, 150, 160, 0.12), transparent 70%), 
               ${theme.palette.background.default}`,
        paddingTop: { xs: 6, md: 10 },
        paddingBottom: { xs: 6, md: 10 },
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: designTokens.maxWidth + designTokens.sidePadding * 2,
          paddingLeft: `${designTokens.sidePadding}px`,
          paddingRight: `${designTokens.sidePadding}px`,
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.05fr 1fr" },
            gap: { xs: 4, md: 8 },
            alignItems: "center",
          }}
        >
          <Box>
            <Typography
              variant="h1"
              sx={{
                mb: 3,
                "& span": {
                  background: (theme: any) => theme.palette.primary.gradient,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                },
              }}
            >
              Your Microsoft 365, set up right{" "}
              <Box component="span" sx={{ display: "inline" }}>
                {hero.h1Span}
              </Box>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: 17,
                color: "text.secondary",
                maxWidth: "66ch",
                mb: 4,
              }}
            >
              {hero.lead}
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              <Button
                variant="contained"
                color="primary"
                href={hero.primaryHref}
                endIcon={<ArrowForwardIcon />}
                sx={{
                  borderRadius: 999,
                  px: 3.25,
                  minHeight: 52,
                }}
              >
                {hero.primaryButton}
              </Button>
              <Button
                variant="outlined"
                href={hero.secondaryHref}
                sx={{
                  border: "1px solid",
                  borderColor: "divider",
                  color: "text.primary",
                  backgroundColor: (theme) =>
                    `color-mix(in srgb, ${theme.palette.background.paper} 60%, transparent)`,
                  borderRadius: 999,
                  fontWeight: 700,
                  px: 3.25,
                  minHeight: 52,
                  textTransform: "none",
                  fontSize: 16,
                  "&:hover": {
                    borderColor: "secondary.main",
                    backgroundColor: (theme) =>
                      `color-mix(in srgb, ${theme.palette.background.paper} 80%, transparent)`,
                  },
                }}
              >
                {hero.secondaryButton}
              </Button>
            </Box>
          </Box>
          <Box>
            <HubSvg />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;
