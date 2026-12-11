import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import { designTokens } from "../theme/theme";
import { whoWeHelp } from "../content/siteContent";

const WhoWeHelp = () => {
  return (
    <Box
      component="section"
      id="who"
      sx={{
        paddingTop: { xs: 8, md: 12 },
        paddingBottom: { xs: 8, md: 12 },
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
        <Typography variant="h2" sx={{ mb: 4 }}>
          {whoWeHelp.h2}
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))" },
            gap: 2.25,
          }}
        >
          {whoWeHelp.cards.map((card) => (
            <Paper
              key={card.title}
              elevation={0}
              sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "14px",
                padding: { xs: 3, md: 3.5 },
                backgroundColor: "background.paper",
                height: "100%",
              }}
            >
              <Typography
                variant="subtitle2"
                sx={{
                  color: (theme: any) => theme.palette.primary.main,
                  fontWeight: 700,
                  fontSize: 15,
                  mb: 1,
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                }}
              >
                {card.size}
              </Typography>
              <Typography variant="h3" sx={{ mb: 1.5 }}>
                {card.title}
              </Typography>
              <Typography variant="body1" sx={{ color: "text.secondary", mb: 2 }}>
                {card.description}
              </Typography>
              <Box
                component="ul"
                sx={{
                  pl: 2.25,
                  m: 0,
                  "& li": {
                    mb: 1,
                    fontSize: 15.5,
                    fontWeight: 500,
                    color: "text.primary",
                  },
                }}
              >
                {card.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </Box>
            </Paper>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default WhoWeHelp;
