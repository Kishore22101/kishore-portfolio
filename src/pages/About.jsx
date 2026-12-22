import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  PROFILE,
  EDUCATION,
  PROFILE_DETAILS,
  SKILLS_COLUMN_A,
  SKILLS_COLUMN_B,
  FOCUS_AREAS,
  ENGINEERING_WORKFLOWS,
} from "../data/portfolioData";
import { KineticHeading, KineticWordReveal, KineticTextLine } from "../components/ScrollText";

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="w-full max-w-[1440px] mx-auto space-y-24 sm:space-y-32">
        {/* Band 1: About Me */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-8 hairline-top">
          <div className="lg:col-span-5">
            <KineticTextLine>
              <p className="text-xs uppercase tracking-[0.16em] text-ice-300 mb-3">
                Professional Overview
              </p>
            </KineticTextLine>
            <KineticWordReveal
              text="About Me"
              as="h2"
              className="section-display-heading text-[clamp(3.2rem,8vw,6.4rem)] mb-8"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 pt-6 hairline-top">
              {PROFILE_DETAILS.map((item, idx) => (
                <KineticTextLine key={item.label} delay={idx * 0.06} className="pb-4 hairline-bottom">
                  <p className="text-xs uppercase tracking-wider text-steel-400 mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm sm:text-base text-steel-100 leading-snug">
                    {item.value}
                  </p>
                </KineticTextLine>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 space-y-6 lg:pt-10">
            {PROFILE.bioParagraphs.map((paragraph, idx) => (
              <KineticTextLine key={idx} delay={idx * 0.08}>
                <p
                  className={
                    idx === 0
                      ? "text-xl sm:text-2xl text-steel-100 leading-snug"
                      : "text-base sm:text-lg text-steel-300 leading-relaxed"
                  }
                >
                  {paragraph}
                </p>
              </KineticTextLine>
            ))}

            {/* Dedicated Education Block */}
            <div className="pt-10 mt-10 hairline-top">
              <KineticHeading
                as="h3"
                drift={24}
                className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight text-ice-300 mb-6"
              >
                Education
              </KineticHeading>

              <div className="space-y-6">
                {EDUCATION.map((edu, idx) => (
                  <motion.div
                    key={edu.degree}
                    initial={reduceMotion ? { opacity: 1 } : { opacity: 0.2, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.01 }}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="surface-glow-panel rounded-xl p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <h4 className="text-lg sm:text-xl font-semibold text-steel-100">
                        {edu.degree}
                      </h4>
                      <span className="text-xs font-mono tabular-nums text-ice-300">
                        {edu.stage}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-ice-200/85 mb-2">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-steel-300 leading-relaxed">
                      {edu.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Band 2: Core Stack (mirrors INDUSTRIES 2-column wipe) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-12 hairline-top">
          <div className="lg:col-span-6 lg:col-start-3">
            <KineticHeading
              as="h2"
              drift={40}
              className="section-display-heading text-[clamp(3rem,7.5vw,6.2rem)]"
            >
              Core Stack
            </KineticHeading>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-x-8 gap-y-2 text-base sm:text-lg text-steel-200 pt-2">
            <ul className="space-y-2">
              {SKILLS_COLUMN_A.map((skill, idx) => (
                <li key={skill}>
                  <KineticTextLine delay={idx * 0.04}>
                    <span className="inline-block hover:text-ice-300 transition-colors cursor-default">
                      {skill}
                    </span>
                  </KineticTextLine>
                </li>
              ))}
            </ul>
            <ul className="space-y-2">
              {SKILLS_COLUMN_B.map((skill, idx) => (
                <li key={skill}>
                  <KineticTextLine delay={idx * 0.04 + 0.08}>
                    <span className="inline-block hover:text-ice-300 transition-colors cursor-default">
                      {skill}
                    </span>
                  </KineticTextLine>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Band 3: Focused On + Builds With (mirrors FOCUS_ & AI-DRIVEN PIPELI_ scroll wipe) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 pt-12 hairline-top">
          <div className="lg:col-span-4 flex flex-col">
            <KineticHeading
              as="h2"
              drift={-32}
              className="section-display-heading text-[clamp(2.8rem,6.2vw,5rem)] mb-8"
            >
              Focused On
            </KineticHeading>
            <ul className="space-y-2 text-base sm:text-lg text-steel-200">
              {FOCUS_AREAS.map((area, idx) => (
                <li key={area}>
                  <KineticTextLine delay={idx * 0.05}>
                    <span className="inline-block hover:text-ice-300 transition-colors cursor-default">
                      {area}
                    </span>
                  </KineticTextLine>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 flex flex-col">
            <h2 className="section-display-heading text-[clamp(2.8rem,6.8vw,5.4rem)] leading-[0.88] mb-8">
              <KineticWordReveal text="Builds With" as="span" staggerSpan={0.03} />
              <br />
              <KineticWordReveal
                text="Modern Pipelines"
                as="span"
                staggerSpan={0.028}
                className="ice-glow-text"
              />
            </h2>

            <ul className="space-y-2 text-base sm:text-lg text-steel-200">
              {ENGINEERING_WORKFLOWS.map((flow, idx) => (
                <li key={flow}>
                  <KineticTextLine delay={idx * 0.05}>
                    <span className="inline-block hover:text-ice-300 transition-colors cursor-default">
                      {flow}
                    </span>
                  </KineticTextLine>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
