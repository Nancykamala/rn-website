import { useEffect, useState, useRef } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Link from "@mui/material/Link";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import useMediaQuery from "@mui/material/useMediaQuery";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import PhoneIcon from "@mui/icons-material/Phone";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { designTokens } from "../theme/theme";
import { useColorMode } from "../theme/ColorModeContext";
import { navbar } from "../content/siteContent";
import dataviseMark from "../assets/datavise-mark.svg";
import dataviseMarkLight from "../assets/datavise-mark-light.svg";
import { Typography } from "@mui/material";

const BrandMark = ({ size = 34 }: { size?: number }) => {
  const { mode } = useColorMode();
  return (
    <Box
      component="img"
      src={mode === "dark" ? dataviseMark : dataviseMarkLight}
      alt=""
      aria-hidden="true"
      sx={{
        height: size,
        width: "auto",
        display: "block",
        flexShrink: 0,
      }}
    />
  );
};

const BrandWordmark = ({
  fontSize = 22,
}: {
  fontSize?: number | string;
}) => (
  <Box
    component="span"
    aria-label="DataVize IT Consulting"
    sx={{
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "center",
      lineHeight: 1,
      whiteSpace: "nowrap",
      fontFamily: '"Plus Jakarta Sans", "Avenir Next", "Montserrat", "Segoe UI", sans-serif',
    }}
  >
    <Box
      component="span"
      sx={{
        display: "inline-flex",
        alignItems: "baseline",
        fontSize,
        fontWeight: 600,
        letterSpacing: "-0.01em",
        lineHeight: 1.05,
      }}
    >
      <Box
        component="span"
        sx={{
          color: (theme) =>
            theme.palette.mode === "dark" ? "#FAFCFF" : "#071426",
        }}
      >
        Data
      </Box>
      <Box
        component="span"
        sx={{
          background:
            "linear-gradient(90deg, #006CFF 0%, #00BED2 50%, #00DDB0 100%)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          color: "transparent",
          WebkitTextFillColor: "transparent",
        }}
      >
        Vize
      </Box>
    </Box>
    <Box
      component="span"
      sx={{
        mt: "3px",
        fontSize:
          typeof fontSize === "number"
            ? Math.max(9, Math.round(fontSize * 0.29))
            : "0.29em",
        fontWeight: 400,
        letterSpacing: "0.28em",
        textTransform: "uppercase",
        color: (theme) =>
          theme.palette.mode === "dark" ? "#FAFCFF" : "#071426",
        lineHeight: 1.1,
      }}
    >
      IT Consulting
    </Box>
  </Box>
);

const ResourcesMenu = () => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <Box ref={containerRef} sx={{ position: "relative" }}>
      <Button
        onClick={() => setOpen(!open)}
        endIcon={
          <KeyboardArrowDownIcon
            sx={{
              transition: "transform .2s",
              transform: open ? "rotate(180deg)" : "none",
            }}
          />
        }
        sx={{
          color: open ? "text.primary" : "text.secondary",
          fontWeight: 600,
          px: 1.75,
          py: 1.25,
          borderRadius: 2,
          textTransform: "none",
          fontSize: 16,
          "&:hover": { color: "text.primary", backgroundColor: "transparent" },
        }}
      >
        Resources
      </Button>
      <Box
        sx={{
          position: "absolute",
          top: "calc(100% + 10px)",
          right: 0,
          width: 370,
          maxWidth: "calc(100vw - 32px)",
          backgroundColor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 1,
          p: 1,
          boxShadow: (theme) => theme.palette.mode === 'dark' ? "0 24px 60px -20px rgba(0,0,0,.7)" : "0 24px 60px -20px rgba(0,0,0,.1)",
          opacity: open ? 1 : 0,
          visibility: open ? "visible" : "hidden",
          transform: open ? "none" : "translateY(-6px)",
          transition: "opacity .18s, transform .18s, visibility .18s",
          zIndex: 20,
        }}
      >
        {navbar.resources.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            underline="none"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              p: 1.5,
              borderRadius: 1,
              color: "text.primary",
              transition: "background .2s",
              pointerEvents: item.disabled ? "none" : "auto",
              cursor: item.disabled ? "default" : "pointer",
              "&:hover": {
                backgroundColor: () =>
                  `color-mix(in srgb, ${item.color} 12%, transparent)`,
              },
            }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                p: 1,
                borderRadius: 1,
                flexShrink: 0,
                color: item.color,
                backgroundColor: `color-mix(in srgb, ${item.color} 16%, transparent)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {item.label === "Blogs" && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22"><path d="M5 4h11l3 3v13H5z"/><path d="M8 10h8M8 14h8M8 18h5"/></svg>
              )}
              {item.label === "Tools" && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22"><path d="M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z"/></svg>
              )}
              {item.label === "Newsletters" && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
              )}
            </Box>
            <Box sx={{ flexGrow: 1 }}>
              <Box component="b" sx={{ display: "block", fontSize: 15.5 }}>
                {item.label}
              </Box>
              <Box component="small" sx={{ display: "block", color: "text.secondary", fontSize: 13.5 }}>
                {item.description}
              </Box>
            </Box>
            {item.disabled && (
              <Box
                component="em"
                sx={{
                  flexShrink: 0,
                  ml: "auto",
                  fontStyle: "normal",
                  fontSize: 12,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  color: item.color,
                  border: "1px solid",
                  borderColor: `color-mix(in srgb, ${item.color} 45%, transparent)`,
                  borderRadius: 1,
                  px: 1.1,
                  py: 0.4,
                }}
              >
                Coming soon
              </Box>
            )}
          </Link>
        ))}
      </Box>
    </Box>
  );
};

const Navbar = () => {
  const { mode, toggleColorMode } = useColorMode();
  const isDesktop = useMediaQuery(`(min-width:${designTokens.breakpoint}px)`);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: (theme) =>
          `color-mix(in srgb, ${theme.palette.background.default} 85%, transparent)`,
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid",
        borderColor: "divider",
        top: 0,
        zIndex: 1100,
      }}
    >
      <Container maxWidth={false} sx={{ maxWidth: designTokens.maxWidth + designTokens.sidePadding * 2 }}>
        <Toolbar
          disableGutters
          sx={{
            height: 72,
            display: "flex",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Link
            href="/"
            underline="none"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              color: "text.primary",
            }}
          >
            <BrandMark />
            <BrandWordmark />
          </Link>

          {isDesktop ? (
            <Stack direction="row" sx={{ alignItems: "center" }} spacing={0.5}>
              {navbar.links.map((link) => (
                <Button
                  key={link.label}
                  href={link.href}
                  sx={{
                    color: "text.secondary",
                    fontWeight: 600,
                    px: 1.75,
                    py: 1.25,
                    borderRadius: 2,
                    textTransform: "none",
                    fontSize: 16,
                    "&:hover": { color: "text.primary", backgroundColor: "transparent" },
                  }}
                >
                  {link.label}
                </Button>
              ))}
              <ResourcesMenu />
              <Box sx={{ width: 20 }} />
              <IconButton onClick={toggleColorMode} sx={{ color: "text.primary", mr: 1 }}>
                {mode === "dark" ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
              </IconButton>
              <Button
                variant="outlined"
                href={navbar.phoneHref}
                startIcon={<PhoneIcon sx={{ width: 16, height: 16 }} />}
                sx={{
                  borderRadius: 999,
                  borderColor: "divider",
                  color: "text.primary",
                  fontWeight: 700,
                  px: 2.25,
                  minHeight: 46,
                  textTransform: "none",
                  fontSize: 16,
                  "&:hover": { borderColor: "secondary.main" },
                }}
              >
                {navbar.phone}
              </Button>
            </Stack>
          ) : (
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <IconButton onClick={toggleColorMode} sx={{ color: "text.primary" }}>
                {mode === "dark" ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
              </IconButton>
              <Button
                variant="outlined"
                href={navbar.phoneHref}
                sx={{
                  borderRadius: 999,
                  borderColor: "divider",
                  color: "text.primary",
                  fontWeight: 700,
                  px: 2.25,
                  minHeight: 46,
                  "&:hover": { borderColor: "secondary.main" },
                }}
              >
                <PhoneIcon sx={{ width: 16, height: 16 }} />
              </Button>
              <IconButton
                onClick={() => setDrawerOpen(true)}
                sx={{ color: "text.primary" }}
              >
                <MenuIcon />
              </IconButton>
            </Stack>
          )}
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: "100%",
              maxWidth: 320,
              backgroundColor: "background.default",
            },
          },
        }}
      >
        <Box sx={{ px: 3, pb: 2, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1.6 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.6 }}>
            <BrandMark size={30} />
            <BrandWordmark fontSize={20} />
          </Box>
          <IconButton onClick={() => setDrawerOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
        <List sx={{ px: 2 }}>
          {navbar.links.map((link) => (
            <ListItem key={link.label} disablePadding>
              <ListItemButton
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                sx={{ borderRadius: 2 }}
              >
                <ListItemText
                  primary={link.label}
                  slotProps={{
                    primary: { sx: { fontWeight: 600 } },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
          <ListItem disablePadding>
            <Box sx={{ py: 1, px: 2, width: "100%" }}>
              <Typography variant="overline" sx={{ color: "text.secondary", fontWeight: 700 }}>
                Resources
              </Typography>
              {navbar.resources.map((item) => (
                <ListItemButton
                  key={item.label}
                  href={item.href}
                  disabled={item.disabled}
                  onClick={() => setDrawerOpen(false)}
                  sx={{ borderRadius: 2, mt: 0.5 }}
                >
                  <ListItemText
                    primary={
                      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                        <Box component="span">{item.label}</Box>
                        {item.disabled && (
                          <Box
                            component="em"
                            sx={{
                              fontStyle: "normal",
                              fontSize: 10,
                              fontWeight: 700,
                              color: item.color,
                              border: "1px solid",
                              borderColor: `color-mix(in srgb, ${item.color} 45%, transparent)`,
                              borderRadius: 2,
                              px: 0.8,
                              py: 0.2,
                            }}
                          >
                            Coming soon
                          </Box>
                        )}
                      </Box>
                    }
                    secondary={item.description}
                    slotProps={{
                      primary: { sx: { fontWeight: 600 } },
                    }}
                  />
                </ListItemButton>
              ))}
            </Box>
          </ListItem>
        </List>
      </Drawer>
    </AppBar>
  );
};

export default Navbar;
