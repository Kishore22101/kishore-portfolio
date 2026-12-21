import React, { useEffect, useRef } from "react";

/**
 * Interactive 3D perspective Particle Wave horizon terrain.
 * Mirrors the undulating cyan particle dunes sitting above the footer
 * with smooth sinusoidal crests and live pointer ripple interaction.
 */
export default function ParticleWave() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animId = null;
    let isDisposed = false;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: 0.5, y: 0.5, active: false };

    const setSize = () => {
      const rect = canvas.parentElement
        ? canvas.parentElement.getBoundingClientRect()
        : { width: window.innerWidth, height: 320 };
      width = Math.max(320, rect.width);
      height = Math.max(220, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / Math.max(rect.width, 1);
      pointer.y = (e.clientY - rect.top) / Math.max(rect.height, 1);
      pointer.active = true;
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", setSize);
    canvas.addEventListener("pointermove", handleMove, { passive: true });
    canvas.addEventListener("pointerleave", handleLeave);

    const startTime = performance.now();

    const render = (now) => {
      if (isDisposed) return;
      const t = prefersReducedMotion ? 0 : (now - startTime) * 0.001;

      ctx.clearRect(0, 0, width, height);

      // Subtle horizon glow
      const glow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.65,
        10,
        width * 0.5,
        height * 0.65,
        width * 0.55
      );
      glow.addColorStop(0, "rgba(74, 185, 196, 0.16)");
      glow.addColorStop(0.5, "rgba(11, 30, 54, 0.12)");
      glow.addColorStop(1, "rgba(2, 5, 11, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const cols = width < 640 ? 64 : 112;
      const rows = width < 640 ? 28 : 42;
      const fov = 360;
      const camZ = -210;

      for (let rz = 0; rz < rows; rz++) {
        const zNorm = rz / (rows - 1); // 0 = far, 1 = near
        const worldZ = 40 + zNorm * 420;
        const depth = worldZ - camZ;
        const projScale = fov / depth;

        for (let cx = 0; cx < cols; cx++) {
          const xNorm = cx / (cols - 1); // 0..1
          const worldX = (xNorm - 0.5) * width * 2.1;

          // Layered sinusoidal wave dunes
          const w1 = Math.sin(xNorm * 6.5 + t * 0.7 + zNorm * 2.8) * 34;
          const w2 = Math.cos(xNorm * 4.2 - t * 0.5 + zNorm * 5.2) * 26;
          const w3 = Math.sin((xNorm + zNorm) * 9.0 + t * 1.1) * 10;

          // Interactive cursor ripple
          let ripple = 0;
          if (pointer.active) {
            const dx = xNorm - pointer.x;
            const dz = zNorm - pointer.y;
            const dist = Math.sqrt(dx * dx + dz * dz);
            if (dist < 0.28) {
              ripple = Math.cos(dist * 28 - t * 5) * (1 - dist / 0.28) * 32;
            }
          }

          // Arch envelope so edges taper elegantly
          const arch = Math.sin(xNorm * Math.PI);
          const worldY = (w1 + w2 + w3 + ripple) * (0.45 + arch * 0.85) + 55;

          const screenX = width * 0.5 + worldX * projScale;
          const screenY = height * 0.42 + worldY * projScale;

          if (screenX < -6 || screenX > width + 6 || screenY < -6 || screenY > height + 6) {
            continue;
          }

          // Higher crests glow brightest ice-white/cyan
          const crest = Math.min(1, Math.max(0, (55 - (w1 + w2 + w3 + ripple)) / 100));
          const fade = Math.pow(zNorm, 0.45) * (0.25 + arch * 0.75);
          const alpha = Math.min(0.95, (0.18 + crest * 0.72) * fade);

          const cr = Math.round(52 + crest * 150);
          const cg = Math.round(170 + crest * 78);
          const cb = Math.round(192 + crest * 62);
          const size = (0.85 + projScale * 1.2) * (0.75 + crest * 0.55);

          ctx.fillStyle = `rgba(${cr},${cg},${cb},${alpha.toFixed(2)})`;
          ctx.fillRect(screenX, screenY, size, size);
        }
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      isDisposed = true;
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener("resize", setSize);
      canvas.removeEventListener("pointermove", handleMove);
      canvas.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive light-blue particle wave visualization"
      className="block w-full h-full cursor-crosshair"
    />
  );
}
