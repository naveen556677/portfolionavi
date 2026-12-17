'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './Artwork.module.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SectionDividerProps {
  variant?: 'step' | 'wave' | 'grid';
}

export function SectionDivider({ variant = 'step' }: SectionDividerProps) {
  const dividerRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const container = dividerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const paths = container.querySelectorAll<SVGGeometryElement>('[data-svg-draw]');
        paths.forEach((pathEl) => {
          const length = pathEl.getTotalLength();
          gsap.set(pathEl, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          gsap.to(pathEl, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top 92%',
              end: 'top 42%',
              scrub: 0.65,
            },
          });
        });

        const beacons = container.querySelectorAll('[data-svg-beacon]');
        if (beacons.length) {
          gsap.fromTo(
            beacons,
            { scale: 0, opacity: 0, transformOrigin: 'center center' },
            {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              stagger: 0.08,
              ease: 'back.out(1.8)',
              scrollTrigger: {
                trigger: container,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    },
    { scope: dividerRef, dependencies: [variant] }
  );

  return (
    <div ref={dividerRef} className={styles.divider} aria-hidden="true">
      <div className="container">
        {variant === 'wave' ? (
          <svg viewBox="0 0 1200 36" preserveAspectRatio="none" className={styles.divider__svg}>
            <path
              data-svg-draw
              d="M0 18 Q 150 4, 300 18 T 600 18 T 900 18 T 1200 18"
              className={styles.divider__line}
            />
            <path
              data-svg-draw
              d="M420 18 Q 510 6, 600 18 T 780 18"
              className={styles.divider__accent}
            />
            <circle data-svg-beacon cx="600" cy="18" r="4" className={styles.divider__diamond} />
          </svg>
        ) : variant === 'grid' ? (
          <svg viewBox="0 0 1200 36" preserveAspectRatio="none" className={styles.divider__svg}>
            <line data-svg-draw x1="0" y1="18" x2="1200" y2="18" className={styles.divider__line} />
            <line data-svg-draw x1="500" y1="18" x2="700" y2="18" className={styles.divider__accent} />
            <circle data-svg-beacon cx="240" cy="18" r="4" className={styles.divider__node} />
            <rect
              data-svg-beacon
              x="595"
              y="13"
              width="10"
              height="10"
              transform="rotate(45 600 18)"
              className={styles.divider__diamond}
            />
            <circle data-svg-beacon cx="960" cy="18" r="4" className={styles.divider__node} />
          </svg>
        ) : (
          <svg viewBox="0 0 1200 36" preserveAspectRatio="none" className={styles.divider__svg}>
            <polyline
              data-svg-draw
              points="0,18 460,18 480,8 720,8 740,18 1200,18"
              className={styles.divider__line}
            />
            <polyline
              data-svg-draw
              points="480,8 720,8"
              className={styles.divider__accent}
            />
            <circle data-svg-beacon cx="480" cy="8" r="3.5" className={styles.divider__diamond} />
            <circle data-svg-beacon cx="720" cy="8" r="3.5" className={styles.divider__diamond} />
          </svg>
        )}
      </div>
    </div>
  );
}
