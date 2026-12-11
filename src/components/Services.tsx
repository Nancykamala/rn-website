import { useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { designTokens } from "../theme/theme";
import { services, serviceToFormOption } from "../content/siteContent";

const Services = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const displayIdx = hoverIdx ?? selectedIdx;
  const selectedService = services[displayIdx];

  const handleAskAboutService = (serviceName: string) => {
    const urlParams = new URLSearchParams(window.location.search);
    const existingServices = urlParams.getAll('service');
    
    // Map service title to form option
    const formOption = serviceToFormOption[serviceName];
    if (!formOption) return;
    
    console.log('Service clicked:', serviceName);
    console.log('Form option:', formOption);
    console.log('Existing services in URL:', existingServices);
    
    // Add the service if not already in the list
    if (!existingServices.includes(formOption)) {
      urlParams.append('service', formOption);
    }
    
    // Update URL without page reload
    const newUrl = `${window.location.pathname}?${urlParams.toString()}#contact`;
    console.log('New URL:', newUrl);
    window.history.pushState({}, '', newUrl);
    
    // Scroll to contact section
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const tickIcon = (
    <Box
      component="svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      sx={{ width: 20, height: 20, flexShrink: 0, mt: 0.2 }}
    >
      <polyline points="20 6 9 17 4 12" />
    </Box>
  );

  return (
    <Box
      component="section"
      id="services"
      sx={{
        paddingTop: { xs: 8, md: 12 },
        paddingBottom: { xs: 8, md: 12 },
        backgroundColor: "background.paper",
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
        <Typography variant="h2" sx={{ mb: 2 }}>
          Everything your business needs from Microsoft 365, and the data inside it
        </Typography>
        <Typography
          variant="body1"
          sx={{ fontSize: 17, color: "text.secondary", maxWidth: "66ch", mb: 2 }}
        >
          Pick a single project or hand us the whole stack. Every engagement starts with a clear scope and a fixed quote.
        </Typography>
        <Typography variant="caption" sx={{ color: "text.secondary", fontSize: 14 }}>
          Select a service to see what’s included.
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, .9fr) minmax(0, 1.25fr)" },
            gap: 3,
            mt: 3,
            alignItems: "start",
          }}
        >
          <Box
            sx={{ display: "grid", gap: 1.25 }}
            role="tablist"
            aria-orientation="vertical"
            onMouseLeave={() => setHoverIdx(null)}
          >
            {services.map((svc, idx) => (
              <Box
                key={svc.t}
                component="button"
                role="tab"
                id={`svc-${idx}`}
                aria-controls="svc-panel"
                aria-selected={selectedIdx === idx}
                tabIndex={selectedIdx === idx ? 0 : -1}
                onMouseEnter={() => setHoverIdx(idx)}
                onFocus={() => setHoverIdx(idx)}
                onBlur={() => setHoverIdx((current) => (current === idx ? null : current))}
                onClick={() => setSelectedIdx(idx)}
                sx={{
                  all: "unset",
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  gap: 1.75,
                  width: "100%",
                  minHeight: 68,
                  padding: "12px 16px",
                  borderRadius: "14px",
                  border: "1px solid",
                  borderColor: displayIdx === idx ? svc.c : "divider",
                  cursor: "pointer",
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  fontWeight: 700,
                  fontSize: 16.5,
                  color: "text.primary",
                  transition: "border-color .2s, background .2s",
                  backgroundColor: (theme) =>
                    displayIdx === idx
                      ? `color-mix(in srgb, ${svc.c} 16%, ${theme.palette.background.default})`
                      : theme.palette.background.default,
                  "&:hover": {
                    borderColor: (theme) => `color-mix(in srgb, ${svc.c} 60%, ${theme.palette.divider})`,
                  },
                }}
              >
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: 2.5,
                    flexShrink: 0,
                    backgroundColor: `color-mix(in srgb, ${svc.c} 16%, transparent)`,
                    color: svc.c,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Box
                    component="svg"
                    viewBox="0 0 40 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    sx={{ width: 24, height: 24 }}
                  >
                    {idx === 0 && (
                      <g>
                        <rect x="10" y="10" width="9" height="9" />
                        <rect x="21" y="10" width="9" height="9" />
                        <rect x="10" y="21" width="9" height="9" />
                        <rect x="21" y="21" width="9" height="9" />
                      </g>
                    )}
                    {idx === 1 && (
                      <g>
                        <circle cx="20" cy="15" r="5" />
                        <path d="M11 30c1.5-5 5-7 9-7s7.5 2 9 7" />
                      </g>
                    )}
                    {idx === 2 && (
                      <path d="M24 11a6 6 0 0 0-7 8l-7 7 4 4 7-7a6 6 0 0 0 8-7l-3 3-1-1-1-3z" />
                    )}
                    {idx === 3 && <path d="M11 29V20M18 29V14M25 29V18M32 29V10" />}
                    {idx === 4 && (
                      <g>
                        <circle cx="12" cy="20" r="3" />
                        <circle cx="28" cy="12" r="3" />
                        <circle cx="28" cy="28" r="3" />
                        <path d="M15 19l10-6M15 21l10 6" />
                      </g>
                    )}
                    {idx === 5 && (
                      <g>
                        <ellipse cx="20" cy="12" rx="9" ry="3.5" />
                        <path d="M11 12v16c0 2 4 3.5 9 3.5s9-1.5 9-3.5V12M11 20c0 2 4 3.5 9 3.5s9-1.5 9-3.5" />
                      </g>
                    )}
                    {idx === 6 && (
                      <g>
                        <path d="M13 27a6 6 0 0 1 1-12 8 8 0 0 1 15 2 5 5 0 0 1-1 10z" />
                        <path d="M20 30v-9M16.5 24.5L20 21l3.5 3.5" />
                      </g>
                    )}
                  </Box>
                </Box>
                <Box component="span">{svc.t}</Box>
                <KeyboardArrowRightIcon
                  sx={{
                    ml: "auto",
                    color: displayIdx === idx ? svc.c : "text.secondary",
                    transform: displayIdx === idx ? "translateX(3px)" : "none",
                    transition: "transform .2s, color .2s",
                  }}
                />
              </Box>
            ))}
          </Box>

          <Box
            id="svc-panel"
            role="tabpanel"
            aria-labelledby={`svc-${displayIdx}`}
            key={displayIdx}
            sx={{
              position: { md: "sticky" },
              top: { md: 90 },
              borderRadius: "22px",
              border: "1px solid",
              borderColor: `color-mix(in srgb, ${selectedService.c} 55%, divider)`,
              backgroundColor: "background.default",
              backgroundImage: (theme) =>
                theme.palette.mode === "dark"
                  ? `radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, ${selectedService.c} 26%, transparent), transparent 60%)`
                  : `radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, ${selectedService.c} 12%, transparent), transparent 60%)`,
              padding: { xs: 3, sm: 4, md: 4.75 },
              boxShadow: (theme) =>
                `0 30px 70px -35px ${theme.palette.mode === 'dark' ? selectedService.c : 'transparent'}`,
              transition: "border-color .25s, box-shadow .25s",
              animation: "fade .25s ease",
              "@keyframes fade": {
                from: { opacity: 0, transform: "translateY(6px)" },
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1.75 }}>
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: 3,
                  backgroundColor: `color-mix(in srgb, ${selectedService.c} 16%, transparent)`,
                  color: selectedService.c,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Box
                  component="svg"
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  sx={{ width: 36, height: 36 }}
                >
                  {displayIdx === 0 && (
                    <g>
                      <rect x="10" y="10" width="9" height="9" />
                      <rect x="21" y="10" width="9" height="9" />
                      <rect x="10" y="21" width="9" height="9" />
                      <rect x="21" y="21" width="9" height="9" />
                    </g>
                  )}
                  {displayIdx === 1 && (
                    <g>
                      <circle cx="20" cy="15" r="5" />
                      <path d="M11 30c1.5-5 5-7 9-7s7.5 2 9 7" />
                    </g>
                  )}
                  {displayIdx === 2 && (
                    <path d="M24 11a6 6 0 0 0-7 8l-7 7 4 4 7-7a6 6 0 0 0 8-7l-3 3-1-1-1-3z" />
                  )}
                  {displayIdx === 3 && <path d="M11 29V20M18 29V14M25 29V18M32 29V10" />}
                  {displayIdx === 4 && (
                    <g>
                      <circle cx="12" cy="20" r="3" />
                      <circle cx="28" cy="12" r="3" />
                      <circle cx="28" cy="28" r="3" />
                      <path d="M15 19l10-6M15 21l10 6" />
                    </g>
                  )}
                  {displayIdx === 5 && (
                    <g>
                      <ellipse cx="20" cy="12" rx="9" ry="3.5" />
                      <path d="M11 12v16c0 2 4 3.5 9 3.5s9-1.5 9-3.5V12M11 20c0 2 4 3.5 9 3.5s9-1.5 9-3.5" />
                    </g>
                  )}
                  {displayIdx === 6 && (
                    <g>
                      <path d="M13 27a6 6 0 0 1 1-12 8 8 0 0 1 15 2 5 5 0 0 1-1 10z" />
                      <path d="M20 30v-9M16.5 24.5L20 21l3.5 3.5" />
                    </g>
                  )}
                </Box>
              </Box>
              <Typography variant="h3" sx={{ fontSize: { xs: 22, md: 28 }, mb: 0 }}>
                {selectedService.t}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ fontSize: 17, mb: 3 }}>
              {selectedService.p}
            </Typography>

            <Box
              component="ul"
              sx={{
                listStyle: "none",
                p: 0,
                m: "18px 0 26px",
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))" },
                gap: 1.25,
              }}
            >
              {selectedService.l.map((item) => (
                <Box
                  key={item}
                  component="li"
                  sx={{
                    display: "flex",
                    gap: 1.25,
                    alignItems: "flex-start",
                    padding: "12px 14px",
                    borderRadius: "12px",
                    backgroundColor: `color-mix(in srgb, ${selectedService.c} 9%, transparent)`,
                    fontWeight: 600,
                    fontSize: 15,
                  }}
                >
                  <Box sx={{ color: selectedService.c }}>{tickIcon}</Box>
                  <Box component="span">{item}</Box>
                </Box>
              ))}
            </Box>

            <Button
              variant="contained"
              color="primary"
              onClick={() => handleAskAboutService(selectedService.t)}
              sx={{
                borderRadius: 999,
                px: 3.5,
                minHeight: 52,
                backgroundColor: selectedService.c,
                "&:hover": {
                  backgroundColor: selectedService.c,
                  filter: "brightness(0.92)",
                },
              }}
            >
              Ask about this service
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Services;
