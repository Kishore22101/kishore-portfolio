import React, { useEffect, useRef } from "react";

/**
 * High-definition interactive Halftone Particle Portrait.
 * Samples /assets/kishore.png with edge-connected white backdrop removal,
 * local unsharp contrast enhancement, and an ordered staggered hexagonal
 * halftone dot grid whose circular dot radii follow luminance strictly.
 *
 * Preserves sharp photographic clarity of eyes, brows, nose, smile, collar,
 * and tie while supporting load-in assembly, subtle ambient dust, gentle
 * cursor repulsion (no hover glow flare), and smooth scroll dispersion.
 */

const PALETTE_BUCKETS = [
  "rgba(20, 62, 78, 0.36)",   // 0: deepest suit/shadow texture
  "rgba(28, 86, 106, 0.48)",  // 1: dark suit & hair accents
  "rgba(39, 114, 134, 0.60)", // 2: deep cyan shadow
  "rgba(54, 144, 162, 0.72)", // 3: mid-dark shadow
  "rgba(72, 174, 190, 0.80)", // 4: midtone cyan
  "rgba(95, 200, 212, 0.86)", // 5: skin midtone
  "rgba(124, 218, 228, 0.90)",// 6: skin light midtone
  "rgba(156, 232, 239, 0.93)",// 7: skin highlight
  "rgba(186, 241, 246, 0.96)",// 8: strong highlight
  "rgba(214, 247, 250, 0.98)",// 9: shirt & specular highlights
  "rgba(232, 251, 253, 1.00)",// 10: crisp white collar/shirt crest
];

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function buildBackgroundMask(data, w, h) {
  const mask = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const isBgCandidate = (idx) => {
    const p = idx * 4;
    const a = data[p + 3];
    if (a < 60) return true;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const sat = Math.max(r, g, b) - Math.min(r, g, b);
    return lum > 228 && sat < 24;
  };

  const tryPush = (x, y) => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const idx = y * w + x;
    if (mask[idx]) return;
    if (!isBgCandidate(idx)) return;
    mask[idx] = 1;
    queue[tail++] = idx;
  };

  // Seed flood-fill from top, left, and right edges (keeps white shirt enclosed safely!)
  for (let x = 0; x < w; x++) {
    tryPush(x, 0);
  }
  for (let y = 0; y < h; y++) {
    tryPush(0, y);
    tryPush(w - 1, y);
  }

  while (head < tail) {
    const curr = queue[head++];
    const cx = curr % w;
    const cy = (curr - cx) / w;
    tryPush(cx + 1, cy);
    tryPush(cx - 1, cy);
    tryPush(cx, cy + 1);
    tryPush(cx, cy - 1);
  }

  return mask;
}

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
    let lastBuildWidth = width;
    let stableHeight = height;
    let hasBuiltOnce = false;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -9999, y: -9999, active: false, vx: 0, vy: 0 };
    let lastMouseX = -9999;
    let lastMouseY = -9999;
    let scrollY = window.scrollY;
    let smoothScroll = scrollY;
    let particles = [];
    let ambientDust = [];
    let startTime = performance.now();
    let lastFrameTime = startTime;

    // Reusable bucket index arrays to eliminate per-frame allocations
    const buckets = PALETTE_BUCKETS.map(() => []);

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
      const count = width < 768 ? 36 : 75;
      ambientDust = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.1 + 0.35,
        speedY: Math.random() * 0.2 + 0.06,
        alpha: Math.random() * 0.24 + 0.06,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const buildParticlesFromImage = (img, assembleInstant = false) => {
      const off = document.createElement("canvas");
      const offCtx = off.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      const isMobile = width < 768;
      const layoutHeight = isMobile ? stableHeight : height;
      // Portrait sizing tuned so hair, face, eyes, collar, and tie fit cleanly below the masthead
      const targetSize = isMobile
        ? Math.min(width * 0.9, 360)
        : Math.min(layoutHeight * 0.78, width * 0.48, 700);

      // High resolution sampling buffer for crisp facial feature fidelity
      const sampleRes = isMobile ? 200 : 320;
      off.width = sampleRes;
      off.height = sampleRes;
      offCtx.drawImage(img, 0, 0, sampleRes, sampleRes);

      let imgData;
      try {
        imgData = offCtx.getImageData(0, 0, sampleRes, sampleRes).data;
      } catch {
        return;
      }

      const bgMask = buildBackgroundMask(imgData, sampleRes, sampleRes);

      // Build grayscale luminance buffer
      const totalPx = sampleRes * sampleRes;
      const lumBuf = new Float32Array(totalPx);
      for (let i = 0; i < totalPx; i++) {
        const p = i * 4;
        lumBuf[i] = 0.299 * imgData[p] + 0.587 * imgData[p + 1] + 0.114 * imgData[p + 2];
      }

      // Compute 3x3 unsharp contrast buffer so eyes, brows, nose, and lips stay razor-sharp
      const sharpBuf = new Float32Array(totalPx);
      for (let y = 0; y < sampleRes; y++) {
        for (let x = 0; x < sampleRes; x++) {
          const i = y * sampleRes + x;
          if (x === 0 || y === 0 || x === sampleRes - 1 || y === sampleRes - 1) {
            sharpBuf[i] = lumBuf[i];
            continue;
          }
          const avg =
            (lumBuf[i - sampleRes - 1] +
              lumBuf[i - sampleRes] +
              lumBuf[i - sampleRes + 1] +
              lumBuf[i - 1] +
              lumBuf[i] +
              lumBuf[i + 1] +
              lumBuf[i + sampleRes - 1] +
              lumBuf[i + sampleRes] +
              lumBuf[i + sampleRes + 1]) /
            9;
          const sharpened = lumBuf[i] + (lumBuf[i] - avg) * 0.85;
          sharpBuf[i] = clamp(sharpened, 0, 255);
        }
      }

      const centerX = width * 0.5;
      // Place portrait cleanly below navbar/masthead so hair, eyes, and smile are 100% unobstructed
      const mastheadOffset = isMobile
        ? 130
        : Math.max(layoutHeight * 0.22, 188);
      const scale = targetSize / sampleRes;

      // Ordered staggered hexagonal halftone dot spacing in viewport pixels
      const dotSpacing = isMobile ? 3.8 : targetSize > 580 ? 4.1 : 3.8;
      const maxRadius = dotSpacing * 0.53;
      const rowStep = dotSpacing * 0.866;

      const nextParticles = [];
      let rowIndex = 0;

      for (let py = 0; py < targetSize; py += rowStep) {
        const y = Math.min(sampleRes - 1, Math.floor(py / scale));
        const xOffset = (rowIndex & 1) === 1 ? dotSpacing * 0.5 : 0;
        const normY = py / targetSize;
        const bottomFade = normY > 0.9 ? clamp(1 - (normY - 0.9) / 0.1, 0, 1) : 1;

        for (let px = xOffset; px < targetSize; px += dotSpacing) {
          const x = Math.min(sampleRes - 1, Math.floor(px / scale));
          const idx = y * sampleRes + x;

          // Exclude edge-connected white studio backdrop cleanly
          if (bgMask[idx]) continue;

          const normX = px / targetSize;
          const edgeDistX = Math.abs(normX - 0.5) * 2;
          const sideFade = edgeDistX > 0.92 ? clamp(1 - (edgeDistX - 0.92) / 0.08, 0, 1) : 1;
          const maskFade = bottomFade * sideFade;
          if (maskFade <= 0.05) continue;

          // Check if pixel borders the white studio backdrop (anti-aliased white fringe halo)
          const touchesBg =
            (x > 0 && bgMask[idx - 1]) ||
            (x < sampleRes - 1 && bgMask[idx + 1]) ||
            (y > 0 && bgMask[idx - sampleRes]) ||
            (y < sampleRes - 1 && bgMask[idx + sampleRes]);

          // Local gradient edge detection for crisp internal contours (collar/eyes/lapel)
          const gx =
            !touchesBg && x > 0 && x < sampleRes - 1
              ? Math.abs(lumBuf[idx + 1] - lumBuf[idx - 1])
              : 0;
          const gy =
            !touchesBg && y > 0 && y < sampleRes - 1
              ? Math.abs(lumBuf[idx + sampleRes] - lumBuf[idx - sampleRes])
              : 0;
          const edgeStrength = clamp((gx + gy) / 140, 0, 1);

          // Sample luminance & suppress bright studio fringe on outer dark hair/shoulders
          const rawLum = sharpBuf[idx] / 255;
          const inFaceZone = normY > 0.14 && normY < 0.62 && normX > 0.3 && normX < 0.7;

          let tone;
          if (touchesBg && rawLum > 0.42 && !inFaceZone) {
            // Soften white anti-aliased fringe along outer hair & dark suit silhouette
            tone = 0.22;
          } else if (inFaceZone) {
            // Boost facial midtones & keep pupils/brows/mouth dark negative space
            tone = clamp((rawLum - 0.09) / 0.78, 0, 1);
            tone = Math.pow(tone, 0.92);
          } else {
            // Crisp separation between bright white shirt and dark suit/hair
            tone = clamp((rawLum - 0.05) / 0.88, 0, 1);
          }

          // Sparse fine stippling on very dark suit/hair areas for subtle silhouette texture
          const isVeryDark = tone < 0.15;
          if (isVeryDark) {
            if (edgeStrength < 0.22) {
              const colIdx = Math.floor(px / dotSpacing);
              if (((rowIndex + colIdx) & 1) === 1 && ((rowIndex * 3 + colIdx) % 3) !== 0) {
                continue;
              }
            }
          }

          // Compute exact halftone circular dot radius strictly from tone
          let radius;
          if (touchesBg && rawLum > 0.42 && !inFaceZone) {
            radius = 0.68;
          } else if (isVeryDark) {
            radius = 0.42 + edgeStrength * 0.64;
          } else if (tone < 0.36) {
            radius = 0.5 + ((tone - 0.15) / 0.21) * 0.55 + edgeStrength * 0.2;
          } else {
            radius = 0.92 + Math.pow((tone - 0.36) / 0.64, 0.85) * (maxRadius - 0.92);
          }

          // Subtle edge contour boost inside the subject only (no bright white outline halo)
          const colorTone = touchesBg && !inFaceZone ? clamp(tone * 0.78, 0, 0.55) : clamp(tone + edgeStrength * 0.06, 0, 1);
          radius *= maskFade;
          if (radius < 0.34) continue;

          // Map to discrete ice-blue/white palette bucket for ultra-fast batched fills
          const bucketIdx = Math.min(
            PALETTE_BUCKETS.length - 1,
            Math.max(0, Math.floor(colorTone * PALETTE_BUCKETS.length))
          );

          const baseX = centerX - targetSize * 0.5 + px;
          const baseY = mastheadOffset + py;

          // Load-in radial assembly offset (skip on orientation/resize rebuilds so portrait stays intact!)
          const skipSwirl = prefersReducedMotion || assembleInstant;
          const angle = Math.atan2(baseY - (mastheadOffset + targetSize * 0.42), baseX - centerX);
          const spread = isMobile ? 65 + Math.random() * 140 : 90 + Math.random() * 260;
          const initX = skipSwirl ? baseX : baseX + Math.cos(angle) * spread;
          const initY = skipSwirl ? baseY : baseY + Math.sin(angle) * spread - 24;

          // Smooth scroll dispersion vector
          const driftX = (normX - 0.5) * (isMobile ? 320 : 620) + (Math.random() - 0.5) * 180;
          const driftY = (normY - 0.38) * 320 + (Math.random() - 0.5) * 160;
          const scatterThreshold = 0.18 + Math.random() * 0.55;

          nextParticles.push({
            x: initX,
            y: initY,
            vx: 0,
            vy: 0,
            bx: baseX,
            by: baseY,
            normX,
            normY,
            r: radius,
            baseR: radius,
            bucket: bucketIdx,
            driftX,
            driftY,
            scatterThreshold,
          });
        }
        rowIndex++;
      }

      particles = nextParticles;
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
      lastFrameTime = startTime;
      lastBuildWidth = width;
      stableHeight = height;
      hasBuiltOnce = true;
      buildParticlesFromImage(img, false);
    };
    img.src = src;

    const handleResize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const widthChanged = Math.abs(nextWidth - lastBuildWidth) > 24;
      const isDesktopResize = nextWidth >= 768 && Math.abs(nextHeight - height) > 24;

      setSize();

      // Ignore mobile URL-bar height-only resize events so scrolling never explodes/resets the portrait
      if (!widthChanged && !isDesktopResize) {
        return;
      }

      lastBuildWidth = nextWidth;
      stableHeight = nextHeight;
      initAmbientDust();
      if (loadedImg) {
        buildParticlesFromImage(loadedImg, hasBuiltOnce);
      }
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const handlePointerMove = (e) => {
      // Only activate cursor repulsion for real mouse/pen pointers (prevents stuck touch bubbles on iOS/Android)
      if (e.pointerType && e.pointerType !== "mouse") return;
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

    const handlePointerClear = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
      mouse.vx = 0;
      mouse.vy = 0;
      lastMouseX = -9999;
      lastMouseY = -9999;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerClear);
    window.addEventListener("pointercancel", handlePointerClear);
    window.addEventListener("pointerup", handlePointerClear);
    window.addEventListener("touchend", handlePointerClear, { passive: true });

    const render = (now) => {
      if (isDisposed) return;
      const t = (now - startTime) * 0.001;
      const dt = Math.min(2.4, Math.max(0.5, ((now - lastFrameTime) * 0.06))); // normalized to 60fps frames
      lastFrameTime = now;
      smoothScroll += (scrollY - smoothScroll) * Math.min(1, 0.1 * dt);

      const scrollRefHeight = width < 768 ? stableHeight : height;
      const scrollProgress = Math.min(1.8, Math.max(0, smoothScroll / Math.max(scrollRefHeight, 620)));

      ctx.clearRect(0, 0, width, height);

      // Subtle deep-navy ambient halo behind subject
      const haloOpacity = Math.max(0.05, 0.2 - scrollProgress * 0.12);
      const haloY = (width < 768 ? 290 : height * 0.48) - smoothScroll * 0.22;
      if (haloY > -400 && haloY < height + 400) {
        const grad = ctx.createRadialGradient(
          width * 0.5,
          haloY,
          20,
          width * 0.5,
          haloY,
          Math.min(width, scrollRefHeight) * 0.52
        );
        grad.addColorStop(0, `rgba(74, 185, 196, ${haloOpacity.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(18, 60, 96, ${(haloOpacity * 0.42).toFixed(3)})`);
        grad.addColorStop(1, "rgba(2, 5, 11, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Subtle floating outer dust
      for (let i = 0; i < ambientDust.length; i++) {
        const d = ambientDust[i];
        if (!prefersReducedMotion) {
          d.y -= d.speedY * dt;
          if (d.y < -10) {
            d.y = height + 10;
            d.x = Math.random() * width;
          }
        }
        const twinkle = 0.65 + 0.35 * Math.sin(t * 1.2 + d.phase);
        const drawY =
          (((d.y - smoothScroll * 0.1) % (height + 40)) + (height + 40)) % (height + 40) - 20;
        ctx.fillStyle = `rgba(110, 224, 236, ${(d.alpha * twinkle).toFixed(3)})`;
        ctx.fillRect(d.x, drawY, d.r, d.r);
      }

      const layerAlpha =
        scrollProgress < 0.72 ? 1 : Math.max(0.12, 1 - (scrollProgress - 0.72) * 0.96);

      // Clear color buckets
      for (let b = 0; b < buckets.length; b++) {
        buckets[b].length = 0;
      }

      const repulseRadius = 100;
      const repulseRadiusSq = repulseRadius * repulseRadius;
      const parallaxY = -smoothScroll * (width < 768 ? 0.16 : 0.2);
      const settleEase = prefersReducedMotion ? 1 : Math.min(0.32, (t < 1.3 ? 0.12 : 0.2) * dt);
      const damping = Math.pow(t < 1.3 ? 0.78 : 0.73, dt);

      // Gentle whole-portrait levitation (keeps facial features locked razor-sharp together)
      const floatWholeX = prefersReducedMotion ? 0 : Math.sin(t * 0.58) * (width < 768 ? 2.0 : 3.2);
      const floatWholeY = prefersReducedMotion ? 0 : Math.sin(t * 0.92) * (width < 768 ? 4.5 : 6.5);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const sFactor = Math.max(0, scrollProgress - p.scatterThreshold * 0.45);
        const scatterPow = sFactor * sFactor;

        // Smooth coherent spatial wave so neighboring dots glide together like water/silk
        let waveX = 0;
        let waveY = 0;
        if (!prefersReducedMotion) {
          const wavePhase = t * 1.15 + p.normX * 4.2 + p.normY * 3.4;
          waveX = Math.sin(wavePhase) * 0.75;
          waveY = Math.cos(wavePhase * 0.92) * 1.05;
          // Gentle breathing sheen across dot radius
          p.r = p.baseR * (1 + 0.065 * Math.sin(t * 1.35 - p.normY * 5.0 + p.normX * 2.2));
        } else {
          p.r = p.baseR;
        }

        const targetX = p.bx + floatWholeX + waveX + p.driftX * scatterPow * 0.85;
        const targetY = p.by + floatWholeY + waveY + parallaxY + p.driftY * scatterPow * 0.52;

        p.vx += (targetX - p.x) * settleEase;
        p.vy += (targetY - p.y) * settleEase;

        // Gentle cursor repulsion without any bright white hover glow
        if (mouse.active && !prefersReducedMotion) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < repulseRadiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (repulseRadius - dist) / repulseRadius;
            const nx = dx / dist;
            const ny = dy / dist;
            p.vx += nx * force * 4.2 + mouse.vx * force * 0.09;
            p.vy += ny * force * 4.2 + mouse.vy * force * 0.09;
          }
        }

        p.vx *= damping;
        p.vy *= damping;
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -12 || p.y > height + 12 || p.x < -12 || p.x > width + 12) continue;

        buckets[p.bucket].push(p);
      }

      // Batched circular dot fills per palette tone for razor-sharp 60fps rendering
      ctx.save();
      ctx.globalAlpha = layerAlpha;
      for (let b = 0; b < buckets.length; b++) {
        const list = buckets[b];
        if (list.length === 0) continue;
        ctx.fillStyle = PALETTE_BUCKETS[b];
        ctx.beginPath();
        for (let j = 0; j < list.length; j++) {
          const p = list[j];
          ctx.moveTo(p.x + p.r, p.y);
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
        ctx.fill();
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
      window.removeEventListener("pointerleave", handlePointerClear);
      window.removeEventListener("pointercancel", handlePointerClear);
      window.removeEventListener("pointerup", handlePointerClear);
      window.removeEventListener("touchend", handlePointerClear);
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
