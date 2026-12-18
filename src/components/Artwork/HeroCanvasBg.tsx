'use client';

import React, { useEffect, useRef } from 'react';
import styles from './Artwork.module.scss';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  accent: boolean;
  phase: number;
}

export function HeroCanvasBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isStatic = prefersReducedMotion || window.innerWidth < 768;
    let animId = 0;
    let width = 0;
    let height = 0;
    let mouseX = -9999;
    let mouseY = -9999;
    let time = 0;

    let accentColor = '#2447C6';
    let secondaryColor = '#0E0E0E';
    let borderColor = 'rgba(148, 163, 184, 0.25)';

    const readThemeColors = () => {
      const cs = getComputedStyle(document.documentElement);
      accentColor = cs.getPropertyValue('--color-accent').trim() || '#2447C6';
      secondaryColor = cs.getPropertyValue('--color-accent-secondary').trim() || '#0E0E0E';
      borderColor = cs.getPropertyValue('--color-border-subtle').trim() || 'rgba(148, 163, 184, 0.25)';
    };

    readThemeColors();

    const observer = new MutationObserver(() => {
      readThemeColors();
      if (isStatic) drawFrame();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    const nodeCount = window.innerWidth < 768 ? 20 : 40;
    const nodes: NodePoint[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (nodes.length === 0) {
        for (let i = 0; i < nodeCount; i++) {
          nodes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: Math.random() * 2 + 1.4,
            accent: i % 3 === 0,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      if (!prefersReducedMotion) {
        time += 0.011;
      }

      // 1. Topographic Contour Lines across backdrop (Lando Norris + Scout Motors motif)
      ctx.save();
      for (let c = 0; c < 6; c++) {
        ctx.beginPath();
        ctx.strokeStyle = c % 2 === 0 ? borderColor : accentColor;
        ctx.globalAlpha = c % 2 === 0 ? 0.34 : 0.14;
        ctx.lineWidth = c === 2 ? 1.4 : 0.9;
        const baseY = height * (0.2 + c * 0.13);
        for (let x = 0; x <= width; x += 26) {
          const contourY =
            baseY +
            Math.sin(x * 0.004 + time * 0.45 + c * 0.8) * 26 +
            Math.cos(x * 0.009 - c * 1.1) * 14;
          if (x === 0) ctx.moveTo(x, contourY);
          else ctx.lineTo(x, contourY);
        }
        ctx.stroke();
      }

      // 2. Rotating Segmented Telemetry Arcs
      const cx = width * 0.82;
      const cy = height * 0.35;
      [130, 220, 320, 420].forEach((r, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        const startAngle = time * dir * (0.24 + idx * 0.06);
        ctx.beginPath();
        ctx.strokeStyle = idx % 2 === 0 ? borderColor : accentColor;
        ctx.globalAlpha = idx % 2 === 0 ? 0.48 : 0.22;
        ctx.lineWidth = 1.1;
        ctx.arc(cx, cy, r, startAngle, startAngle + Math.PI * 1.25);
        ctx.stroke();
      });

      // 3. Pointer Visor Spotlight Ring (Reveals subtle micro-crosshair in cursor radius)
      if (mouseX > -999 && mouseY > -999) {
        const spot = ctx.createRadialGradient(mouseX, mouseY, 4, mouseX, mouseY, 175);
        spot.addColorStop(0, accentColor);
        spot.addColorStop(1, 'transparent');
        ctx.globalAlpha = 0.12;
        ctx.fillStyle = spot;
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 175, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 4. Constellation Links & Interactive Tether
      const maxDist = 155;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!prefersReducedMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.strokeStyle = borderColor;
            ctx.globalAlpha = (1 - dist / maxDist) * 0.56;
            ctx.lineWidth = 1;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const mDist = Math.hypot(a.x - mouseX, a.y - mouseY);
        if (mDist < 190) {
          ctx.beginPath();
          ctx.strokeStyle = accentColor;
          ctx.globalAlpha = (1 - mDist / 190) * 0.6;
          ctx.lineWidth = 1.3;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouseX, mouseY);
          ctx.stroke();
        }

        const pulseScale = prefersReducedMotion ? 1 : 1 + 0.25 * Math.sin(time * 2.4 + a.phase);
        ctx.beginPath();
        ctx.globalAlpha = a.accent ? 0.78 : 0.42;
        ctx.fillStyle = a.accent ? accentColor : secondaryColor;
        ctx.arc(a.x, a.y, a.radius * pulseScale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      drawFrame();
      animId = requestAnimationFrame(tick);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };

    resize();
    if (isStatic) drawFrame();
    else tick();

    const handleResize = () => {
      resize();
      if (isStatic) drawFrame();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.heroCanvas} aria-hidden="true" />;
}
