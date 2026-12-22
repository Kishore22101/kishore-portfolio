import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useVelocity, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { KineticTextLine } from "../components/ScrollText";

export default function Home() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef(null);

  // Continuous scroll-scrubbed masthead motion (reacts smoothly both down & up)
  const { scrollYProgress, scrollY } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  });

  const scrollVelocity = useVelocity(scrollY);
  const smoothVel = useSpring(scrollVelocity, {
    stiffness: 240,
    damping: 34,
    mass: 0.4,
  });
  const titleSkewX = useTransform(smoothVel, [-2400, 0, 2400], [6, 0, -6]);

  const titleY = useTransform(smooth, [0, 1], [0, -85]);
  const titleScale = useTransform(smooth, [0, 0.75], [1, 1.04]);
  const titleOpacity = useTransform(smooth, [0, 0.65], [1, 0.42]);
  const titleLetterSpacing = useTransform(smooth, [0, 0.8], ["-0.02em", "0.015em"]);

  const introY = useTransform(smooth, [0, 1], [0, -45]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[115vh] flex flex-col justify-between pt-[4.75rem] sm:pt-[5.5rem] pb-16 px-5 sm:px-8 lg:px-12"
    >
      {/* Monumental Edge-to-Edge Masthead with letter-by-letter entrance, hover lift, ice sheen & bidirectional scroll velocity */}
      <motion.div
        style={
          reduceMotion
            ? {}
            : { y: titleY, scale: titleScale, opacity: titleOpacity, skewX: titleSkewX }
        }
        className="w-full text-center pt-1 pb-3 will-change-transform origin-center"
      >
        <motion.h1
          aria-label={`${PROFILE.mastheadLeft} ${PROFILE.mastheadRight}`}
          style={reduceMotion ? {} : { letterSpacing: titleLetterSpacing }}
          className="masthead-title text-[clamp(2.55rem,11.6vw,11rem)] whitespace-nowrap leading-[0.86] inline-flex items-center justify-center gap-x-[0.22em]"
        >
          {[PROFILE.mastheadLeft, PROFILE.mastheadRight].map((word, wIdx) => (
            <span key={word} aria-hidden="true" className="inline-flex">
              {Array.from(word).map((char, cIdx) => {
                const idx = wIdx === 0 ? cIdx : PROFILE.mastheadLeft.length + cIdx;
                return (
                  <motion.span
                    key={`${word}-${cIdx}`}
                    initial={
                      reduceMotion
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: "0.45em", scaleY: 1.24, rotateZ: -4 }
                    }
                    animate={{ opacity: 1, y: "0em", scaleY: 1, rotateZ: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.08 + idx * 0.045,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={
                      reduceMotion
                        ? {}
                        : {
                            y: "-0.07em",
                            scale: 1.08,
                            transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
                          }
                    }
                    className="masthead-letter origin-bottom cursor-default"
                    style={{ animationDelay: `${idx * 0.12}s` }}
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>
          ))}
        </motion.h1>
      </motion.div>

      {/* Mobile open stage keeps the entire halftone portrait clear before text begins */}
      <div aria-hidden="true" className="h-[365px] sm:h-[400px] md:hidden shrink-0" />

      {/* Open central stage lets the interactive ParticlePortrait shine unobstructed */}
      <motion.div
        style={reduceMotion ? {} : { y: introY }}
        className="flex-1 flex flex-col justify-end md:min-h-[46vh] lg:min-h-[58vh] relative z-10 will-change-transform bg-gradient-to-t from-[#02050b] via-[#02050b]/90 to-transparent md:bg-none pt-6 -mx-5 px-5 sm:-mx-8 sm:px-8 md:mx-0 md:px-0 md:pt-0"
      >
        {/* Asymmetric Intro Strip */}
        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 items-end pb-8 sm:pb-12 md:pb-16">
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
        <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end pt-6 sm:pt-8 hairline-top">
          <div className="lg:col-span-8">
            <KineticTextLine delay={0.05}>
              <p className="text-xl sm:text-3xl lg:text-[2.45rem] font-normal tracking-[-0.02em] leading-[1.25] sm:leading-[1.2] text-steel-100 [text-wrap:balance]">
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
