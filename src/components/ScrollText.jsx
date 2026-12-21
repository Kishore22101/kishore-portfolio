import React, { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useReducedMotion,
} from "framer-motion";

/**
 * Reliable scroll-triggered + scroll-reactive monumental heading.
 *
 * Unlike pure viewport-center scroll scrubs that can leave text stuck half-hidden
 * near the bottom of the page, this triggers a crisp left-to-right shutter wipe
 * as soon as the heading enters view (with a generous fallback so no text is ever
 * missing), while adding subtle continuous scroll-linked horizontal drift at
 * full opacity so scrolling up and down feels alive and fluid.
 */
export function KineticHeading({
  children,
  as: Tag = "h2",
  className = "",
  drift = 20,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.01 });
  const [revealed, setRevealed] = useState(false);

  // Continuous subtle drift while scrolling past (never hides text!)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.3,
  });
  const parallaxX = useTransform(smooth, [0, 1], [drift, -drift * 0.4]);

  useEffect(() => {
    if (isInView) setRevealed(true);
  }, [isInView]);

  // Safety fallback: guarantee text can never remain permanently hidden
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) {
        setRevealed(true);
      }
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  if (reduceMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <div ref={ref} className="relative">
      <motion.div
        style={{ x: parallaxX }}
        className="will-change-transform"
      >
        <motion.div
          initial={{
            clipPath: "inset(-12% 100% -18% -4%)",
            y: 22,
            skewX: -6,
            opacity: 0.25,
          }}
          animate={
            revealed
              ? {
                  clipPath: "inset(-12% -6% -18% -4%)",
                  y: 0,
                  skewX: 0,
                  opacity: 1,
                }
              : {
                  clipPath: "inset(-12% 100% -18% -4%)",
                  y: 22,
                  skewX: -6,
                  opacity: 0.25,
                }
          }
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="origin-left will-change-transform"
        >
          <Tag className={className}>{children}</Tag>
        </motion.div>
      </motion.div>
    </div>
  );
}

/**
 * Character-by-character baseline stretch reveal for monumental display words
 * (About Me, Certificates, Projects, GitHub, LinkedIn, Email Me).
 * Uses generous vertical & horizontal padding so zero descenders or edges clip,
 * and triggers cleanly on entry so bottom-of-page words are always 100% visible.
 */
export function KineticWordReveal({
  text,
  as: Tag = "span",
  className = "",
  staggerSpan = 0.035,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.01 });
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (isInView) setRevealed(true);
  }, [isInView]);

  // Safety fallback for fast jumps / bottom-of-page anchor links
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) {
        setRevealed(true);
      }
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  if (reduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  const chars = Array.from(text);

  return (
    <Tag
      ref={ref}
      className={`inline-block pb-[0.06em] pr-[0.04em] align-top ${className}`}
      aria-label={text}
    >
      <span aria-hidden="true" className="inline-flex flex-wrap">
        {chars.map((char, idx) => (
          <motion.span
            key={`${char}-${idx}`}
            initial={{ y: "0.65em", opacity: 0.12, scaleY: 1.18 }}
            animate={
              revealed
                ? { y: "0em", opacity: 1, scaleY: 1 }
                : { y: "0.65em", opacity: 0.12, scaleY: 1.18 }
            }
            transition={{
              duration: 0.56,
              delay: Math.min(idx * staggerSpan, 0.36),
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block will-change-transform origin-bottom"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    </Tag>
  );
}

/**
 * Clean upward reveal for paragraphs, kickers, and list rows.
 * Never clips tall multi-line text or borders, and always settles at opacity 1.
 */
export function KineticTextLine({
  children,
  className = "",
  delay = 0,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.01 });
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (isInView) setRevealed(true);
  }, [isInView]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) {
        setRevealed(true);
      }
    }, 950);
    return () => clearTimeout(timer);
  }, []);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ y: 20, opacity: 0.15 }}
      animate={revealed ? { y: 0, opacity: 1 } : { y: 20, opacity: 0.15 }}
      transition={{
        duration: 0.52,
        delay: Math.min(delay, 0.28),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle continuous scroll-driven parallax container for editorial media frames.
 */
export function ScrollParallaxFrame({
  children,
  className = "",
  offsetY = 30,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offsetY, -offsetY]);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
