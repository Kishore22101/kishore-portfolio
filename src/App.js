import React, { useEffect } from "react";
import ParticlePortrait from "./components/ParticlePortrait.jsx";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Certificates from "./pages/Certificates.jsx";
import Internship from "./pages/Internship.jsx";
import About from "./pages/About.jsx";
import Projects from "./pages/Projects.jsx";
import Contact from "./pages/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import { PROFILE } from "./data/portfolioData.js";

function App() {
  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  return (
    <div className="ambient-deep-glow min-h-screen text-steel-100 font-sans relative overflow-x-clip">
      {/* Interactive fixed pixel-sampled Particle Portrait of Kishore Kumar */}
      <ParticlePortrait src={PROFILE.portraitPath} />

      {/* Subtle top-to-bottom readability scrim once scrolling past hero */}
      <Navbar />

      <main className="relative z-10">
        <Home />
        <About />
        <Certificates />
        <Internship />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
