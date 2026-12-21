import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { INTERNSHIPS, GALLERY_IMAGES } from "../data/portfolioData";
import { KineticHeading, KineticTextLine, ScrollParallaxFrame } from "../components/ScrollText";

export default function Internship() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(3);
  const active = INTERNSHIPS[activeIndex];

  return (
    <section
      id="internship"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="w-full max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Staggered dark-blue editorial media collage with multi-depth scroll parallax */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-5 items-start">
            <ScrollParallaxFrame offsetY={34} className="col-span-7">
              <div className="overflow-hidden bg-navy-900">
                <img
                  src={GALLERY_IMAGES.java}
                  alt="Minimalist dark blue glass architecture symbolizing Java backend engineering"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover opacity-90 hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </ScrollParallaxFrame>

            <ScrollParallaxFrame offsetY={58} className="col-span-5 mt-8 sm:mt-14">
              <div className="overflow-hidden bg-navy-900">
                <img
                  src={GALLERY_IMAGES.workspace}
                  alt="Minimalist dark laptop workspace illuminated by light-blue display glow"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[3/4] object-cover opacity-90 hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </ScrollParallaxFrame>

            <ScrollParallaxFrame offsetY={22} className="col-span-8 col-start-2 -mt-6 sm:-mt-10">
              <div className="overflow-hidden bg-navy-900">
                <img
                  src={GALLERY_IMAGES.aiWave}
                  alt="Abstract glowing light-blue topographic particle mesh representing AI and data science"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/10] object-cover opacity-95 hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </ScrollParallaxFrame>
          </div>

          {/* Right: Monumental INTERNSHIPS heading with kinetic scroll wipe */}
          <div className="lg:col-span-5 flex flex-col">
            <KineticHeading
              as="h2"
              drift={38}
              className="section-display-heading text-[clamp(3.2rem,8vw,6.5rem)] mb-8"
            >
              Internships
            </KineticHeading>

            <div className="space-y-1 mb-10" role="tablist" aria-label="Internship organizations">
              {INTERNSHIPS.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <KineticTextLine key={item.company} delay={idx * 0.04}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`w-full text-left py-2.5 flex items-baseline justify-between gap-4 hairline-bottom transition-colors ${
                        isSelected
                          ? "text-ice-300 border-ice-300/60"
                          : "text-steel-200 hover:text-steel-100"
                      }`}
                    >
                      <span className="text-lg sm:text-xl font-medium">
                        {item.company}
                      </span>
                      <span className="text-xs font-mono tabular-nums text-steel-400 shrink-0">
                        {item.duration}
                      </span>
                    </button>
                  </KineticTextLine>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.company}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="surface-glow-panel p-6 rounded-xl"
              >
                <p className="text-xs text-ice-300 font-medium mb-1">
                  {active.role}
                </p>
                <p className="text-xs font-mono tabular-nums text-steel-400 mb-4">
                  {active.company} · {active.duration}
                </p>
                <p className="text-sm sm:text-base text-steel-200 leading-relaxed mb-4">
                  {active.desc}
                </p>

                {active.highlights && (
                  <ul className="space-y-1.5 text-sm text-steel-300 mb-4 list-disc list-inside">
                    {active.highlights.map((h) => (
                      <li key={h} className="leading-snug">
                        {h}
                      </li>
                    ))}
                  </ul>
                )}

                <p className="text-xs text-steel-400 pt-3 hairline-top">
                  {active.tech.join(" · ")}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
