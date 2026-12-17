'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import clsx from 'clsx';
import styles from './Artwork.module.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ProjectCoverArtworkProps {
  projectId: string;
  contrast?: boolean;
}

export function ProjectCoverArtwork({ projectId, contrast = false }: ProjectCoverArtworkProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const isVenba = projectId === 'venba';

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      if (!wrap) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const solidPaths = wrap.querySelectorAll<SVGGeometryElement>('[data-svg-draw]');
        solidPaths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(p, {
            strokeDashoffset: 0,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          });
        });

        const beacons = wrap.querySelectorAll('[data-svg-beacon]');
        if (beacons.length) {
          gsap.fromTo(
            beacons,
            { scale: 0.4, opacity: 0.2, transformOrigin: 'center center' },
            {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              stagger: 0.08,
              ease: 'back.out(1.7)',
              scrollTrigger: {
                trigger: wrap,
                start: 'top 84%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    },
    { scope: wrapRef, dependencies: [projectId] }
  );

  return (
    <div
      ref={wrapRef}
      className={clsx(styles.projectCover, {
        [styles['projectCover--contrast']]: contrast,
      })}
      aria-hidden="true"
    >
      {isVenba ? (
        <svg viewBox="0 0 480 270" className={styles.projectCover__svg}>
          {[80, 160, 240, 320, 400].map((x) => (
            <line
              key={`vx-${x}`}
              x1={x}
              y1="0"
              x2={x}
              y2="270"
              className={contrast ? styles.projectCover__gridContrast : styles.projectCover__grid}
            />
          ))}
          {[54, 108, 162, 216].map((y) => (
            <line
              key={`hy-${y}`}
              x1="0"
              y1={y}
              x2="480"
              y2={y}
              className={contrast ? styles.projectCover__gridContrast : styles.projectCover__grid}
            />
          ))}

          {/* Multi-platform App & Admin Panels */}
          <rect
            x="32"
            y="44"
            width="92"
            height="182"
            rx="14"
            className={contrast ? styles.projectCover__panelContrast : styles.projectCover__panel}
          />
          <rect
            x="46"
            y="66"
            width="64"
            height="10"
            rx="5"
            className={contrast ? styles.projectCover__inkBarContrast : styles.projectCover__inkBar}
          />
          <rect
            x="46"
            y="88"
            width="48"
            height="8"
            rx="4"
            className={contrast ? styles.projectCover__mutedBarContrast : styles.projectCover__mutedBar}
          />
          <rect
            x="46"
            y="114"
            width="64"
            height="64"
            rx="8"
            className={contrast ? styles.projectCover__panelContrast : styles.projectCover__panel}
          />

          {/* Live Route Bezier Curves */}
          <path
            d="M124 146 C 185 68, 255 212, 336 96"
            className={contrast ? styles.projectCover__accentLineContrastFlow : styles.projectCover__accentLineFlow}
          />
          <path
            data-svg-draw
            d="M124 178 C 210 198, 285 154, 344 196"
            className={styles.projectCover__secondaryLine}
          />

          {/* Telemetry Fleet Node Panel */}
          <rect
            x="320"
            y="38"
            width="128"
            height="106"
            rx="12"
            className={contrast ? styles.projectCover__panelContrast : styles.projectCover__panel}
          />
          <rect
            x="336"
            y="56"
            width="76"
            height="9"
            rx="4"
            className={contrast ? styles.projectCover__inkBarContrast : styles.projectCover__inkBar}
          />
          <rect
            x="336"
            y="74"
            width="96"
            height="8"
            rx="4"
            className={contrast ? styles.projectCover__mutedBarContrast : styles.projectCover__mutedBar}
          />

          {/* 6-Stage FCM Signal Strip */}
          <rect
            x="292"
            y="168"
            width="156"
            height="64"
            rx="12"
            className={contrast ? styles.projectCover__panelContrast : styles.projectCover__panel}
          />
          {[316, 340, 364, 388, 412, 430].map((cx, i) => (
            <circle
              key={cx}
              data-svg-beacon
              cx={cx}
              cy="200"
              r={i % 2 === 0 ? 6 : 4.5}
              className={
                i % 2 === 0
                  ? contrast
                    ? styles.projectCover__nodeContrast
                    : styles.projectCover__node
                  : styles.projectCover__nodeSecondary
              }
            />
          ))}

          {/* Route Origin & Destination Markers */}
          <circle
            data-svg-beacon
            cx="124"
            cy="146"
            r="8"
            className={contrast ? styles.projectCover__nodeContrast : styles.projectCover__node}
          />
          <circle data-svg-beacon cx="336" cy="96" r="8" className={styles.projectCover__nodeSecondary} />
        </svg>
      ) : (
        <svg viewBox="0 0 480 270" className={styles.projectCover__svg}>
          {[80, 160, 240, 320, 400].map((x) => (
            <line
              key={`ax-${x}`}
              x1={x}
              y1="0"
              x2={x}
              y2="270"
              className={contrast ? styles.projectCover__gridContrast : styles.projectCover__grid}
            />
          ))}
          {[54, 108, 162, 216].map((y) => (
            <line
              key={`ay-${y}`}
              x1="0"
              y1={y}
              x2="480"
              y2={y}
              className={contrast ? styles.projectCover__gridContrast : styles.projectCover__grid}
            />
          ))}

          {/* Storefront SSR Card */}
          <rect
            x="32"
            y="36"
            width="210"
            height="198"
            rx="12"
            className={contrast ? styles.projectCover__panelContrast : styles.projectCover__panel}
          />
          <rect
            x="48"
            y="54"
            width="86"
            height="10"
            rx="5"
            className={contrast ? styles.projectCover__inkBarContrast : styles.projectCover__inkBar}
          />
          <rect
            x="48"
            y="78"
            width="82"
            height="68"
            rx="8"
            className={contrast ? styles.projectCover__panelContrast : styles.projectCover__panel}
          />
          <rect
            x="144"
            y="78"
            width="82"
            height="68"
            rx="8"
            className={contrast ? styles.projectCover__panelContrast : styles.projectCover__panel}
          />
          <rect
            x="48"
            y="162"
            width="178"
            height="14"
            rx="7"
            className={contrast ? styles.projectCover__nodeContrast : styles.projectCover__node}
          />
          <rect
            x="48"
            y="188"
            width="132"
            height="10"
            rx="5"
            className={contrast ? styles.projectCover__mutedBarContrast : styles.projectCover__mutedBar}
          />

          {/* Payment & Logistics Pipeline Flow */}
          <path
            d="M242 96 L300 96"
            className={contrast ? styles.projectCover__accentLineContrastFlow : styles.projectCover__accentLineFlow}
          />
          <path data-svg-draw d="M242 174 L300 174" className={styles.projectCover__secondaryLine} />

          {/* Razorpay Checkout Node */}
          <rect
            x="300"
            y="44"
            width="148"
            height="84"
            rx="12"
            className={contrast ? styles.projectCover__panelContrast : styles.projectCover__panel}
          />
          <rect
            x="318"
            y="64"
            width="84"
            height="10"
            rx="5"
            className={contrast ? styles.projectCover__inkBarContrast : styles.projectCover__inkBar}
          />
          <rect
            x="318"
            y="86"
            width="110"
            height="22"
            rx="11"
            className={contrast ? styles.projectCover__nodeContrast : styles.projectCover__node}
          />

          {/* Delhivery Dispatch + FCM Node */}
          <rect
            x="300"
            y="146"
            width="148"
            height="84"
            rx="12"
            className={contrast ? styles.projectCover__panelContrast : styles.projectCover__panel}
          />
          <circle data-svg-beacon cx="332" cy="188" r="10" className={styles.projectCover__nodeSecondary} />
          <rect
            x="352"
            y="176"
            width="76"
            height="9"
            rx="4"
            className={contrast ? styles.projectCover__inkBarContrast : styles.projectCover__inkBar}
          />
          <rect
            x="352"
            y="194"
            width="58"
            height="8"
            rx="4"
            className={contrast ? styles.projectCover__mutedBarContrast : styles.projectCover__mutedBar}
          />
        </svg>
      )}
    </div>
  );
}
