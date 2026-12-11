import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { designTokens } from "../theme/theme";
import { footer } from "../content/siteContent";

const Footer = () => {

  return (
    <Box
      component="footer"
      sx={{
        py: 4.5,
        borderTop: "1px solid",
        borderColor: "divider",
        backgroundColor: "background.default",
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: designTokens.maxWidth,
          paddingLeft: `${designTokens.sidePadding}px`,
          paddingRight: `${designTokens.sidePadding}px`,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 1.4, sm: 2 },
          }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: 14,
              color: "text.secondary",
              fontWeight: 500,
              textAlign: { xs: "center", sm: "left" },
            }}
          >
            {footer.copyright}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              fontSize: 13.5,
              color: "text.secondary",
              fontWeight: 500,
              opacity: 0.95,
            }}
          >
            {footer.tagline}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
