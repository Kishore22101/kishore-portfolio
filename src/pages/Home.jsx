import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { KineticTextLine } from "../components/ScrollText";

export default function Home() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef(null);

  // Continuous scroll-scrubbed masthead motion mirroring LOVELY&FRIENDLY in video
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  });

  const titleY = useTransform(smooth, [0, 1], [0, -85]);
  const titleScale = useTransform(smooth, [0, 0.75], [1, 1.04]);
  const titleOpacity = useTransform(smooth, [0, 0.65], [1, 0.42]);
  const titleLetterSpacing = useTransform(smooth, [0, 0.8], ["-0.02em", "0.015em"]);

  const introY = useTransform(smooth, [0, 1], [0, -45]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[115vh] flex flex-col justify-between pt-20 sm:pt-24 pb-16 px-5 sm:px-8 lg:px-12"
    >
      {/* Monumental Edge-to-Edge Masthead with continuous scroll-scrubbed scale & tracking */}
      <motion.div
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        style={
          reduceMotion
            ? {}
            : { y: titleY, scale: titleScale, opacity: titleOpacity }
        }
        className="w-full text-center pt-2 pb-4 will-change-transform origin-center"
      >
        <motion.h1
          style={reduceMotion ? {} : { letterSpacing: titleLetterSpacing }}
          className="masthead-title text-[clamp(3.2rem,14.2vw,13.8rem)] whitespace-nowrap leading-[0.86]"
        >
          {PROFILE.mastheadLeft} {PROFILE.mastheadRight}
        </motion.h1>
      </motion.div>

      {/* Open central stage lets the interactive ParticlePortrait shine unobstructed */}
      <motion.div
        style={reduceMotion ? {} : { y: introY }}
        className="flex-1 flex flex-col justify-end min-h-[46vh] sm:min-h-[54vh] lg:min-h-[58vh] relative z-10 will-change-transform"
      >
        {/* Asymmetric Intro Strip */}
        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-end pb-12 sm:pb-16">
          <div className="md:col-span-4 lg:col-span-4">
            <KineticTextLine delay={0.12}>
              <p className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.6rem] leading-[0.95] uppercase tracking-tight text-steel-100">
                Hello
              </p>
            </KineticTextLine>
            <KineticTextLine delay={0.2}>
              <p className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.6rem] leading-[0.95] uppercase tracking-tight text-steel-100">
                I&apos;m {PROFILE.name}
              </p>
            </KineticTextLine>
          </div>

          <div className="md:col-span-4 lg:col-span-4 md:col-start-9 lg:col-start-9 md:text-right space-y-1 text-sm sm:text-base text-steel-200 leading-snug">
            {PROFILE.roles.map((role, i) => (
              <KineticTextLine key={role} delay={0.18 + i * 0.06}>
                <p>{role}</p>
              </KineticTextLine>
            ))}
          </div>
        </div>

        {/* Lead Narrative + Primary Actions */}
        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-8 hairline-top">
          <div className="lg:col-span-8">
            <KineticTextLine delay={0.05}>
              <p className="text-2xl sm:text-3xl lg:text-[2.45rem] font-normal tracking-[-0.02em] leading-[1.2] text-steel-100 [text-wrap:balance]">
                {PROFILE.leadStatement}
              </p>
            </KineticTextLine>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3 sm:gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-ice-400 hover:bg-ice-300 text-[#02050b] font-semibold text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              View Work
              <ArrowDownRight size={16} />
            </a>
            <a
              href={PROFILE.resumePath}
              download
              className="px-6 py-3 rounded-full border border-ice-300/40 hover:border-ice-300 text-steel-100 hover:text-ice-200 font-medium text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Download size={15} />
              Resume
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
