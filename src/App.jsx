import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./theme";
import Navbar from "./components/navbar";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/contact";
import Footer from "./components/Footer";

function App() {
  return (
    <ThemeProvider theme={theme} defaultMode="system">
      <CssBaseline />
      <Navbar />

      <main>
        <Home />
        <About />
        <Projects />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </ThemeProvider>
  );
}

export default App;