import Box from "@mui/material/Box";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhoWeHelp from "./components/WhoWeHelp";
import Services from "./components/Services";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <Box
      sx={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "background.default",
        color: "text.primary",
      }}
    >
      <Navbar />
      <Box component="main" sx={{ flex: 1 }}>
        <Hero />
        <Services />
        <WhoWeHelp />
        <Process />
        <Contact />
      </Box>
      <Footer />
    </Box>
  );
}

export default App;
