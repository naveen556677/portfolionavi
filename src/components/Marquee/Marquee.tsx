'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { resumeData } from '@/data/resume';
import styles from './Marquee.module.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EDITORIAL_BAND_ITEMS = [
  'Live GPS Telemetry',
  'Dual Mobile Portals',
  'Razorpay & Zoho Billing',
  'Delhivery Dispatch API',
  '6-Stage Push Notifications',
  'Redux-Saga Async State',
  'Next.js SSR Storefronts',
];

export function Marquee() {
  const items = resumeData.marqueeSkills;
  const sectionRef = useRef<HTMLElement | null>(null);
  const topTrackRef = useRef<HTMLDivElement | null>(null);
  const bottomTrackRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const topTrack = topTrackRef.current;
      const bottomTrack = bottomTrackRef.current;
      if (!section || !topTrack || !bottomTrack) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const topGroups = topTrack.querySelectorAll('[data-marquee-top]');
        const bottomGroups = bottomTrack.querySelectorAll('[data-marquee-bottom]');
        if (!topGroups.length || !bottomGroups.length) return;

        let isHovered = false;
        const topLoop = gsap.to(topGroups, {
          xPercent: -100,
          duration: 28,
          ease: 'none',
          repeat: -1,
        });
        topLoop.totalTime(1400);

        const bottomLoop = gsap.fromTo(
          bottomGroups,
          { xPercent: -100 },
          {
            xPercent: 0,
            duration: 32,
            ease: 'none',
            repeat: -1,
          }
        );
        bottomLoop.totalTime(1600);

        const resetTop = gsap.quickTo(topLoop, 'timeScale', { duration: 0.55, ease: 'power2.out' });
        const resetBottom = gsap.quickTo(bottomLoop, 'timeScale', {
          duration: 0.55,
          ease: 'power2.out',
        });

        const clampScale = gsap.utils.clamp(-4.2, 4.2);

        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            if (isHovered) return;
            const velocity = self.getVelocity();
            const boost = velocity / 350;
            const dir = velocity < -180 ? -1 : 1;
            const nextScale = clampScale(dir + boost);
            topLoop.timeScale(nextScale);
            bottomLoop.timeScale(nextScale);
            resetTop(1);
            resetBottom(1);
          },
        });

        const handleMouseEnter = () => {
          isHovered = true;
          gsap.to([topLoop, bottomLoop], { timeScale: 0.16, duration: 0.35, ease: 'power2.out' });
        };

        const handleMouseLeave = () => {
          isHovered = false;
          gsap.to([topLoop, bottomLoop], { timeScale: 1, duration: 0.5, ease: 'power2.out' });
        };

        section.addEventListener('mouseenter', handleMouseEnter);
        section.addEventListener('mouseleave', handleMouseLeave);

        return () => {
          section.removeEventListener('mouseenter', handleMouseEnter);
          section.removeEventListener('mouseleave', handleMouseLeave);
        };
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className={styles.marquee}
      aria-label="Technology Stack & Capabilities Marquee"
      data-cursor="pill"
      data-cursor-label="TECH STACK"
    >
      <div className={styles.marquee__fadeLeft} />
      <div className={styles.marquee__fadeRight} />

      {/* Top Band: Bold Condensed Uppercase Tech Badges */}
      <div ref={topTrackRef} className={styles.marquee__track}>
        <div data-marquee-top className={styles.marquee__group}>
          {items.map((skill, index) => (
            <div key={`top-a-${index}`} className={styles.marquee__item}>
              <span className={styles.marquee__dot} />
              <span className={styles.marquee__text}>{skill}</span>
            </div>
          ))}
        </div>

        <div data-marquee-top className={styles.marquee__group} aria-hidden="true">
          {items.map((skill, index) => (
            <div key={`top-b-${index}`} className={styles.marquee__item}>
              <span className={styles.marquee__dot} />
              <span className={styles.marquee__text}>{skill}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Opposing Band: Editorial Serif Accent Typography (Lando Norris Inspired) */}
      <div ref={bottomTrackRef} className={styles.marquee__trackSerif}>
        <div data-marquee-bottom className={styles.marquee__group}>
          {EDITORIAL_BAND_ITEMS.map((item, index) => (
            <div key={`bot-a-${index}`} className={styles.marquee__serifItem}>
              <span className={styles.marquee__serifSep}>/</span>
              <span className={styles.marquee__serifText}>{item}</span>
            </div>
          ))}
        </div>

        <div data-marquee-bottom className={styles.marquee__group} aria-hidden="true">
          {EDITORIAL_BAND_ITEMS.map((item, index) => (
            <div key={`bot-b-${index}`} className={styles.marquee__serifItem}>
              <span className={styles.marquee__serifSep}>/</span>
              <span className={styles.marquee__serifText}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
