import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import { KineticWordReveal } from "../components/ScrollText";

export default function Projects() {
  const reduceMotion = useReducedMotion();
  const scrollRef = useRef(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock background scroll while modal is open
  useEffect(() => {
    if (!selected) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [selected]);

  const nudgeScroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir * 420,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section id="projects" className="relative z-10 py-24 sm:py-32">
      {/* Heading row */}
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <KineticWordReveal
            text="Projects"
            as="h2"
            className="section-display-heading text-[clamp(3.6rem,9vw,7.4rem)]"
          />
          <KineticWordReveal
            text="Selected Work"
            as="span"
            staggerSpan={0.028}
            className="font-display font-bold text-lg sm:text-2xl uppercase tracking-wider text-steel-400"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => nudgeScroll(-1)}
            aria-label="Scroll projects left"
            className="w-11 h-11 rounded-full border border-ice-300/30 hover:border-ice-300 text-steel-200 hover:text-ice-300 flex items-center justify-center transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => nudgeScroll(1)}
            aria-label="Scroll projects right"
            className="w-11 h-11 rounded-full border border-ice-300/30 hover:border-ice-300 text-steel-200 hover:text-ice-300 flex items-center justify-center transition-colors"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Horizontal Showcase Strip */}
      <div
        ref={scrollRef}
        className="w-full overflow-x-auto no-scrollbar px-5 sm:px-8 lg:px-12 pb-6"
      >
        <div className="flex gap-5 sm:gap-6 w-max">
          {PROJECTS.map((project, idx) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => setSelected(project)}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group text-left w-[82vw] sm:w-[400px] lg:w-[460px] shrink-0 focus-visible:outline-none"
            >
              <div className="relative overflow-hidden bg-navy-900 aspect-[16/10] mb-4 border border-steel-800 group-hover:border-ice-300/50 transition-colors">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-90 group-hover:scale-[1.04] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02050b]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-mono tabular-nums text-ice-200">
                    {project.category} · {project.year}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#02050b]/70 border border-ice-300/40 flex items-center justify-center text-ice-300 group-hover:bg-ice-400 group-hover:text-[#02050b] transition-colors">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </div>

              <h3 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight text-steel-100 group-hover:text-ice-300 transition-colors mb-1.5">
                {project.title}
              </h3>
              <p className="text-sm text-steel-400 line-clamp-2 leading-relaxed">
                {project.desc}
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Case Study Lightbox rendered via Portal above navbar/z-index stacking context */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelected(null)}
                className="fixed inset-0 z-[120] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={selected.title}
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.97 }}
                  transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-3xl max-h-[calc(100vh-2rem)] sm:max-h-[calc(100vh-3rem)] flex flex-col surface-glow-panel bg-[#040a16] rounded-2xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
                >
                  {/* Fixed always-visible close button */}
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close project details"
                    className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-[#02050b]/90 border border-ice-300/50 flex items-center justify-center text-steel-100 hover:bg-ice-400 hover:text-[#02050b] hover:border-ice-300 transition-colors"
                  >
                    <X size={18} />
                  </button>

                  {/* Scrollable inner content ensures buttons and image are never clipped */}
                  <div className="overflow-y-auto flex-1">
                    <div className="relative h-48 sm:h-64 bg-navy-950 overflow-hidden shrink-0">
                      <img
                        src={selected.image}
                        alt={selected.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#040a16] via-[#040a16]/20 to-black/30" />
                    </div>

                    <div className="p-5 sm:p-8 pt-4 sm:pt-6">
                      <p className="text-xs font-mono tabular-nums text-ice-300 mb-2">
                        {selected.category} · {selected.year}
                      </p>
                      <h3 className="font-display font-bold text-3xl sm:text-5xl uppercase tracking-tight text-steel-100 mb-3 leading-[0.92]">
                        {selected.title}
                      </h3>
                      <p className="text-sm sm:text-base text-steel-200 leading-relaxed mb-5">
                        {selected.desc}
                      </p>

                      <div className="grid sm:grid-cols-2 gap-5 py-4 hairline-top hairline-bottom mb-5">
                        <div>
                          <p className="text-xs uppercase tracking-wider text-steel-400 mb-1.5">
                            Architecture
                          </p>
                          <p className="text-sm text-steel-200 leading-relaxed">
                            {selected.architecture}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-wider text-steel-400 mb-1.5">
                            Presentation
                          </p>
                          <p className="text-sm text-steel-200 leading-relaxed">
                            {selected.presentation}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs text-steel-400 mb-6">
                        {selected.tech.join(" · ")}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pb-1">
                        {selected.demo && (
                          <a
                            href={selected.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-2.5 rounded-full bg-ice-400 hover:bg-ice-300 text-[#02050b] font-semibold text-sm inline-flex items-center gap-2 transition-colors"
                          >
                            Live Demo
                            <ArrowUpRight size={16} />
                          </a>
                        )}
                        {selected.github && (
                          <a
                            href={selected.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-2.5 rounded-full border border-ice-300/40 hover:border-ice-300 text-steel-100 text-sm inline-flex items-center gap-2 transition-colors"
                          >
                            <Github size={16} />
                            Source Code
                          </a>
                        )}
                      </div>
                    </div>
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
