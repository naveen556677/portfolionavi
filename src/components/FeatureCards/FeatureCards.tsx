'use client';

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Smartphone, MapPin, CreditCard, Cpu } from 'lucide-react';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import { FeatureSceneCanvas } from '../Artwork/ProceduralScenes';
import { resumeData, CoreStrength } from '@/data/resume';
import styles from './FeatureCards.module.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ICON_MAP = {
  Smartphone: Smartphone,
  MapPin: MapPin,
  CreditCard: CreditCard,
  Cpu: Cpu,
};

export function FeatureCards() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const grid = gridRef.current;
      if (!grid) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>(grid.querySelectorAll('[data-feature-card]'));
        const icons = gsap.utils.toArray<HTMLElement>(grid.querySelectorAll('[data-feature-icon]'));

        gsap.fromTo(
          cards,
          { y: 56, scale: 0.94, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.72,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: grid,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        icons.forEach((icon, i) => {
          gsap.fromTo(
            icon,
            { rotation: i % 2 === 0 ? -90 : 90 },
            {
              rotation: i % 2 === 0 ? 270 : -270,
              ease: 'none',
              scrollTrigger: {
                trigger: grid,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.65,
              },
            }
          );
        });

        // Subtle alternating depth drift across desktop columns
        if (window.matchMedia('(min-width: 1024px)').matches) {
          cards.forEach((card, i) => {
            const motionInner = card.querySelector<HTMLElement>('[data-feature-inner]');
            if (!motionInner) return;
            gsap.fromTo(
              motionInner,
              { y: i % 2 === 0 ? 14 : -14 },
              {
                y: i % 2 === 0 ? -14 : 14,
                ease: 'none',
                scrollTrigger: {
                  trigger: grid,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.75,
                },
              }
            );
          });
        }

        // Interactive 3D perspective card tilt + floating icon follow on desktop hover
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          const cleanups: (() => void)[] = [];

          cards.forEach((card) => {
            const inner = card.querySelector<HTMLElement>('[data-feature-tilt]');
            const icon = card.querySelector<HTMLElement>('[data-feature-icon]');
            if (!inner) return;

            const rx = gsap.quickTo(inner, 'rotationX', { duration: 0.38, ease: 'power3.out' });
            const ry = gsap.quickTo(inner, 'rotationY', { duration: 0.38, ease: 'power3.out' });
            const ix = icon ? gsap.quickTo(icon, 'x', { duration: 0.35, ease: 'power3.out' }) : null;
            const iy = icon ? gsap.quickTo(icon, 'y', { duration: 0.35, ease: 'power3.out' }) : null;

            const onMove = (e: MouseEvent) => {
              const r = card.getBoundingClientRect();
              const nx = (e.clientX - r.left) / r.width - 0.5;
              const ny = (e.clientY - r.top) / r.height - 0.5;
              rx(-ny * 10);
              ry(nx * 10);
              ix?.(nx * 10);
              iy?.(ny * 10);
            };

            const onLeave = () => {
              rx(0);
              ry(0);
              ix?.(0);
              iy?.(0);
            };

            card.addEventListener('mousemove', onMove);
            card.addEventListener('mouseleave', onLeave);
            cleanups.push(() => {
              card.removeEventListener('mousemove', onMove);
              card.removeEventListener('mouseleave', onLeave);
            });
          });

          return () => cleanups.forEach((fn) => fn());
        }
      });
    },
    { scope: sectionRef }
  );

  const total = resumeData.coreStrengths.length;

  return (
    <section ref={sectionRef} id="strengths" className={styles.features}>
      <div className="container">
        <SectionHeading
          badge="01 — Core Capabilities"
          title="Engineered for Clarity, Precision & Scale"
          accentWord="Scale"
          description="Four engineering pillars backed by real production delivery across cross-platform mobile, live tracking, payments, and state management."
        />

        <div ref={gridRef} className={styles.features__grid}>
          {resumeData.coreStrengths.map((strength: CoreStrength, index: number) => {
            const IconComponent = ICON_MAP[strength.iconName];
            const indexLabel = `0${index + 1} / 0${total}`;
            return (
              <div
                key={strength.id}
                data-feature-card
                className={styles.features__card}
                data-cursor="pill"
                data-cursor-label={`0${index + 1} PILLAR`}
              >
                <div data-feature-inner className={styles.features__cardParallax}>
                  <motion.div
                    data-feature-tilt
                    className={styles.features__cardMotion}
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                  >
                    <div className={styles.features__cardTop}>
                      <span className={styles.features__index}>{indexLabel}</span>
                      <div data-feature-icon className={styles.features__iconWrap}>
                        <IconComponent size={20} className={styles.features__icon} />
                      </div>
                    </div>

                    <div className={styles.features__sceneWrap}>
                      <FeatureSceneCanvas iconName={strength.iconName} />
                    </div>

                    <h3 className={styles.features__title}>{strength.title}</h3>
                    <p className={styles.features__description}>{strength.description}</p>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
