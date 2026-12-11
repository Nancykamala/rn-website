import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { designTokens } from "../theme/theme";
import { process as processContent } from "../content/siteContent";

const Process = () => {
  return (
    <Box
      component="section"
      id="process"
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
        <Typography variant="h2" sx={{ mb: 4.5 }}>
          {processContent.h2}
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))" },
            gap: 0,
            borderTop: "2px solid",
            borderColor: "divider",
          }}
        >
          {processContent.steps.map((step, idx) => (
            <Box
              key={step.title}
              sx={{
                padding: "22px 20px 0 0",
                position: "relative",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: -8,
                  left: 0,
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  backgroundColor: "background.default",
                  border: "3px solid",
                  borderColor: idx === processContent.steps.length - 1 ? "primary.main" : "secondary.main",
                },
              }}
            >
              <Typography variant="h3" sx={{ fontSize: 19, mb: 1 }}>
                {step.title}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: 15.5, color: "text.secondary" }}>
                {step.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Process;
