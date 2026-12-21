import React, { useEffect, useRef } from "react";

/**
 * Interactive pixel-sampled Particle Portrait canvas.
 * Reads Kishore Kumar's portrait (/assets/kishore.png), isolates the subject
 * from the white studio backdrop, and renders thousands of shimmering ice-blue
 * particles that assemble on load, disperse on cursor hover, and scatter smoothly
 * as the user scrolls down the page.
 */
export default function ParticlePortrait({ src = "/assets/kishore.png" }) {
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
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -9999, y: -9999, active: false, vx: 0, vy: 0 };
    let lastMouseX = -9999;
    let lastMouseY = -9999;
    let scrollY = window.scrollY;
    let smoothScroll = scrollY;
    let particles = [];
    let ambientDust = [];
    let startTime = performance.now();

    const setSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initAmbientDust = () => {
      const count = width < 768 ? 55 : 110;
      ambientDust = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.4,
        speedY: Math.random() * 0.25 + 0.08,
        alpha: Math.random() * 0.35 + 0.08,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const buildParticlesFromImage = (img) => {
      const off = document.createElement("canvas");
      const offCtx = off.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      const isMobile = width < 768;
      const targetSize = isMobile
        ? Math.min(width * 0.96, 460)
        : Math.min(height * 0.84, width * 0.56, 760);

      const sampleRes = isMobile ? 165 : 225;
      off.width = sampleRes;
      off.height = sampleRes;
      offCtx.drawImage(img, 0, 0, sampleRes, sampleRes);

      let imgData;
      try {
        imgData = offCtx.getImageData(0, 0, sampleRes, sampleRes).data;
      } catch {
        return;
      }

      const centerX = width * 0.5;
      const topOffset = isMobile ? Math.max(height * 0.2, 130) : Math.max(height * 0.14, 120);
      const scale = targetSize / sampleRes;

      const nextParticles = [];

      for (let y = 0; y < sampleRes; y++) {
        for (let x = 0; x < sampleRes; x++) {
          const idx = (y * sampleRes + x) * 4;
          const r = imgData[idx];
          const g = imgData[idx + 1];
          const b = imgData[idx + 2];
          const a = imgData[idx + 3];
          if (a < 80) continue;

          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const sat = maxC - minC;
          if (lum > 234 && sat < 22) continue;

          const normX = x / sampleRes;
          const normY = y / sampleRes;
          const edgeDistX = Math.abs(normX - 0.5) * 2;
          const bottomFade = normY > 0.88 ? Math.max(0, 1 - (normY - 0.88) / 0.12) : 1;
          const sideFade = edgeDistX > 0.82 ? Math.max(0, 1 - (edgeDistX - 0.82) / 0.18) : 1;

          const isDarkSuit = lum < 85;
          const keepProb = isDarkSuit
            ? 0.42 * bottomFade * sideFade
            : (0.28 + (1 - lum / 255) * 0.72) * bottomFade * sideFade;

          if (Math.random() > keepProb) continue;

          const jx = (Math.random() - 0.5) * scale * 1.15;
          const jy = (Math.random() - 0.5) * scale * 1.15;

          const baseX = centerX + (x - sampleRes * 0.5) * scale + jx;
          const baseY = topOffset + y * scale + jy;

          const angle = Math.atan2(baseY - (topOffset + targetSize * 0.45), baseX - centerX);
          const spread = 120 + Math.random() * 340;
          const initX = prefersReducedMotion ? baseX : baseX + Math.cos(angle) * spread;
          const initY = prefersReducedMotion ? baseY : baseY + Math.sin(angle) * spread - 40;

          const tone = Math.min(1, Math.max(0, lum / 225));
          let cr;
          let cg;
          let cb;
          let alpha;

          if (tone > 0.72) {
            cr = Math.round(180 + (tone - 0.72) * 240);
            cg = Math.round(235 + (tone - 0.72) * 70);
            cb = Math.round(244 + (tone - 0.72) * 35);
            alpha = 0.72 + Math.random() * 0.28;
          } else if (tone > 0.34) {
            const t = (tone - 0.34) / 0.38;
            cr = Math.round(48 + t * 115);
            cg = Math.round(158 + t * 72);
            cb = Math.round(178 + t * 62);
            alpha = 0.48 + t * 0.36;
          } else {
            const t = tone / 0.34;
            cr = Math.round(18 + t * 34);
            cg = Math.round(74 + t * 82);
            cb = Math.round(98 + t * 82);
            alpha = 0.28 + t * 0.32;
          }

          const driftX = (Math.random() - 0.5) * (isMobile ? 280 : 520);
          const driftY = (Math.random() - 0.35) * 380;
          const scatterThreshold = 0.05 + Math.random() * 0.55;

          nextParticles.push({
            x: initX,
            y: initY,
            vx: 0,
            vy: 0,
            bx: baseX,
            by: baseY,
            size: tone > 0.7 ? Math.random() * 1.35 + 1.0 : Math.random() * 1.15 + 0.8,
            color: `rgba(${cr},${cg},${cb},${alpha.toFixed(2)})`,
            highlightColor: "rgba(195,248,255,0.98)",
            phase: Math.random() * Math.PI * 2,
            driftX,
            driftY,
            scatterThreshold,
            shimmerSpeed: 0.8 + Math.random() * 1.6,
          });
        }
      }

      const maxParticles = isMobile ? 5200 : 11500;
      if (nextParticles.length > maxParticles) {
        const step = nextParticles.length / maxParticles;
        particles = [];
        for (let i = 0; i < maxParticles; i++) {
          particles.push(nextParticles[Math.floor(i * step)]);
        }
      } else {
        particles = nextParticles;
      }
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    let loadedImg = null;

    setSize();
    initAmbientDust();

    img.onload = () => {
      if (isDisposed) return;
      loadedImg = img;
      startTime = performance.now();
      buildParticlesFromImage(img);
    };
    img.src = src;

    const handleResize = () => {
      setSize();
      initAmbientDust();
      if (loadedImg) {
        buildParticlesFromImage(loadedImg);
      }
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const handlePointerMove = (e) => {
      const clientX = e.clientX;
      const clientY = e.clientY;
      if (lastMouseX > -9000) {
        mouse.vx = clientX - lastMouseX;
        mouse.vy = clientY - lastMouseY;
      }
      lastMouseX = clientX;
      lastMouseY = clientY;
      mouse.x = clientX;
      mouse.y = clientY;
      mouse.active = true;
    };

    const handlePointerLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    const render = (now) => {
      if (isDisposed) return;
      const t = (now - startTime) * 0.001;
      smoothScroll += (scrollY - smoothScroll) * 0.09;

      const scrollProgress = Math.min(1.8, Math.max(0, smoothScroll / Math.max(height, 600)));

      ctx.clearRect(0, 0, width, height);

      const haloOpacity = Math.max(0.06, 0.24 - scrollProgress * 0.14);
      const haloY = height * 0.44 - smoothScroll * 0.25;
      if (haloY > -400 && haloY < height + 400) {
        const grad = ctx.createRadialGradient(
          width * 0.5,
          haloY,
          20,
          width * 0.5,
          haloY,
          Math.min(width, height) * 0.52
        );
        grad.addColorStop(0, `rgba(74, 185, 196, ${haloOpacity.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(18, 60, 96, ${(haloOpacity * 0.45).toFixed(3)})`);
        grad.addColorStop(1, "rgba(2, 5, 11, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      for (let i = 0; i < ambientDust.length; i++) {
        const d = ambientDust[i];
        if (!prefersReducedMotion) {
          d.y -= d.speedY;
          if (d.y < -10) {
            d.y = height + 10;
            d.x = Math.random() * width;
          }
        }
        const twinkle = 0.6 + 0.4 * Math.sin(t * 1.4 + d.phase);
        const drawY =
          (((d.y - smoothScroll * 0.12) % (height + 40)) + (height + 40)) % (height + 40) - 20;
        ctx.fillStyle = `rgba(110, 224, 236, ${(d.alpha * twinkle).toFixed(3)})`;
        ctx.fillRect(d.x, drawY, d.r, d.r);
      }

      const layerAlpha =
        scrollProgress < 0.7 ? 1 : Math.max(0.14, 1 - (scrollProgress - 0.7) * 0.95);

      ctx.save();
      ctx.globalAlpha = layerAlpha;

      const repulseRadius = width < 768 ? 72 : 115;
      const repulseRadiusSq = repulseRadius * repulseRadius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const sFactor = Math.max(0, scrollProgress - p.scatterThreshold * 0.4);
        const scatterPow = sFactor * sFactor;
        const parallaxY = -smoothScroll * 0.22;

        const waveX = prefersReducedMotion ? 0 : Math.sin(t * p.shimmerSpeed + p.phase) * 1.2;
        const waveY = prefersReducedMotion ? 0 : Math.cos(t * p.shimmerSpeed * 0.8 + p.phase) * 1.2;

        const targetX = p.bx + waveX + p.driftX * scatterPow * 0.9;
        const targetY = p.by + waveY + parallaxY + p.driftY * scatterPow * 0.55;

        const ease = prefersReducedMotion ? 1 : t < 1.8 ? 0.065 : 0.1;
        p.vx += (targetX - p.x) * ease;
        p.vy += (targetY - p.y) * ease;

        let lit = false;
        if (mouse.active && !prefersReducedMotion) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < repulseRadiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (repulseRadius - dist) / repulseRadius;
            const nx = dx / dist;
            const ny = dy / dist;
            p.vx += nx * force * 6.5 + mouse.vx * force * 0.14;
            p.vy += ny * force * 6.5 + mouse.vy * force * 0.14;
            lit = force > 0.28;
          }
        }

        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -12 || p.y > height + 12 || p.x < -12 || p.x > width + 12) continue;

        ctx.fillStyle = lit ? p.highlightColor : p.color;
        const sz = lit ? p.size + 0.85 : p.size;
        ctx.fillRect(p.x, p.y, sz, sz);
      }

      ctx.restore();

      mouse.vx *= 0.8;
      mouse.vy *= 0.8;

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      isDisposed = true;
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [src]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none"
    />
  );
}
