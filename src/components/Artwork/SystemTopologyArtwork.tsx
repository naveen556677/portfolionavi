'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './Artwork.module.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PACKET_ROUTES = [
  { pathId: 'topo-wire-1', speed: 0.42, phase: 0, secondary: false },
  { pathId: 'topo-wire-2', speed: 0.34, phase: 0.35, secondary: true },
  { pathId: 'topo-wire-3', speed: 0.46, phase: 0.15, secondary: false },
  { pathId: 'topo-wire-4', speed: 0.38, phase: 0.65, secondary: true },
  { pathId: 'topo-wire-5', speed: 0.4, phase: 0.48, secondary: false },
];

export function SystemTopologyArtwork() {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useGSAP(
    () => {
      const svg = svgRef.current;
      if (!svg) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const wires = svg.querySelectorAll<SVGGeometryElement>('[data-svg-draw]');
        wires.forEach((wire) => {
          const length = wire.getTotalLength();
          gsap.set(wire, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          gsap.to(wire, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: svg,
              start: 'top 88%',
              end: 'top 30%',
              scrub: 0.7,
            },
          });
        });

        const nodes = svg.querySelectorAll('[data-svg-beacon]');
        if (nodes.length) {
          gsap.fromTo(
            nodes,
            { scale: 0.4, opacity: 0.25, transformOrigin: 'center center' },
            {
              scale: 1,
              opacity: 1,
              duration: 0.65,
              stagger: 0.1,
              ease: 'back.out(1.6)',
              scrollTrigger: {
                trigger: svg,
                start: 'top 78%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }

        // Animated chart bar pulse on scroll
        const bars = svg.querySelectorAll('[data-topology-bar]');
        if (bars.length) {
          gsap.fromTo(
            bars,
            { scaleY: 0.15, transformOrigin: 'bottom center' },
            {
              scaleY: 1,
              duration: 0.7,
              stagger: 0.06,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: svg,
                start: 'top 76%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }

        // Continuous live telemetry packets gliding along each wire curve
        const racers = PACKET_ROUTES.map((cfg) => {
          const path = svg.querySelector<SVGGeometryElement>(`[data-route-id="${cfg.pathId}"]`);
          const dot = svg.querySelector<SVGCircleElement>(`[data-packet-for="${cfg.pathId}"]`);
          if (!path || !dot) return null;
          return {
            path,
            dot,
            len: path.getTotalLength(),
            speed: cfg.speed,
            phase: cfg.phase,
          };
        }).filter(Boolean) as {
          path: SVGGeometryElement;
          dot: SVGCircleElement;
          len: number;
          speed: number;
          phase: number;
        }[];

        const updatePackets = (time: number) => {
          racers.forEach((racer) => {
            const t = (time * racer.speed + racer.phase) % 1;
            const pt = racer.path.getPointAtLength(t * racer.len);
            racer.dot.setAttribute('cx', pt.x.toFixed(1));
            racer.dot.setAttribute('cy', pt.y.toFixed(1));
          });
        };

        gsap.ticker.add(updatePackets);
        return () => {
          gsap.ticker.remove(updatePackets);
        };
      });
    },
    { scope: svgRef }
  );

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1200 460"
      className={styles.topologySvg}
      role="img"
      aria-label="Theme-reactive system topology illustrating React Native mobile, Next.js web dashboards, and real-time logistics & payment APIs"
    >
      <rect width="1200" height="460" className={styles.topologySvg__bg} />

      {/* Architectural Grid */}
      {[120, 240, 360, 480, 600, 720, 840, 960, 1080].map((x) => (
        <line key={`gx-${x}`} x1={x} y1="0" x2={x} y2="460" className={styles.topologySvg__gridLine} />
      ))}
      {[92, 184, 276, 368].map((y) => (
        <line key={`gy-${y}`} x1="0" y1={y} x2="1200" y2={y} className={styles.topologySvg__gridLine} />
      ))}

      {/* Left: Mobile Wireframe (React Native) */}
      <rect x="76" y="56" width="204" height="348" rx="26" className={styles.topologySvg__frame} />
      <rect x="148" y="72" width="60" height="8" rx="4" className={styles.topologySvg__mutedBlock} />
      <circle cx="242" cy="108" r="10" className={styles.topologySvg__accentBlock} />
      <rect x="98" y="100" width="98" height="16" rx="8" className={styles.topologySvg__inkBlock} />
      <rect x="98" y="136" width="160" height="84" rx="12" className={styles.topologySvg__frameInner} />
      <rect x="98" y="236" width="160" height="58" rx="12" className={styles.topologySvg__frameInner} />
      <rect x="112" y="252" width="84" height="10" rx="5" className={styles.topologySvg__accentBlock} />
      <rect x="98" y="310" width="160" height="58" rx="12" className={styles.topologySvg__frameInner} />
      <rect x="112" y="326" width="102" height="10" rx="5" className={styles.topologySvg__secondaryBlock} />

      {/* Connectors Left -> Center */}
      <path
        data-svg-draw
        data-route-id="topo-wire-1"
        d="M280 156 C 322 156, 322 142, 372 142"
        className={styles.topologySvg__wireAccent}
      />
      <path
        data-route-id="topo-wire-2"
        d="M280 284 C 324 284, 324 260, 372 260"
        className={styles.topologySvg__wireDashedFlow}
      />
      <circle data-svg-beacon cx="372" cy="142" r="7" className={styles.topologySvg__nodeCircle} />
      <circle data-svg-beacon cx="372" cy="260" r="6" className={styles.topologySvg__nodePin} />

      {/* Center: Browser Dashboard (Next.js / React.js) */}
      <rect x="372" y="74" width="456" height="312" rx="16" className={styles.topologySvg__frame} />
      <line x1="372" y1="114" x2="828" y2="114" className={styles.topologySvg__gridLine} />
      <circle cx="398" cy="94" r="5" className={styles.topologySvg__accentBlock} />
      <circle cx="416" cy="94" r="5" className={styles.topologySvg__secondaryBlock} />
      <circle cx="434" cy="94" r="5" className={styles.topologySvg__mutedBlock} />

      {/* Dashboard Inner Widgets */}
      <rect x="396" y="134" width="254" height="102" rx="10" className={styles.topologySvg__frameInner} />
      <rect x="414" y="154" width="142" height="12" rx="6" className={styles.topologySvg__inkBlock} />
      <rect x="414" y="180" width="194" height="10" rx="5" className={styles.topologySvg__accentBlock} />
      <rect x="414" y="204" width="112" height="10" rx="5" className={styles.topologySvg__mutedBlock} />

      <rect x="668" y="134" width="136" height="102" rx="10" className={styles.topologySvg__frameInner} />
      <rect x="686" y="156" width="38" height="38" rx="8" className={styles.topologySvg__accentBlock} />
      <rect x="736" y="156" width="50" height="38" rx="8" className={styles.topologySvg__secondaryBlock} />
      <rect x="686" y="208" width="100" height="10" rx="5" className={styles.topologySvg__mutedBlock} />

      <rect x="396" y="252" width="196" height="110" rx="10" className={styles.topologySvg__frameInner} />
      {[418, 444, 470, 496, 522, 548].map((bx, i) => (
        <rect
          key={bx}
          data-topology-bar
          x={bx}
          y={334 - (i % 3 === 0 ? 52 : i % 2 === 0 ? 34 : 44)}
          width="16"
          height={i % 3 === 0 ? 52 : i % 2 === 0 ? 34 : 44}
          rx="4"
          className={i % 2 === 0 ? styles.topologySvg__accentBlock : styles.topologySvg__inkBlock}
        />
      ))}

      <rect x="610" y="252" width="194" height="110" rx="10" className={styles.topologySvg__frameInner} />
      <rect x="628" y="274" width="70" height="28" rx="6" className={styles.topologySvg__secondaryBlock} />
      <rect x="716" y="274" width="70" height="28" rx="6" className={styles.topologySvg__accentBlock} />
      <rect x="628" y="316" width="158" height="26" rx="6" className={styles.topologySvg__inkBlock} />

      {/* Connectors Center -> Right API / Maps / Payment Nodes */}
      <path
        data-svg-draw
        data-route-id="topo-wire-3"
        d="M828 178 C 888 178, 888 124, 962 124"
        className={styles.topologySvg__wireAccent}
      />
      <path
        data-svg-draw
        data-route-id="topo-wire-4"
        d="M828 230 L 962 230"
        className={styles.topologySvg__wireSecondary}
      />
      <path
        data-route-id="topo-wire-5"
        d="M828 282 C 888 282, 888 336, 962 336"
        className={styles.topologySvg__wireDashedFlow}
      />
      <circle data-svg-beacon cx="828" cy="230" r="7" className={styles.topologySvg__nodeCircle} />

      {/* Right Nodes: Maps / Razorpay / FCM */}
      <rect x="962" y="84" width="160" height="80" rx="12" className={styles.topologySvg__frame} />
      <circle data-svg-beacon cx="1000" cy="124" r="14" className={styles.topologySvg__nodeCircle} />
      <rect x="1026" y="112" width="76" height="10" rx="5" className={styles.topologySvg__inkBlock} />
      <rect x="1026" y="130" width="54" height="8" rx="4" className={styles.topologySvg__mutedBlock} />

      <rect x="962" y="190" width="160" height="80" rx="12" className={styles.topologySvg__frame} />
      <rect x="984" y="214" width="28" height="28" rx="6" className={styles.topologySvg__secondaryBlock} />
      <rect x="1026" y="218" width="76" height="10" rx="5" className={styles.topologySvg__inkBlock} />
      <rect x="1026" y="236" width="58" height="8" rx="4" className={styles.topologySvg__mutedBlock} />

      <rect x="962" y="296" width="160" height="80" rx="12" className={styles.topologySvg__frame} />
      <circle data-svg-beacon cx="1000" cy="336" r="14" className={styles.topologySvg__nodePin} />
      <rect x="1026" y="324" width="72" height="10" rx="5" className={styles.topologySvg__inkBlock} />
      <rect x="1026" y="342" width="48" height="8" rx="4" className={styles.topologySvg__accentBlock} />

      {/* Live animated data packet tracers traveling along the topology wires */}
      {PACKET_ROUTES.map((cfg) => (
        <circle
          key={cfg.pathId}
          data-packet-for={cfg.pathId}
          cx="-20"
          cy="-20"
          r="5"
          className={cfg.secondary ? styles.topologySvg__packetSecondary : styles.topologySvg__packet}
        />
      ))}
    </svg>
  );
}
