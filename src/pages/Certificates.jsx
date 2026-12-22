import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { CERTIFICATES, PROFILE } from "../data/portfolioData";
import { KineticWordReveal, KineticTextLine } from "../components/ScrollText";

export default function Certificates() {
  const reduceMotion = useReducedMotion();
  const [selectedCert, setSelectedCert] = useState(null);
  const stampRef = useRef(null);

  // Continuous scroll-linked rotation for the KK. circular stamp
  const { scrollYProgress } = useScroll({
    target: stampRef,
    offset: ["start end", "end start"],
  });
  const stampRotate = useTransform(scrollYProgress, [0, 1], [-45, 75]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock background scroll while modal is open
  useEffect(() => {
    if (!selectedCert) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [selectedCert]);

  return (
    <section
      id="certificates"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8">
          <KineticWordReveal
            text="Certificates"
            as="h2"
            className="section-display-heading text-[clamp(3.2rem,8.5vw,7rem)] mb-10"
          />

          <ul className="space-y-1">
            {CERTIFICATES.map((cert, index) => (
              <li key={cert.title}>
                <KineticTextLine delay={Math.min(index * 0.03, 0.24)}>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="group w-full text-left py-2.5 sm:py-3 hairline-bottom flex items-baseline justify-between gap-4 transition-colors hover:border-ice-300/50 focus-visible:outline-none"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 min-w-0">
                      <span className="text-base sm:text-xl font-medium text-steel-100 group-hover:text-ice-300 transition-colors">
                        {cert.title}
                      </span>
                      <span className="text-xs sm:text-sm text-steel-400">
                        {cert.org}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs sm:text-sm text-steel-400 font-mono tabular-nums">
                        {cert.date}
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="text-steel-500 group-hover:text-ice-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </div>
                  </button>
                </KineticTextLine>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Signature scroll-rotating circular monogram mark */}
        <div
          ref={stampRef}
          className="lg:col-span-4 flex flex-col lg:items-end justify-between lg:pt-28 gap-8"
        >
          <motion.a
            href="#contact"
            aria-label="Scroll to contact section"
            style={reduceMotion ? {} : { rotate: stampRotate }}
            whileHover={reduceMotion ? {} : { scale: 1.07 }}
            whileTap={{ scale: 0.96 }}
            className="group relative w-32 h-32 sm:w-40 sm:h-40 rounded-full border-2 border-steel-100/80 hover:border-ice-300 flex items-center justify-center transition-colors duration-300 will-change-transform"
          >
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-ice-300/30 flex items-center justify-center">
              <span className="font-display font-extrabold text-4xl sm:text-5xl tracking-tighter text-steel-100 group-hover:text-ice-300 transition-colors">
                {PROFILE.shortName}.
              </span>
            </div>
          </motion.a>

          <KineticTextLine delay={0.1}>
            <p className="text-sm text-steel-400 max-w-xs lg:text-right leading-relaxed">
              Ten verified credentials spanning full-stack web engineering, cloud computing, machine learning foundations, Java, and computer applications.
            </p>
          </KineticTextLine>
        </div>
      </div>

      {/* Certificate Detail Modal rendered via Portal above navbar/z-index stacking context */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedCert && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedCert(null)}
                className="fixed inset-0 z-[120] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={selectedCert.title}
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-lg max-h-[calc(100vh-2rem)] overflow-y-auto surface-glow-panel bg-[#040a16] rounded-2xl p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
                >
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="text-xs text-steel-400 flex items-center gap-2 font-mono tabular-nums">
                      <span className="text-ice-300">{selectedCert.org}</span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedCert.date}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCert(null)}
                      aria-label="Close certificate details"
                      className="w-9 h-9 rounded-full border border-ice-300/50 bg-[#02050b]/90 flex items-center justify-center text-steel-200 hover:bg-ice-400 hover:text-[#02050b] hover:border-ice-300 transition-colors shrink-0"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <h3 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight text-steel-100 mb-4 leading-[0.95]">
                    {selectedCert.title}
                  </h3>

                  <p className="text-steel-300 text-base leading-relaxed mb-8">
                    {selectedCert.desc}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={selectedCert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-full bg-ice-400 hover:bg-ice-300 text-[#02050b] font-semibold text-sm inline-flex items-center gap-2 transition-colors"
                    >
                      View Credential
                      <ArrowUpRight size={15} />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedCert(null)}
                      className="px-5 py-2.5 rounded-full border border-steel-700 hover:border-ice-300/40 text-steel-300 text-sm transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
