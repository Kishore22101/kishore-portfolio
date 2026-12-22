import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Certificates", href: "#certificates" },
  { name: "Internships", href: "#internship" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => ({
      name: l.name,
      el: document.querySelector(l.href),
    }));

    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 60);
        let current = "";
        for (const s of sections) {
          if (s.el && y + 220 >= s.el.offsetTop) {
            current = s.name;
          }
        }
        setActive(current);
        rafId = null;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#02050b]/85 backdrop-blur-md border-b border-ice-300/15"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line wordmark */}
          <a
            href="#home"
            className="group relative font-display font-extrabold text-xl tracking-wide uppercase text-steel-100 hover:text-ice-300 hover:tracking-wider transition-all duration-300 whitespace-nowrap shrink-0"
          >
            Kishore Kumar
            <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-ice-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-steel-300"
          >
            {NAV_LINKS.map((link) => {
              const isActive = active === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? "text-ice-300" : "hover:text-steel-100"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-px bg-ice-400 transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href={PROFILE.resumePath}
              download
              className="px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-steel-100 border border-ice-300/45 hover:border-ice-300 hover:bg-ice-400/10 rounded-full transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
            >
              <Download size={13} />
              Resume
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-full border border-ice-300/30 text-steel-100 hover:border-ice-300 transition-colors shrink-0"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm md:hidden"
            />
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 w-[82vw] max-w-[320px] z-[70] bg-[#040a16] border-l border-ice-300/15 flex flex-col justify-between p-6 md:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-6 hairline-bottom">
                  <span className="font-display font-extrabold text-xl uppercase tracking-wide text-ice-300">
                    Kishore Kumar
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-10 h-10 flex items-center justify-center rounded-full border border-ice-300/25 text-steel-100"
                  >
                    <X size={18} />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col space-y-2" aria-label="Mobile navigation">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="font-display font-bold text-3xl uppercase tracking-tight text-steel-100 hover:text-ice-300 py-2 transition-colors"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 hairline-top space-y-4">
                <a
                  href={PROFILE.resumePath}
                  download
                  onClick={() => setMenuOpen(false)}
                  className="w-full py-3 px-5 rounded-full bg-ice-400 text-[#02050b] font-semibold text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2"
                >
                  <Download size={16} />
                  Download Resume
                </a>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-steel-300">
                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:text-ice-300">
                    GitHub
                  </a>
                  <span aria-hidden="true" className="text-steel-500">·</span>
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ice-300">
                    LinkedIn
                  </a>
                  <span aria-hidden="true" className="text-steel-500">·</span>
                  <a href={PROFILE.instagramPersonal} target="_blank" rel="noopener noreferrer" className="hover:text-ice-300">
                    Instagram
                  </a>
                  <span aria-hidden="true" className="text-steel-500">·</span>
                  <a href={PROFILE.instagramDrawing} target="_blank" rel="noopener noreferrer" className="hover:text-ice-300">
                    Drawings
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
