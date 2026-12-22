import React, { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
  useReducedMotion,
} from "framer-motion";

/**
 * Shared lightweight scroll-direction tracker.
 * Tracks whether the user is actively scrolling "down" or "up"
 * without causing React re-renders on every pixel.
 */
let currentScrollDir = "down";
let lastScrollPos = typeof window !== "undefined" ? window.scrollY : 0;
let scrollListenerAttached = false;

function ensureScrollDirectionListener() {
  if (scrollListenerAttached || typeof window === "undefined") return;
  scrollListenerAttached = true;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (Math.abs(y - lastScrollPos) > 1) {
        currentScrollDir = y > lastScrollPos ? "down" : "up";
        lastScrollPos = y;
      }
    },
    { passive: true }
  );
}

/**
 * Bidirectional viewport observer:
 * Replays smoothly on BOTH scroll down and scroll up while guaranteeing
 * that any element inside the viewport settles cleanly at opacity: 1.
 */
function useBidirectionalInView(ref, rootMargin = "40px 0px 40px 0px") {
  const [state, setState] = useState({ inView: true, dir: "down" });

  useEffect(() => {
    ensureScrollDirectionListener();
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setState({ inView: true, dir: "down" });
      return undefined;
    }

    const rect = el.getBoundingClientRect();
    const initiallyVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (initiallyVisible) {
      setState({ inView: true, dir: "down" });
    } else {
      setState({ inView: false, dir: rect.top >= window.innerHeight ? "down" : "up" });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState({ inView: true, dir: currentScrollDir });
          } else {
            const exitDir = entry.boundingClientRect.top < 0 ? "up" : "down";
            setState({ inView: false, dir: exitDir });
          }
        }
      },
      { threshold: 0, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return state;
}

/**
 * Shared scroll-velocity skew & vertical micro-shift hook.
 * Reacts oppositely when scrolling down vs scrolling back up,
 * and decays cleanly to 0 the instant scrolling pauses.
 */
function useVelocitySkew(strength = 1) {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVel = useSpring(velocity, {
    stiffness: 260,
    damping: 36,
    mass: 0.4,
  });

  const skewX = useTransform(smoothVel, [-2400, 0, 2400], [5 * strength, 0, -5 * strength]);
  const velY = useTransform(smoothVel, [-2400, 0, 2400], [9 * strength, 0, -9 * strength]);

  return { skewX, velY };
}

/**
 * Letter-by-letter bidirectional kinetic wave animation (the exact animation
 * on Certificates, GitHub, LinkedIn, Email Me — now unified across ALL headings!).
 *
 * - Scroll DOWN: letters rise upward left → right with elastic stretch & tilt.
 * - Scroll UP: letters sweep downward right → left with elastic stretch & tilt.
 * - Groups words cleanly so multi-word titles never split mid-word on mobile.
 * - Reacts continuously to live scroll velocity and settles razor-sharp.
 */
export function KineticWordReveal({
  text,
  as: Tag = "span",
  className = "",
  staggerSpan = 0.032,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { inView, dir } = useBidirectionalInView(ref, "40px 0px 40px 0px");
  const { skewX, velY } = useVelocitySkew(0.65);

  if (reduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  // Split into words while counting global letter index for continuous wave stagger
  const words = text.split(" ");
  const totalChars = text.replace(/ /g, "").length;
  let globalIdx = 0;

  return (
    <Tag
      ref={ref}
      className={`inline-block pb-[0.06em] pr-[0.04em] align-top ${className}`}
      aria-label={text}
    >
      <motion.span
        aria-hidden="true"
        style={{ skewX, y: velY }}
        className="inline-flex flex-wrap gap-x-[0.26em] will-change-transform"
      >
        {words.map((word, wIdx) => {
          const letters = Array.from(word);
          return (
            <span
              key={`${word}-${wIdx}`}
              className="inline-flex whitespace-nowrap"
            >
              {letters.map((char, cIdx) => {
                const idx = globalIdx++;
                const order = dir === "down" ? idx : totalChars - 1 - idx;
                const delay = inView ? Math.min(order * staggerSpan, 0.38) : 0;

                return (
                  <motion.span
                    key={`${char}-${cIdx}`}
                    initial={false}
                    animate={
                      inView
                        ? {
                            y: "0em",
                            rotateZ: 0,
                            scaleY: 1,
                            opacity: 1,
                          }
                        : {
                            y: dir === "down" ? "0.52em" : "-0.52em",
                            rotateZ: dir === "down" ? -3 : 3,
                            scaleY: 1.18,
                            opacity: 0.14,
                          }
                    }
                    transition={{
                      duration: inView ? 0.54 : 0.24,
                      delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`inline-block will-change-transform ${
                      dir === "down" ? "origin-bottom" : "origin-top"
                    }`}
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
}

/**
 * KineticHeading now delegates directly to the same letter-by-letter
 * bidirectional wave reveal when given plain text, keeping every heading
 * across the portfolio unified with the exact Certificates / GitHub animation.
 */
export function KineticHeading({
  children,
  as: Tag = "h2",
  className = "",
  staggerSpan = 0.032,
}) {
  if (typeof children === "string") {
    return (
      <KineticWordReveal
        text={children}
        as={Tag}
        className={className}
        staggerSpan={staggerSpan}
      />
    );
  }

  return (
    <KineticWordRevealBlock as={Tag} className={className}>
      {children}
    </KineticWordRevealBlock>
  );
}

function KineticWordRevealBlock({ children, as: Tag = "h2", className = "" }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { inView, dir } = useBidirectionalInView(ref, "40px 0px 40px 0px");
  const { skewX, velY } = useVelocitySkew(0.65);

  if (reduceMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <div ref={ref} className="relative">
      <motion.div style={{ skewX, y: velY }} className="will-change-transform">
        <motion.div
          initial={false}
          animate={
            inView
              ? { y: "0em", scaleY: 1, opacity: 1 }
              : {
                  y: dir === "down" ? "0.45em" : "-0.45em",
                  scaleY: 1.12,
                  opacity: 0.16,
                }
          }
          transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
          className={`will-change-transform ${
            dir === "down" ? "origin-bottom" : "origin-top"
          }`}
        >
          <Tag className={className}>{children}</Tag>
        </motion.div>
      </motion.div>
    </div>
  );
}

/**
 * Bidirectional line & block reveal for paragraphs, kickers, skills, and rows.
 */
export function KineticTextLine({
  children,
  className = "",
  delay = 0,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { inView, dir } = useBidirectionalInView(ref, "50px 0px 50px 0px");

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        inView
          ? { y: 0, x: 0, opacity: 1 }
          : {
              y: dir === "down" ? 22 : -22,
              x: dir === "down" ? 6 : -6,
              opacity: 0.12,
            }
      }
      transition={{
        duration: inView ? 0.48 : 0.22,
        delay: inView ? Math.min(delay, 0.22) : 0,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Continuous scroll-driven parallax container for editorial media frames.
 */
export function ScrollParallaxFrame({
  children,
  className = "",
  offsetY = 34,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  });

  const y = useTransform(smooth, [0, 1], [offsetY, -offsetY]);
  const scale = useTransform(smooth, [0, 0.5, 1], [0.97, 1.015, 0.97]);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, scale }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
