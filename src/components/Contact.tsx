import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { designTokens } from "../theme/theme";
import { contact } from "../content/siteContent";

const Contact = () => {
  const [formState, setFormState] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    size: "1-10 staff",
    needs: [] as string[],
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Read URL parameters on mount to pre-check services
  useEffect(() => {
    const updateServicesFromUrl = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const serviceParams = urlParams.getAll('service');
      
      console.log('URL search params:', window.location.search);
      console.log('Service params from URL:', serviceParams);
      
      // Filter to only include valid services from the options
      const validServices = serviceParams.filter(s => 
        contact.form.servicesOptions.includes(s)
      );
      
      console.log('Valid services:', validServices);
      console.log('Form options:', contact.form.servicesOptions);
      
      if (validServices.length > 0) {
        setFormState(prev => ({
          ...prev,
          needs: [...new Set([...prev.needs, ...validServices])] // Combine with existing, remove duplicates
        }));
      }
    };

    // Run on mount
    updateServicesFromUrl();

    // Run again after a short delay to catch URL changes from smooth scroll
    const timeoutId = setTimeout(() => {
      updateServicesFromUrl();
    }, 500);

    // Use IntersectionObserver to detect when contact section comes into view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            updateServicesFromUrl();
          }
        });
      },
      { threshold: 0.1 }
    );

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      observer.observe(contactSection);
    }

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);

  // Update URL when form state changes (sync checkboxes with URL)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.delete('service');
    
    formState.needs.forEach(need => {
      urlParams.append('service', need);
    });
    
    const newUrl = `${window.location.pathname}?${urlParams.toString()}${window.location.hash}`;
    window.history.replaceState({}, '', newUrl);
  }, [formState.needs]);

  const handleNeedChange = (need: string) => {
    setFormState((prev) => ({
      ...prev,
      needs: prev.needs.includes(need)
        ? prev.needs.filter((n) => n !== need)
        : [...prev.needs, need],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      setError("Please enter your name and a valid email address.");
      return;
    }

    const body = [
      "Name: " + formState.name,
      "Company: " + formState.company,
      "Email: " + formState.email,
      "Phone: " + formState.phone,
      "Size: " + formState.size,
      "Interested in: " + (formState.needs.join(", ") || "Not specified"),
      "",
      formState.message,
    ].join("\n");

    const mailto = `mailto:${contact.email}?subject=${encodeURIComponent("Free consultation request: " + formState.name)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSubmitted(true);
    setError("");
  };

  return (
    <Box
      component="section"
      id="contact"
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
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) minmax(0, 1.1fr)" },
            gap: { xs: 4, md: 7 },
            alignItems: "start",
          }}
        >
          <Box>
            <Typography variant="h2" sx={{ mb: 2 }}>
              {contact.h2}
            </Typography>
            <Typography variant="body1" sx={{ fontSize: 17, color: "text.secondary", mb: 3 }}>
              {contact.lead}
            </Typography>
            <Box
              component="ul"
              sx={{
                listStyle: "none",
                p: 0,
                m: "24px 0 0",
                "& li": {
                  padding: "14px 0",
                  borderBottom: "1px solid",
                  borderColor: "divider",
                },
              }}
            >
              <li>
                <Typography component="span" sx={{ display: "block", fontSize: 14, color: "text.secondary" }}>
                  Email
                </Typography>
                <Typography component="b" sx={{ fontSize: 17, fontWeight: 700 }}>
                  {contact.email}
                </Typography>
              </li>
              <li>
                <Typography component="span" sx={{ display: "block", fontSize: 14, color: "text.secondary" }}>
                  Phone
                </Typography>
                <Typography component="b" sx={{ fontSize: 17, fontWeight: 700 }}>
                  {contact.phone}
                </Typography>
              </li>
              <li>
                <Typography component="span" sx={{ display: "block", fontSize: 14, color: "text.secondary" }}>
                  Location
                </Typography>
                <Typography component="b" sx={{ fontSize: 17, fontWeight: 700 }}>
                  {contact.location}
                </Typography>
                <Typography component="span" sx={{ display: "inline", color: "text.secondary" }}>
                  {" "}· serving clients across Canada remotely
                </Typography>
              </li>
            </Box>
          </Box>

          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{
              backgroundColor: "background.paper",
              border: "1px solid",
              borderColor: "divider",
              borderRadius: "16px",
              padding: { xs: 2.5, sm: 3, md: 4 },
              display: "grid",
              gap: 2,
            }}
          >
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
              <TextField
                label="Name"
                required
                fullWidth
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                variant="outlined"
              />
              <TextField
                label="Company"
                fullWidth
                value={formState.company}
                onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                variant="outlined"
              />
            </Box>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
              <TextField
                label="Email"
                type="email"
                required
                fullWidth
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                variant="outlined"
              />
              <TextField
                label="Phone"
                type="tel"
                fullWidth
                value={formState.phone}
                onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                variant="outlined"
              />
            </Box>

            <FormControl fullWidth>
              <InputLabel id="size-label">Company size</InputLabel>
              <Select
                labelId="size-label"
                value={formState.size}
                label="Company size"
                onChange={(e) => setFormState({ ...formState, size: e.target.value })}
              >
                <MenuItem value="1-10 staff">1-10 staff</MenuItem>
                <MenuItem value="11-50 staff">11-50 staff</MenuItem>
                <MenuItem value="51-200 staff">51-200 staff</MenuItem>
                <MenuItem value="201-500 staff">201-500 staff</MenuItem>
                <MenuItem value="500+ staff">500+ staff</MenuItem>
              </Select>
            </FormControl>

            <Box sx={{ display: "grid", gap: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: 600, fontSize: 14 }}>
                What can we help with?
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {contact.form.servicesOptions.map((opt) => (
                  <Box
                    key={opt}
                    component="label"
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 1,
                      border: "1px solid",
                      borderColor: formState.needs.includes(opt) ? "primary.main" : "divider",
                      borderRadius: 999,
                      padding: "8px 14px",
                      minHeight: 44,
                      fontWeight: 600,
                      cursor: "pointer",
                      backgroundColor: formState.needs.includes(opt)
                        ? (theme) => `color-mix(in srgb, ${theme.palette.primary.main} 12%, transparent)`
                        : "transparent",
                    }}
                  >
                    <Checkbox
                      size="small"
                      checked={formState.needs.includes(opt)}
                      onChange={() => handleNeedChange(opt)}
                      sx={{ p: 0, color: "divider", "&.Mui-checked": { color: "primary.main" } }}
                    />
                    <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{opt}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            <TextField
              label="Anything else we should know?"
              multiline
              rows={4}
              fullWidth
              placeholder="e.g. We're moving from Google Workspace and have 35 users."
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              endIcon={<ArrowForwardIcon />}
              sx={{
                borderRadius: 999,
                px: 3.25,
                minHeight: 52,
              }}
            >
              Request my free consult
            </Button>

            {error && (
              <Typography color="error" sx={{ fontSize: 14, mt: 1 }}>
                {error}
              </Typography>
            )}

            {submitted && (
              <Box
                sx={{
                  border: "1px solid",
                  borderColor: "success.main",
                  borderRadius: "12px",
                  padding: 2,
                  backgroundColor: (theme) => `color-mix(in srgb, ${theme.palette.success.main} 10%, transparent)`,
                  mt: 2,
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  Thanks, {formState.name}. Your request is ready to send. If your email app did not open, email the details to {contact.email}.
                </Typography>
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Contact;
