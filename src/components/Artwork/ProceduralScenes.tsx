'use client';

import React, { useEffect, useRef } from 'react';
import styles from './Artwork.module.scss';

function readThemePalette() {
  const cs = getComputedStyle(document.documentElement);
  return {
    bg: cs.getPropertyValue('--color-bg').trim() || '#E6ECF5',
    bgSolid: cs.getPropertyValue('--color-bg-solid').trim() || '#FFFFFF',
    bgContrast: cs.getPropertyValue('--color-bg-contrast').trim() || '#0E0E0E',
    bgContrastAlt: cs.getPropertyValue('--color-bg-contrast-alt').trim() || '#1A1816',
    text: cs.getPropertyValue('--color-text-primary').trim() || '#0E0E0E',
    textContrast: cs.getPropertyValue('--color-text-on-contrast').trim() || '#FFFFFF',
    accent: cs.getPropertyValue('--color-accent').trim() || '#2447C6',
    accentContrast: cs.getPropertyValue('--color-accent-contrast').trim() || '#E98A33',
    border: cs.getPropertyValue('--color-border-subtle').trim() || 'rgba(14,14,14,0.2)',
    borderContrast: cs.getPropertyValue('--color-border-contrast').trim() || 'rgba(255,255,255,0.2)',
  };
}

/**
 * Editorial Dusk Horizon & Live Workstation Scene (Scout Motors + Lando Norris inspired, 100% JS Canvas)
 */
export function EditorialStudioCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isStatic = reducedMotion || window.innerWidth < 768;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let t = 0;
    let pointerX = 0.5;
    let pointerY = 0.45;
    let palette = readThemePalette();

    const observer = new MutationObserver(() => {
      palette = readThemePalette();
      if (isStatic) draw();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(320, rect.width);
      height = Math.max(200, rect.height);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      if (!reducedMotion) t += 0.014;

      // 1. Deep Atmospheric Backdrop Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, palette.bgContrast);
      skyGrad.addColorStop(0.62, palette.bgContrastAlt);
      skyGrad.addColorStop(1, palette.bgContrast);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Cursor-Interactive Atmospheric Horizon Rim Glow (Scout Dusk Horizon)
      const glowX = width * (0.28 + pointerX * 0.44);
      const glowY = height * (0.28 + pointerY * 0.25);
      const sunGrad = ctx.createRadialGradient(glowX, glowY, 10, glowX, glowY, width * 0.42);
      sunGrad.addColorStop(0, palette.accentContrast);
      sunGrad.addColorStop(0.45, palette.accent);
      sunGrad.addColorStop(1, 'transparent');
      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      // 3. Layered Topographic Terrain Silhouettes (Scout & Lando Contour Aesthetic)
      for (let layer = 0; layer < 4; layer++) {
        ctx.beginPath();
        const baseY = height * (0.48 + layer * 0.11);
        const amp = 18 - layer * 2.5;
        const speed = (layer % 2 === 0 ? 1 : -0.7) * 0.4;
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 18) {
          const ridge =
            Math.sin(x * 0.0048 + layer * 1.4 + t * speed) * amp +
            Math.cos(x * 0.011 - layer * 0.8) * (amp * 0.45);
          ctx.lineTo(x, baseY + ridge);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = layer % 2 === 0 ? palette.bgContrastAlt : palette.bgContrast;
        ctx.globalAlpha = 0.72 + layer * 0.06;
        ctx.fill();

        // Crisp illuminated rim along ridge crest
        ctx.strokeStyle = layer === 0 ? palette.accentContrast : palette.borderContrast;
        ctx.lineWidth = layer === 0 ? 1.5 : 0.9;
        ctx.globalAlpha = layer === 0 ? 0.65 : 0.28;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // 4. Perspective Ground Wireframe Grid
      ctx.save();
      ctx.strokeStyle = palette.borderContrast;
      ctx.lineWidth = 0.8;
      ctx.globalAlpha = 0.24;
      const horizonY = height * 0.62;
      const vanishX = width * (0.5 + (pointerX - 0.5) * 0.12);
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(vanishX + i * 24, horizonY);
        ctx.lineTo(vanishX + i * 165, height);
        ctx.stroke();
      }
      for (let r = 1; r <= 5; r++) {
        const py = horizonY + Math.pow(r / 5, 1.7) * (height - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(width, py);
        ctx.stroke();
      }
      ctx.restore();

      // 5. Isometric Studio Workstation Glass Panel Picture Centerpiece
      const cardW = Math.min(width * 0.56, 460);
      const cardH = Math.min(height * 0.58, 210);
      const cardX = width * 0.5 - cardW / 2 + (pointerX - 0.5) * 18;
      const cardY = height * 0.5 - cardH / 2 + (pointerY - 0.5) * 12;

      ctx.save();
      // Soft drop glow
      ctx.fillStyle = palette.bgContrast;
      ctx.globalAlpha = 0.82;
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, 12);
      ctx.fill();

      ctx.strokeStyle = palette.accentContrast;
      ctx.lineWidth = 1.4;
      ctx.globalAlpha = 0.72;
      ctx.stroke();

      // Browser top chrome + animated telemetry line
      ctx.fillStyle = palette.accentContrast;
      ctx.globalAlpha = 0.9;
      [0, 1, 2].forEach((dot) => {
        ctx.beginPath();
        ctx.arc(cardX + 18 + dot * 13, cardY + 18, 3.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Live scrolling code blocks & oscilloscope inside workstation display
      const codeX = cardX + 22;
      const codeY = cardY + 42;
      const scrollOffset = (t * 28) % 64;
      for (let row = 0; row < 6; row++) {
        const yPos = codeY + ((row * 22 + scrollOffset) % 126);
        const barW = ((row * 37) % 110) + 46;
        ctx.fillStyle = row % 2 === 0 ? palette.accentContrast : palette.textContrast;
        ctx.globalAlpha = row % 2 === 0 ? 0.85 : 0.35;
        ctx.beginPath();
        ctx.roundRect(codeX, yPos, Math.min(barW, cardW * 0.42), 6, 3);
        ctx.fill();
      }

      // Live waveform telemetry graph on right pane
      const waveX = cardX + cardW * 0.52;
      const waveW = cardW * 0.42;
      const waveMid = cardY + cardH * 0.58;
      ctx.beginPath();
      ctx.strokeStyle = palette.accentContrast;
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.95;
      for (let px = 0; px <= waveW; px += 6) {
        const sy = Math.sin(px * 0.08 + t * 4) * 16 * Math.sin((px / waveW) * Math.PI);
        if (px === 0) ctx.moveTo(waveX + px, waveMid + sy);
        else ctx.lineTo(waveX + px, waveMid + sy);
      }
      ctx.stroke();

      // Corner HUD Coordinates Stamp
      ctx.font = '600 10px monospace';
      ctx.fillStyle = palette.textContrast;
      ctx.globalAlpha = 0.65;
      ctx.fillText('11°13\'08"N  //  78°10\'04"E', 18, height - 16);
      ctx.fillText('RENDER: JS-CANVAS 2D', width - 152, height - 16);
      ctx.restore();
    };

    const tick = () => {
      draw();
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      pointerX = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      pointerY = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      if (isStatic) draw();
    };

    resize();
    if (isStatic) {
      draw();
    } else {
      tick();
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (isStatic) draw();
    });
    ro.observe(canvas);
    canvas.addEventListener('mousemove', onMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      ro.disconnect();
      canvas.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={styles.studioPictureCanvas}
      role="img"
      aria-label="Interactive JavaScript-rendered dusk horizon and software engineering workstation studio scene"
    />
  );
}

/**
 * Rich Picture-Like JS Canvas for Project Showcase (GPS Night Map for Venba / Organic Studio for EM Agri)
 */
export function ProjectPictureCanvas({ projectId }: { projectId: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isVenba = projectId === 'venba';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isStatic = reducedMotion || window.innerWidth < 768;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let t = 0;
    let mx = 0.5;
    let my = 0.5;
    let palette = readThemePalette();

    const observer = new MutationObserver(() => {
      palette = readThemePalette();
      if (isStatic) draw();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(240, r.width);
      height = Math.max(120, r.height);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      if (!reducedMotion) t += 0.016;

      // Scene backdrop
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, palette.bgContrast);
      grad.addColorStop(1, palette.bgContrastAlt);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const shiftX = (mx - 0.5) * 14;
      const shiftY = (my - 0.5) * 10;

      if (isVenba) {
        // City Map Street Grid + Topographic Sectors
        ctx.save();
        ctx.strokeStyle = palette.borderContrast;
        ctx.lineWidth = 0.9;
        ctx.globalAlpha = 0.25;
        for (let x = -40; x < width + 40; x += 36) {
          ctx.beginPath();
          ctx.moveTo(x + shiftX * 0.4, 0);
          ctx.lineTo(x + shiftX * 0.4 - 18, height);
          ctx.stroke();
        }
        for (let y = -20; y < height + 20; y += 30) {
          ctx.beginPath();
          ctx.moveTo(0, y + shiftY * 0.4);
          ctx.lineTo(width, y + shiftY * 0.4);
          ctx.stroke();
        }

        // Hub Coordinates (Consignor -> Consignee)
        const p0 = { x: width * 0.22 + shiftX, y: height * 0.68 + shiftY };
        const p1 = { x: width * 0.48 + shiftX, y: height * 0.22 + shiftY };
        const p2 = { x: width * 0.78 + shiftX, y: height * 0.46 + shiftY };

        // Pulsing radar rings at both hubs
        const pulseRadius = 10 + ((t * 16) % 26);
        const pulseAlpha = Math.max(0, 1 - pulseRadius / 36);
        [p0, p2].forEach((pt, idx) => {
          ctx.beginPath();
          ctx.strokeStyle = idx === 0 ? palette.accentContrast : palette.textContrast;
          ctx.globalAlpha = pulseAlpha * 0.75;
          ctx.lineWidth = 1.6;
          ctx.arc(pt.x, pt.y, pulseRadius, 0, Math.PI * 2);
          ctx.stroke();

          ctx.beginPath();
          ctx.fillStyle = idx === 0 ? palette.accentContrast : palette.accent;
          ctx.globalAlpha = 1;
          ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
          ctx.fill();
        });

        // Illuminated Highway Route Curve
        ctx.beginPath();
        ctx.strokeStyle = palette.accentContrast;
        ctx.lineWidth = 3;
        ctx.globalAlpha = 0.85;
        ctx.moveTo(p0.x, p0.y);
        ctx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
        ctx.stroke();

        // Moving Live Truck Beacon Along Quadratic Bezier
        const u = reducedMotion ? 0.52 : (t * 0.32) % 1;
        const bx = (1 - u) * (1 - u) * p0.x + 2 * (1 - u) * u * p1.x + u * u * p2.x;
        const by = (1 - u) * (1 - u) * p0.y + 2 * (1 - u) * u * p1.y + u * u * p2.y;

        const beaconGlow = ctx.createRadialGradient(bx, by, 2, bx, by, 22);
        beaconGlow.addColorStop(0, palette.accentContrast);
        beaconGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = beaconGlow;
        ctx.globalAlpha = 0.9;
        ctx.fillRect(bx - 22, by - 22, 44, 44);

        ctx.beginPath();
        ctx.fillStyle = palette.textContrast;
        ctx.arc(bx, by, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '700 10px monospace';
        ctx.fillStyle = palette.textContrast;
        ctx.globalAlpha = 0.72;
        ctx.fillText('LIVE FLEET TELEMETRY • GPS + WS', 14, 20);
        ctx.restore();
      } else {
        // EM Agri Editorial Studio Backdrop + Isometric E-Commerce Order Flow
        ctx.save();
        // Warm Rim Sun / Moon Glow
        const sunGrad = ctx.createRadialGradient(
          width * 0.76 + shiftX,
          height * 0.28 + shiftY,
          6,
          width * 0.76 + shiftX,
          height * 0.28 + shiftY,
          width * 0.38
        );
        sunGrad.addColorStop(0, palette.accentContrast);
        sunGrad.addColorStop(1, 'transparent');
        ctx.globalAlpha = 0.36;
        ctx.fillStyle = sunGrad;
        ctx.fillRect(0, 0, width, height);

        // Rolling Horizon Silhouette Hills
        for (let h = 0; h < 2; h++) {
          ctx.beginPath();
          ctx.moveTo(0, height);
          for (let x = 0; x <= width; x += 20) {
            const y =
              height * (0.64 + h * 0.14) +
              Math.sin(x * 0.01 + h * 2.1 + t * 0.5) * 12;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(width, height);
          ctx.closePath();
          ctx.fillStyle = h === 0 ? palette.bgContrastAlt : palette.bgContrast;
          ctx.globalAlpha = 0.88;
          ctx.fill();
        }

        // Delivery Arc (Storefront -> Razorpay -> Delhivery)
        const s0 = { x: width * 0.2 + shiftX, y: height * 0.55 + shiftY };
        const sMid = { x: width * 0.5 + shiftX, y: height * 0.2 + shiftY };
        const s1 = { x: width * 0.8 + shiftX, y: height * 0.55 + shiftY };

        ctx.beginPath();
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = palette.accentContrast;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.85;
        ctx.moveTo(s0.x, s0.y);
        ctx.quadraticCurveTo(sMid.x, sMid.y, s1.x, s1.y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Parcel Flight Beacon
        const v = reducedMotion ? 0.5 : (t * 0.38) % 1;
        const px = (1 - v) * (1 - v) * s0.x + 2 * (1 - v) * v * sMid.x + v * v * s1.x;
        const py = (1 - v) * (1 - v) * s0.y + 2 * (1 - v) * v * sMid.y + v * v * s1.y;

        ctx.beginPath();
        ctx.fillStyle = palette.accentContrast;
        ctx.globalAlpha = 1;
        ctx.arc(px, py, 5.5, 0, Math.PI * 2);
        ctx.fill();

        // Storefront & Express Cards
        [
          { x: s0.x, y: s0.y, label: 'SSR STORE' },
          { x: s1.x, y: s1.y, label: 'DELHIVERY' },
        ].forEach((node) => {
          ctx.fillStyle = palette.bgContrast;
          ctx.strokeStyle = palette.accentContrast;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(node.x - 42, node.y - 16, 84, 32, 8);
          ctx.fill();
          ctx.stroke();
          ctx.font = '700 9px monospace';
          ctx.fillStyle = palette.textContrast;
          ctx.textAlign = 'center';
          ctx.fillText(node.label, node.x, node.y + 3);
        });

        ctx.textAlign = 'left';
        ctx.font = '700 10px monospace';
        ctx.fillStyle = palette.textContrast;
        ctx.globalAlpha = 0.72;
        ctx.fillText('NEXT.JS SSR • RAZORPAY • FCM PIPELINE', 14, 20);
        ctx.restore();
      }
    };

    const tick = () => {
      draw();
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      my = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      if (isStatic) draw();
    };

    resize();
    if (isStatic) draw();
    else tick();

    const ro = new ResizeObserver(() => {
      resize();
      if (isStatic) draw();
    });
    ro.observe(canvas);
    canvas.addEventListener('mousemove', onMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      ro.disconnect();
      canvas.removeEventListener('mousemove', onMove);
    };
  }, [isVenba]);

  return (
    <canvas
      ref={canvasRef}
      className={styles.projectPictureCanvas}
      role="img"
      aria-label={
        isVenba
          ? 'JavaScript-rendered real-time Venba GPS telemetry map visualization'
          : 'JavaScript-rendered EM Agri Next.js storefront and Delhivery fulfillment arc scene'
      }
    />
  );
}

/**
 * Capability Pillar Procedural JS Illustration Thumbnails (4 distinct JS picture scenes)
 */
export function FeatureSceneCanvas({ iconName }: { iconName: 'Smartphone' | 'MapPin' | 'CreditCard' | 'Cpu' }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isStatic = reducedMotion || window.innerWidth < 768;
    let rafId = 0;
    let w = 0;
    let h = 0;
    let phase = 0;
    let palette = readThemePalette();

    const observer = new MutationObserver(() => {
      palette = readThemePalette();
      if (isStatic) draw();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(180, r.width);
      h = Math.max(88, r.height);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      if (!reducedMotion) phase += 0.025;

      // Subtle atmospheric backdrop
      ctx.fillStyle = palette.bgContrast;
      ctx.fillRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(w * 0.72, h * 0.3, 4, w * 0.72, h * 0.3, w * 0.65);
      glow.addColorStop(0, palette.accentContrast);
      glow.addColorStop(1, 'transparent');
      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();

      ctx.save();
      if (iconName === 'Smartphone') {
        // Dual staggered Mobile + Web UI frames
        const bob = Math.sin(phase) * 3;
        ctx.strokeStyle = palette.accentContrast;
        ctx.lineWidth = 1.4;
        ctx.strokeRect(w * 0.16, h * 0.2 + bob, w * 0.42, h * 0.62);
        ctx.fillStyle = palette.bgContrastAlt;
        ctx.fillRect(w * 0.5, h * 0.14 - bob, w * 0.26, h * 0.72);
        ctx.strokeStyle = palette.textContrast;
        ctx.strokeRect(w * 0.5, h * 0.14 - bob, w * 0.26, h * 0.72);
      } else if (iconName === 'MapPin') {
        // Topographic Radar Concentric Contours + Route Pulse
        for (let r = 14; r <= 48; r += 12) {
          ctx.beginPath();
          ctx.strokeStyle = palette.accentContrast;
          ctx.globalAlpha = 0.2 + (50 - r) / 70;
          ctx.arc(w * 0.5, h * 0.5, r + (Math.sin(phase) * 3), 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = palette.accentContrast;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (iconName === 'CreditCard') {
        // Payment Security Pulse Waves + Card Silhouette
        ctx.strokeStyle = palette.borderContrast;
        ctx.strokeRect(w * 0.22, h * 0.22, w * 0.56, h * 0.56);
        ctx.beginPath();
        ctx.strokeStyle = palette.accentContrast;
        ctx.lineWidth = 1.8;
        for (let x = w * 0.25; x <= w * 0.75; x += 6) {
          const y = h * 0.58 + Math.sin(x * 0.12 + phase * 1.4) * 7;
          if (x === w * 0.25) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else {
        // Async Redux-Saga Orbiting State Nodes
        const cx = w * 0.5;
        const cy = h * 0.5;
        for (let i = 0; i < 4; i++) {
          const a = phase * 0.8 + (i * Math.PI) / 2;
          const nx = cx + Math.cos(a) * 28;
          const ny = cy + Math.sin(a) * 18;
          ctx.beginPath();
          ctx.strokeStyle = palette.borderContrast;
          ctx.moveTo(cx, cy);
          ctx.lineTo(nx, ny);
          ctx.stroke();

          ctx.beginPath();
          ctx.fillStyle = i % 2 === 0 ? palette.accentContrast : palette.textContrast;
          ctx.arc(nx, ny, 4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.beginPath();
        ctx.fillStyle = palette.accent;
        ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const tick = () => {
      draw();
      rafId = requestAnimationFrame(tick);
    };

    resize();
    if (isStatic) draw();
    else tick();

    const ro = new ResizeObserver(() => {
      resize();
      if (isStatic) draw();
    });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      ro.disconnect();
    };
  }, [iconName]);

  return (
    <canvas
      ref={canvasRef}
      className={styles.featurePictureCanvas}
      aria-hidden="true"
    />
  );
}
