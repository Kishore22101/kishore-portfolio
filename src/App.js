import React, { useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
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
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  return (
    <div className="ambient-deep-glow min-h-screen text-steel-100 font-sans relative overflow-x-clip">
      {/* Subtle 2px scroll-progress hairline synced smoothly for scroll down & up */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-ice-600 via-ice-300 to-ice-200 shadow-[0_0_12px_rgba(95,209,219,0.55)] pointer-events-none"
      />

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
